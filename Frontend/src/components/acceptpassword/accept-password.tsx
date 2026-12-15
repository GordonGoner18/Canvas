import { useState } from "react";
import type { User } from "../../interface/interfaces"

interface Props{
    user: User
}

export function AcceptPassword({user}:Props){
    const [password, setPassword] = useState<String>('')

    return(
        <div>
            <h1></h1>
            <label>{`${()=>{
                let len = 0;
                for(let char of user.email){
                    if(char !== "@") len++
                    else break
                }
                return `Веведите пароль ${user.email.slice(0, 1)}...${user.email.slice(length, user.email.length - 1)}`
            }}`}</label>
            <input></input>
            <button></button>
        </div>
    )
}
