import {  NavLink, useNavigate } from "react-router-dom";
import './reg.css'
import openeye from '../../img/eye-open.png'
import closeeye from '../../img/eye-close.png'
import { useState } from "react";
import { checkEmail, checkPassword, checkName } from "../../utils/validation";
import { reqsendemial } from "../../api/reg-api";
import type { StateForCheckCode } from "../../types/types";
import type { preUser } from "../../interface/interfaces";


interface Props {
    purpose: StateForCheckCode;
    setPreuser: ({email, name, password}: preUser) => void;
}

export default function Reg({purpose, setPreuser} : Props){
    const [showpassword, setShowpassword] = useState<boolean>(false)
    const [errormessage, setErrormessage] = useState<string>('')
    const [name, setName] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [repeat, setRepeat] = useState<string>('')

    const navigate = useNavigate()

    const check = async function(){
        if(checkName(name) !== true){
            setErrormessage(checkName(name) as string)
            return false
        }
        else if(checkEmail(email) !== true){
            setErrormessage(checkEmail(email) as string)
            return false
        }
        else if(checkPassword(password, repeat) !== true){
            setErrormessage(checkPassword(password, repeat) as string)
            return false
        }else{
            setErrormessage('')
            const reqest = await reqsendemial(email, purpose.purpose)
            if(reqest.status){
                setPreuser({email: email, name: name, password: password})
                navigate('/regemailcode')
            }else{
                setErrormessage(reqest.reason)
            }
        }
    }


    return(
        <div className="Reg-body">
            <h1>Регистрация</h1>
            <div className="switch">
                <NavLink to="/login">Вход</NavLink>
                <NavLink to="/reg">Регистрация</NavLink>
            </div>
            <label>Введите имя</label>
            <input placeholder="введите ваше имя" value={name} onChange={(e) => setName(e.target.value)}></input>
            <label>Введите почту</label>
            <input placeholder="введите вашу почту" value={email} onChange={(e) => setEmail(e.target.value)}></input>
            <label>Введите пароль</label>
            <div className="reg-password"><input placeholder="введите ваш пароль" type={showpassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}></input><button onClick={()=>setShowpassword(showpassword ? false : true)} className="passowrd-toggle" aria-label={showpassword ? "Скрыть пароль" : "Показать пароль"}><img src={showpassword ? openeye : closeeye} alt=""></img></button></div>
            <label>Повторите пароль</label>
            <input placeholder="повторите ваш пароль" type={showpassword ? "text" : "password"} value={repeat} onChange={(e) => setRepeat(e.target.value)}></input>
            {errormessage && <label className="error-message">{errormessage}</label>}
            <button className="reg-submit" onClick={()=>check()}>Продолжить</button>
        </div>
    )
}
