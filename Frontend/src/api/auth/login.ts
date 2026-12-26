import type { User } from "../../interface/interfaces"
import type { LoginInterface } from "../../interface/request.interface"
import type { ApiResult } from "../../types/types"

export async function requestLogin (value: LoginInterface): Promise<ApiResult<{ user: User | null }, { reason: string }>>{
    try{
        const reqest = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(value)
        })
        if(reqest.ok){
            const user: User | null = await reqest.json()
            return {status: true, user: user}
        }else{
            const parsed = await reqest.json()
            return {status: false, reason: parsed.message}
        }
    }catch(err: any){
        console.log(err)
        return {status: false, reason: err.toString()}
    }

}
