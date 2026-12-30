import { useState } from "react"
import { useNavigate, useOutletContext } from "react-router-dom"
import type { User } from "../../interface/interfaces"
import type { CheckPasswordResult } from "../../types/types"
import closeeye from "../../img/eye-close.png"
import openeye from "../../img/eye-open.png"
import "./confirm-password.css"

interface Props {
    backTo: string
    to?: string
    twoStepAuthRoute?: string
    requestCheckPassword: (password: string) => Promise<CheckPasswordResult>
}

function maskEmail(email: string) {
    const separator = email.indexOf("@")
    if (separator <= 0) return ""
    return email[0] + ".".repeat(separator - 1) + email.slice(separator)
}

export function ConfirmPassword({ to, backTo, twoStepAuthRoute, requestCheckPassword }: Props) {
    const navigate = useNavigate()
    const { user } = useOutletContext<{ user: User | null }>()
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [eye, setEye] = useState(false)

    async function confirmPassword() {
        setError("")
        const request = await requestCheckPassword(password)
        if(request.status === true) navigate(to ?? '/')
        else if(request.status === '2fa') navigate(twoStepAuthRoute ?? '/')
        else setError(request.reason ?? 'произошла ошибка')
        return
    }

    return (
        <div>
            <h1>Введите пароль</h1>
            <label htmlFor="confirm-password">
                Текущий пароль {user && maskEmail(user.email)}
            </label>
            <div>
                <input
                    id="confirm-password"
                    autoComplete="current-password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    type={eye ? "text" : "password"}
                />
                <button type="button" onClick={() => setEye(!eye)} aria-label={eye ? "Скрыть пароль" : "Показать пароль"}>
                    <img src={eye ? closeeye : openeye} alt="" />
                </button>
            </div>
            <button type="button" onClick={() => navigate(backTo)}>Назад</button>
            <p className="error" role="status">{error}</p>
            <button type="button" onClick={confirmPassword} className="submit">Продолжить</button>
        </div>
    )
}
