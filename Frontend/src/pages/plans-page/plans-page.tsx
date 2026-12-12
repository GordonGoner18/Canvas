import { useState } from "react"
import type { Plans } from "../../interface/interfaces"
import './page.css'
import { useNavigate } from "react-router-dom"

interface Props{
    plans: Plans[] | null
}

export default function Plans({plans}: Props){
    const [index, setIndex] = useState<number | null>(null)
    const navigate = useNavigate()

    return(
        <div className="plans-body">
            <section className="plans-button-body">
                <button className="make-pla-button" onClick={()=>{navigate('/makeplan')}}>Сделать план</button>
                <h1>Ваши планы</h1>
                    {plans ? plans.map(
                    (plan, index)=>{
                        return(
                            <button key={index} className="plans-button" onClick={()=>{setIndex(index)}}>
                                {plan.value.title.length > 30 ? plan.checked ? <s>{plan.value.title.slice(0, 30)}...</s> : `${plan.value.title.slice(0, 30)}...` : plan.checkdate ? <s>{plan.value.title}</s> : plan.value.title}
                            </button>
                        )
                    }
                ):<h2>Пока планов нет</h2>}
            </section>
            <section className="plans-review-body">
                <h1>{(plans && index) ? plans[index].value.title : 'Здесь будут ваши планы'}</h1>
                <p>{(plans && index) ? plans[index].value.text : ''}</p>
                {(plans && index) && (plans[index].checked && plans[index].checkdate) && <h6>{plans[index].checkdate.getTime()}</h6>}
            </section>
        </div>
    )
}