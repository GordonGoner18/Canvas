import type { ApiResult } from "../../types/types";

export async function requestUpdatePassword(password: string):Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/updatepassword',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({password: password})
        })
        if(request.ok) return {status: true}
        const parsed = await request.json()
        return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
