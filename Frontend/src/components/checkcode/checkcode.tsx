import { useState } from "react"
import type { ApiResult } from "../../types/types"
import { Link, useNavigate } from "react-router-dom"
import '../../pages/reg-page/reg.css'
import './checkcode.css'

interface Props<Success extends object>{
    to?: string;
    checkfunction: (code: string) => Promise<ApiResult<{ data?: Success }>>;
    callback?: (value: Success | null) => void
}   

function checkcode(code: string){
    if (code.length !== 6) return 'Введите код из 6 символов'    
    else if(Number(code)) return 'Код состоит из чисел'
    else return true
}

export default function Checkcode<Success extends object>({to, checkfunction, callback}: Props<Success>){
    const [code, Setcode] = useState<string>('')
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
            <p id="checkcode-error" className="error-message" role="alert">{errormessage}</p>
            <div className="checkcode-actions">
                <Link to="/reg" className="checkcode-back">Назад</Link>
                <button
                    type="button"
                    className="reg-submit"
                    onClick={ async () =>
                        {
                            const check = checkcode(code)
                            if(check === true){
                                const request = await checkfunction(code)
                                if(request.status === true){
                                    (callback && request.data) && callback(request.data)
                                    to && navigate(to)
                                }else setErrormessage(String(request.reason))
                            }else{
                                setErrormessage(check)
                            }
                        }
                    }
                >
                    Продолжить
                </button>
            </div>
        </section>
    )
}
