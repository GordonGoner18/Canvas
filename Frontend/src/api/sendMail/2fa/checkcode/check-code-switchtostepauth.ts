import type { User } from "../../../../interface/interfaces";
import type { ApiResult } from "../../../../types/types";

export async function requestSwitchToStepAuthCheckCode(code: string):Promise<ApiResult<{data: User}>>{
    try{
        const request = await fetch('http://localhost:3000/api/email/swithtwostepauth/switch',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({code: code})
        })
        const parsed = await request.json()
        if(request.ok) return {status: true, data: parsed}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}   