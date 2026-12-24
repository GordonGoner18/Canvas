import { useOutletContext } from "react-router-dom";
import type { User } from "../../interface/interfaces";

export default function ToStepAuthPage(){
    const {user} = useOutletContext<{user: User | null}>()
    
}