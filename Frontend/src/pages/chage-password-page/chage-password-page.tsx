import { useState } from 'react'
import './chage-password-page.css'
import closeeye from '../../img/eye-close.png'
import openeye from '../../img/eye-open.png'
import { checkPassword } from '../../utils/validation'
import { requestUpdatePassword } from '../../api/updateUser/update-password'
import { useNavigate } from 'react-router-dom'

export default function ChangePassword(){
    const [passowrd, setPassword] = useState<string>('')
    const [reapedpassowrd, setReapedPassword] = useState<string>('')
    const [error, setError] = useState<string>('')
    const [eye, setEye] = useState<boolean>(false)
    const navigate = useNavigate()


    return(
        <div>
            <h1>Придумайте новый пароль</h1>
            <p>Введите новый пароль</p>
            <div>
                <input
                value={reapedpassowrd}
                onChange={(e)=>{setReapedPassword(e.target.value)}}
                type={!eye ? 'text' : 'password'}
                ></input>
                <button onClick={()=>{setEye(!eye)}}><img src={eye ? closeeye : openeye}></img></button>
            </div>
            <p>Повторите пароль</p>
            <input
            value={passowrd}
            onChange={(e)=>{setPassword(e.target.value)}}
            type={!eye ? 'text' : 'password'}
            ></input>
            <label className='error'>{error}</label>
            <button
            className="submit"
            onClick={
                async ()=>{
                    if(checkPassword(passowrd, reapedpassowrd) === true){
                        const request = await requestUpdatePassword(passowrd)
                        if(request.status){
                            navigate('/')
                        }else setError(String(request.reason))
                    }else setError(String(checkPassword(passowrd, reapedpassowrd)))
                }
            }
            >Продолжить</button>
        </div>
    )
}