import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import '../../pages/reg-page/reg.css'
import './checkcode.css'
import type { ApiResult } from "../../types/types";

interface Props<T>{
    checkFunction: (code: string) => Promise<ApiResult<{data?: T}>>;
    callback?: (value: T) => void;
    to: string;
    backTo: string;
}   

function checkcode(code: string){
    if (code.length !== 6) return 'Введите код из 6 символов'    
    else if(!/^\d{6}$/.test(code)) return 'Код состоит из чисел'
    else return true
}

export default function Checkcode<T>({checkFunction, callback, to, backTo}: Props<T>){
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
                <Link to={backTo} className="checkcode-back">Назад</Link>
                <button
                    type="button"
                    className="reg-submit"
                    onClick={ async () =>
                        {
                            const inputResult = checkcode(code)
                            if(inputResult === true){ 
                                const request = await checkFunction(code)
                                if(request.status){
                                    if(request.data) callback?.(request.data)
                                    navigate(to, {replace: true})
                                }else{
                                    setErrormessage(request.reason)
                                }
                            }else setErrormessage(inputResult)
                        }
                    }
                >
                    Продолжить
                </button>
            </div>
        </section>
    )
}
