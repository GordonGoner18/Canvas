import type { ApiResult } from "../../types/types";

export async function requestSendMailSwithToStepAuth():Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/email/tostepauth',{
            method: "GET",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
        })
        const parsed = await request.json()
        if(request.ok) return {status: true}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
