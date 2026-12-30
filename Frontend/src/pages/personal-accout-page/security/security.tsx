import { useState } from "react"
import { Link, useNavigate, useOutletContext } from "react-router-dom"
import './security.css'
import type { User } from "../../../interface/interfaces"
import iosicon from '../../../img/os-ios.png'
import androidicon from '../../../img/os-android.png'
import macosicon from '../../../img/os-macos.png'
import windowsicon from '../../../img/os-windows.png'
import linuxicon from '../../../img/os-linux.png'
import browser from '../../../img/browser.png'
import time from '../../../img/clock.png'
import locateicon from '../../../img/location.png'
import { formatSesionTime } from "../../../utils/format-session-time"
import { requestSendMailSwithToStepAuth } from "../../../api/sendMail/2fa/sendcode/send-switch-two-step-code"

function getOsIcon(os: string | null): string | undefined {
    switch (os?.trim().toLowerCase()) {
        case 'macos':
        case 'mac os':
        case 'mac os x':
        case 'darwin':
            return macosicon
        case 'windows':
            return windowsicon
        case 'linux':
            return linuxicon
        case 'android':
            return androidicon
        case 'ios':
            return iosicon
        default:
            return undefined
    }
}

export function SecurityPage() {
    const {user} = useOutletContext<{user: User | null}>()
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [sending, setSending] = useState(false)

    return (
        <section className="account-security">
            <h1>Безопасность</h1>
            <Link to="/confirmpassword/editepassword">Сменить пароль</Link>
            {user?.lastpasswordchange && <h2>Последная смена пароля была: {formatSesionTime(user.lastpasswordchange)}</h2>}
            <h2>Двухэтапная аутентификация</h2>
            <label className="tumbler">
                <span className="circle"></span>
                <input
                    type="checkbox"
                    checked={user?.tostepauth ?? false}
                    disabled={sending}
                    onChange={async ()=> {
                        setSending(true)
                        setError('')
                        const reqest = await requestSendMailSwithToStepAuth()
                        setSending(false)
                        if(reqest.status) navigate('/checkcode/switchtostepauth')
                        else setError(reqest.reason)
                    }}
                ></input>
            </label>
            {error && <p role="alert">{error}</p>}
            <label>Сессии</label>
            {
                user?.sessions ?
                    user.sessions.map((session) => {
                        const icon = getOsIcon(session.os)
                        return (
                            <button key={session.id} type="button">
                                {icon && <img src={icon} alt="" width={24} height={24} />}
                                <h3>{session.os || 'Неизвестная ОС'}</h3>
                                <img src={browser} width={24} height={24} alt=""/>
                                <h3>{session.browser || 'Неизвестный браузер'}</h3>
                                <img src={locateicon} width={24} height={24} alt=""/>
                                <h3>{session.city || 'Локация не определена'}</h3>
                                <img src={time} width={24} height={24} alt=""/>
                                <h3>Создана {formatSesionTime(session.created_date)}</h3>
                                <img src={time} width={24} height={24} alt=""/>
                                <h3>Истекает {formatSesionTime(session.expiresAt)}</h3>
                                <h3 className={session.active ? 'active' : 'passive'}>{session.active ? 'Активна' : 'Не активна'}</h3>
                                {user.currentsession === session.id ? <h3>Текущая сессия</h3> : <h3></h3>}
                            </button>
                        )
                    }) : <label>Сессий пока нет</label>
            }
        </section>
    )
}
