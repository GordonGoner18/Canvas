import { useNavigate } from "react-router-dom";
import type { User } from "../../interface/interfaces";
import "./home-page.css";
import { checkplan } from "../../api/plans-api";
import { UpadatePalnCheck } from "../../hooks/updatepalns";

interface Props{
    user: User,
    setUser:(value: User | null) => void
}

export default function Home({user, setUser}:Props){
    const now = ()=>new Date().getHours()
    const hellotime = () =>{
        if(now() > 6 && now() <= 12) return "Доброе утро "
        else if(now() > 12 && now() <= 18) return "Добрый день "
        else if(now() > 18) return "Добрый вечер "
        else if(now() > 0 && now() <= 6) return "Доброй ночи "
    }
    const navigate = useNavigate()

    return(
        <div>
            <label>
                {`${hellotime()}${user.name}`}
            </label>
            <section>
                <h1>Планы</h1>
                {user.plans[0] ? user.plans.toSorted(({plandate: a}, {plandate: b}) => new Date(b).getTime() - new Date(a).getTime()).slice(0, 5).map((plan)=>{
                    console.log(user.plans)
                    return (
                        <div className="recently-palans">
                            <div>
                                <label className={!plan.checked ? 'normal' : 'sriked'}>{plan.value.title}</label><input checked={plan.checked ? true : false} type="checkbox" onChange={async()=>{
                                    const request = await checkplan(plan.id)
                                    if(request.status){
                                        const index = user.plans.findIndex((prev)=>prev.id === plan.id)
                                        UpadatePalnCheck(setUser,user,request.plan,index)
                                        console.log(index)
                                    }
                                }}></input><p className={!plan.checked ? 'normal' : 'sriked'}>{plan.value.text}</p>
                            </div>
                        </div>
                    )
                }): <h2>Планов пока нет</h2>}
            </section>
            <section>
                <h1>Заметки</h1>
                {user.note[0] ? user.note.toSorted(({notedate: a}, {notedate: b}) => a.getTime() - b.getTime() ).slice(0, 1).map((note)=>{
                    return (
                        <div className="recently-palans">
                            {note ? <div><label>{note.value.title}</label><p>{note.value.text}</p><p>{note.notedate.toDateString()}</p></div> : <div><label>Пока что заметок нет</label></div>}
                        </div>
                    )
                }): <h2>Заметок пока нет</h2>}
            </section>
            <div>
                <button>Сделать заметку</button>
                <button onClick={()=>{navigate('/makeplan')}}>Сделать план</button>
            </div>
        </div>
    )
}