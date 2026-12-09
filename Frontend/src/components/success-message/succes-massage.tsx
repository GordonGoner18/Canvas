import { useNavigate } from "react-router-dom"
import type { SuccesMessage } from "../../interface/interfaces"
import "./succes-massage.css"


export default function SuccesMassage({purpose}:{ purpose :SuccesMessage}){
    const navigate = useNavigate()
    
    return (
        <div id="succes-massage">
            <label>{purpose.forthat}</label>
            <button onClick={()=>{navigate(`/${purpose.to}`)}}>Продолжить</button>
        </div>
    )
}