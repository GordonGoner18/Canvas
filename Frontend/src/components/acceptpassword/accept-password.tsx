import { useState } from "react";
import type { User } from "../../interface/interfaces"
import { requestStartPasswordChange } from "../../api/sendMail/send-password-change-code";
import closeeye from '../../img/eye-close.png'
import openeye from '../../img/eye-open.png'
import { useNavigate } from "react-router-dom";

interface Props{
    user: User | null
}

export function AcceptPassword({user}:Props){
    const [password, setPassword] = useState<string>('')
    const [error, setError] = useState<string>('')
    const navigate = useNavigate()
    const [eye, setEye] = useState<boolean>(false)

    const getemail = () => {
        if(user){
            let len = 0;
            for(let char of user.email){
                if(char !== "@") len++
                else break
            }
            return `Веведите пароль ${user.email.slice(0, 1)}${'.'.repeat(len - 1)}${user.email.slice(len, user.email.length)}`
        }else navigate('/login')
    }

    return(
        <div>
            <h1>Введите пароль</h1>
            <label>{getemail()}</label>
            <div>
                <input 
                    onChange={(e)=>{setPassword(e.target.value)}}
                    type={eye ? 'text' : 'password'}
                    ></input>
                <button onClick={()=>{setEye(!eye)}}><img src={eye ? closeeye : openeye}></img></button>
            </div>
            <p className="error">{error}</p>
            <button onClick={async()=>{
                setError('')
                const request = await requestStartPasswordChange(password)
                if(request.status){
                    navigate('/personal-account/change-password')
                }
                else setError(String(request.reason))
                }} className="submit">Продолжить</button>
        </div>
    )
}
