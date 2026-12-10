import { useState } from 'react'
import { makeplanreqest } from '../../api/make-plan-api'
import './make-plane.css'
import type { PlanFroSend } from '../../interface/interfaces'

export default function MakePlane(){
    const[plan, setPlan] = useState<PlanFroSend>({
        value: {
            title: '',
            text: '',
        },
        until: null,
    })
    const [errormessage, setErrormessage] = useState<string>()

    const checkdata = ():string | true => {
        if(!plan.value.text) return 'поле с описанием обязательное'
        else if(!plan.value.title) return 'поле с именем обязательное'
        return true
    }

    return(
        <div>
            <label>Сделать план</label>
            <p>Название плана</p>
            <input onChange={(e)=>{setPlan(prev => (
                {
                    ...prev,
                    value:{
                        ...prev.value,
                        title: e.target.value
                    }
                }
            ))}} className="input-for-title" placeholder="максимальная длина 100 символов"></input>
            <p>Описаниe плана</p>
            <textarea onChange={(e)=>{setPlan(prev => (
                {
                    ...prev,
                    value:{
                        ...prev.value,
                        text: e.target.value
                    }
                }
            ))}}  className="input-for-text" placeholder="максимальная длина 200 символов"></textarea>
            <p>Срок выполнения</p>
            <input onChange={(e)=>{setPlan(prev => (
                {
                    until: new Date(e.target.value),
                    value:{
                        ...prev.value,
                    }
                }
            ))}} type="date"/>
            <p className='error-message'>{errormessage}</p>
            <button onClick={()=>{
                if(typeof checkdata !== 'string'){
                    makeplanreqest(plan)
                }else{
                    setErrormessage(checkdata)
                }
            }} className="submit">Продолжить</button>
        </div>
    )
}