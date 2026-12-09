import type { User } from "../../interface/interfaces";
import "./home-page.css";


export default function Home({user}:{user:User}){
    const now = ()=>new Date().getHours()
    const hellotime = () =>{
        if(now() > 6 && now() <= 12) return "Доброе утро "
        else if(now() > 12 && now() <= 18) return "Добрый день "
        else if(now() > 18) return "Добрый вечер "
        else if(now() > 0 && now() <= 6) return "Доброй ночи "
    }

    return(
        <div>
            <label>
                {`${hellotime()}${user.name}`}
            </label>
            <section>
                <h1>Планы</h1>
                {user.plans ? user.plans.toSorted(({plandate: a}, {plandate: b}) => a.getTime() - b.getTime() ).slice(0, 3).map((plan)=>{
                    return (
                        <div className="recently-palans">
                            {plan.checked ? <div><label>{plan.value.title}</label><input type="checkbox"></input><p>{plan.value.text}</p></div> : <div><s>{plan.value.title}</s><p></p><s>{plan.value.text}</s></div>}
                        </div>
                    )
                }): <h2>Планов пока нет</h2>}
            </section>
            <section>
                <h1>Заметки</h1>
                {user.note ? user.note.toSorted(({notedate: a}, {notedate: b}) => a.getTime() - b.getTime() ).slice(0, 1).map((note)=>{
                    return (
                        <div className="recently-palans">
                            {note ? <div><label>{note.value.title}</label><p>{note.value.text}</p><p>{note.notedate.toDateString()}</p></div> : <div><label>Пока что заметок нет</label></div>}
                        </div>
                    )
                }): <h2>Заметок пока нет</h2>}
            </section>
            <div>
                <button>Сделать заметку</button>
                <button>Сделать план</button>
            </div>
        </div>
    )
}