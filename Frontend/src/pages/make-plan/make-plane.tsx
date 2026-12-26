import { useState } from 'react'
import { requestCreatePlan } from '../../api/plans/create-plan'
import './make-plane.css'
import type { PlanFroSend, User } from '../../interface/interfaces'
import { useNavigate } from 'react-router-dom'

interface Props{
    setUser: (value: User | null) => void;
    user: User;
}

export default function MakePlane({ setUser, user }: Props){
    const[plan, setPlan] = useState<PlanFroSend>({
        value: {
            title: '',
            text: '',
        },
        until: null,
    })
    const [errormessage, setErrormessage] = useState<string>()
    const navigate = useNavigate()

    const checkdata = ():void | true => {
        if(plan.value.title === "") setErrormessage('поле с именем обязательное')
        else if(plan.value.text === "") setErrormessage('поле с описанием обязательное')
        else if(plan.until === null) setErrormessage('Укажите дату и время выполнения')
        else return true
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
            <p id="plan-deadline-label">Дата и время выполнения</p>
            <input
                type="datetime-local"
                step={60}
                aria-labelledby="plan-deadline-label"
                onChange={(event) => {
                    const value = event.currentTarget.value
                    const until = value ? new Date(value) : null
                    setPlan(prev => ({ ...prev, until }))
                }}
            />
            <p className='error-message'>{errormessage}</p>
            <button onClick={()=>{
                if(checkdata() === true){
                    setErrormessage('')
                    console.log(plan)
                    requestCreatePlan(plan).then((res)=>{
                        if(res.status){
                            setUser(
                                {
                                    ...user,
                                    plans: [...user.plans, res.plan]
                                }
                            )
                            navigate('/plans')
                        }else{
                            setErrormessage(String(res.reason))
                        }
                    })
                }
            }} className="submit">Продолжить</button>
        </div>
    )
}