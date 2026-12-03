import type { User } from "../interface/interfaces"
import type { LoginResult } from "../types/types"

export async function loginreqest (email: string, password: string): Promise<LoginResult>{
    const data = {
        email: email,
        password: password,
    }

    try{
        const reqest = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        if(reqest.ok){
            const user: User | null = await reqest.json()
            return {status: true, user: user}
        }else{
            return {status: false, reason: await reqest.json().then(({message})=>message)}
        }
    }catch(err: any){
        console.log(err)
        return {status: false, reason: err.toString()}
    }

}