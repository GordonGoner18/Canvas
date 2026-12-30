import type { ApiResult } from "../../../../types/types";

export async function requestSendMailSwithToStepAuth():Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/email/swithtwostepauth/sendcode',{
            method: "GET",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
        })
        if(request.ok) return {status: true}
        const parsed = await request.json()
        return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
