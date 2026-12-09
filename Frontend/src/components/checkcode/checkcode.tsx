import { useState } from "react"
import type { PreUser, StateForCheckCode } from "../../types/types"
import { checkcodeforreg } from "../../api/reg-api"
import { Link, useNavigate } from "react-router-dom"
import '../reg/reg.css'
import './checkcode.css'
import type { preUser, SuccesMessage } from "../../interface/interfaces"

interface Props{
    purpose: StateForCheckCode;
    preuser: PreUser;
    setPreuser: (value:preUser | null) => void 
    setSuccesmassage: (value:SuccesMessage | null) => void
}

export default function Checkcode({purpose, preuser, setPreuser, setSuccesmassage}: Props){
    const [code, Setcode] = useState('')
    const [errormessage, setErrormessage] = useState('')
    const navigate = useNavigate()

    return(
        <section className="Reg-body checkcode-card" aria-labelledby="checkcode-title">
            <h1 id="checkcode-title">Подтвердите почту</h1>
            <label htmlFor="checkcode-input">Код из письма</label>
            <input
                id="checkcode-input"
                className="checkcode-input"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(event) => Setcode(event.target.value)}
                aria-invalid={Boolean(errormessage)}
                aria-describedby={errormessage ? "checkcode-error" : undefined}
            />
            {errormessage && (
                <p id="checkcode-error" className="error-message" role="alert">{errormessage}</p>
            )}
            <div className="checkcode-actions">
                <Link to="/reg" className="checkcode-back">Назад</Link>
                <button
                    type="button"
                    className="reg-submit"
                    onClick={() => {
                        if (code.length === 6) {    
                            if(Number(code)){
                                checkcodeforreg(code, purpose.purpose, preuser.email, preuser.password, preuser.name)
                                    .then((res) => {
                                        console.log(code, purpose.purpose, preuser.email, preuser.name, preuser.password)
                                        if (res.status === true) {
                                            setPreuser(null)
                                            switch(purpose.purpose){
                                                case 'reg': setSuccesmassage({forthat: 'Вы успешно зарегистрировались', to: 'login'})
                                            }
                                            navigate('/success-massage')
                                        } else  {
                                            setErrormessage(res.reason)
                                        }
                                    })
                                    .catch((err) => setErrormessage(err))
                            }else{
                                setErrormessage('Код состоит из чисел')
                            }
                        } else {
                            setErrormessage('Введите код из 6 символов')
                        }
                    }}
                >
                    Продолжить
                </button>
            </div>
        </section>
    )
}
