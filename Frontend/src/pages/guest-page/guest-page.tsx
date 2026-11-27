import './guest-page.css'
import { useNavigate } from 'react-router-dom'

export default function Guest(){
    const navicate = useNavigate()

    return(
        <div id="Guest-page-body">
            <label id='hello-label'>Добро пожадловать в Canvas</label>
            <button onClick={()=> navicate('/login')} id='reg-button'>Войти</button>
        </div>
    )
}