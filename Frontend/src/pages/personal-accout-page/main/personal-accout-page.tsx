import { useOutletContext } from "react-router-dom"
import type { User } from "../../../interface/interfaces"
import { hellotime } from "../../../utils/hellotime"



export default function PersonalAccount(){
    const {user} = useOutletContext<{user: User | null}>()

    return (
        <div>
            <section>
                <h1>{`${hellotime()}${user?.name}`}</h1>
            </section>
        </div>
    )
}