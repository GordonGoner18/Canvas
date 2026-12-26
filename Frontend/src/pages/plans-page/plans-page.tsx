import { useState } from "react"
import type { Plans, User } from "../../interface/interfaces"
import './plans-page.css'
import { useNavigate } from "react-router-dom"
import { requestCheckPlan } from "../../api/plans/check-plan"
import { UpadatePalnCheck } from "../../hooks/updatepalns"
import { formatPlanTime } from "../../utils/format-plan-time"

interface Props{
    user: User
    setUser:(value: User | null) => void
}

export default function Plans({user, setUser}: Props){
    const [index, setIndex] = useState<number>(0)
    const navigate = useNavigate()

    return(
        <div className="plans-body">
            <section className="plans-button-body">
                <button className="make-plan-button" onClick={()=>{navigate('/makeplan')}}>Сделать план</button>
                <h1>Ваши планы</h1>
                    {user.plans.length > 0 ? user.plans.toSorted(({plandate: a}, {plandate: b})=> new Date(b).getTime() - new Date(a).getTime()).map(
                    (plan)=>{
                        const i = user.plans.findIndex((prev)=>prev.id === plan.id)
                        return(
                            <button key={i} className="plans-button" onClick={()=>{setIndex(i)}}>
                                <div>
                                    <label className={plan.checked ? "sriked" : "normal"}>{plan.value.title.length >= 20 ? `${plan.value.title.slice(0, 20)}...` : plan.value.title}</label>
                                    <input checked={plan.checked ? true : false} type="checkbox" onChange={async()=>{
                                    const request = await requestCheckPlan(plan.id)
                                    if(request.status){
                                        UpadatePalnCheck(setUser,user,request.plan,i)
                                        console.log(index)  
                                    }
                                    }}></input>
                                    <p className={plan.checked ? "sriked" : "normal"}>{plan.value.text.length >= 20 ? `${plan.value.text.slice(0, 20)}...` : plan.value.text}</p>
                                    <p>{formatPlanTime(plan)}</p>
                                </div> 
                            </button>
                        )
                    }
                ):<h2>Пока планов нет</h2>}
            </section>
            <section className="plans-review-body">
                <h1>{ user.plans.length > 0 ? index >= 0 ? user.plans[index].value.title : 'Здесь будут ваши планы' : 'Планов пока нет'}</h1>
                <p>{ user.plans.length > 0 ? index >= 0 ? user.plans[index].value.text : '' : ''}</p>
            </section>
        </div>
    )
}
