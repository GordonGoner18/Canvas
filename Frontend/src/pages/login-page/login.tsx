import { NavLink, useNavigate } from "react-router-dom";
import '../reg-page/reg.css'
import './login.css'
import openeye from '../../img/eye-open.png'
import closeeye from '../../img/eye-close.png'
import { useState } from "react";
import { checkEmail, checkPassword} from "../../utils/validation";
import { requestLogin } from "../../api/auth/login";
import type { User } from "../../interface/interfaces";
import { requestSendMailTwoStepAuth } from "../../api/sendMail/2fa/sendcode/send-two-step-auth";

interface Props{
    setUser: (value: User | null) => void,
    setEmail: (value: string) => void
    email: string
}

export default function Login({ setUser,setEmail, email }: Props){
    const [showpassword, setShowpassword] = useState<boolean>(false)
    const [errormessage, setErrormessage] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const navigate = useNavigate()

    const check = async function(){
        if(checkEmail(email) !== true){
            setErrormessage(checkEmail(email) as string)
            return false
        }
        else if(checkPassword(password, password) !== true){
            setErrormessage(checkPassword(password, password) as string)
            return false
        }else{
            setErrormessage('')
            const reqest = await requestLogin(email,password)
            if(reqest.status === true){
                setUser(reqest.user)
                console.log(reqest.user)
                navigate('/')
            }else if(reqest.status === '2fa'){
                const sendCodeRequest = await requestSendMailTwoStepAuth(email)
                if(sendCodeRequest.status === true){
                    navigate('/checkcode/tostepauth')
                }else{
                    setErrormessage(String(sendCodeRequest.reason))
                }
            }else{
                setErrormessage(String(reqest.reason))
            }
        }
    }

    return(
        <div className="Reg-body Login-body">
            <h1>Вход</h1>
            <div className="switch">
                <NavLink to="/login">Вход</NavLink>
                <NavLink to="/reg">Регистрация</NavLink>
            </div>
            <label>Введите почту</label>
            <input placeholder="введите вашу почту" value={email} onChange={(e) => setEmail(e.target.value)}></input>
            <label>Введите пароль</label>
            <div className="reg-password"><input placeholder="введите ваш пароль" type={showpassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}></input><button onClick={()=>setShowpassword(showpassword ? false : true)} className="passowrd-toggle" aria-label={showpassword ? "Скрыть пароль" : "Показать пароль"}><img src={showpassword ? openeye : closeeye} alt=""></img></button></div>
            {errormessage && <label className="error-message">{errormessage}</label>}
            <button className="reg-submit" onClick={()=>check()}>Продолжить</button>
        </div>
    )
}
