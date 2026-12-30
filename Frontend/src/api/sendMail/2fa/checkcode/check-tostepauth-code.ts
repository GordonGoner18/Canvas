import type { User } from "../../../../interface/interfaces";
import type { ApiResult } from "../../../../types/types";

export async function requestToStepAuthCheckCode(code: string, email: string):Promise<ApiResult<{data: User}>>{
    const data = {
        code: code,
        email: email
    }
    try{
        const request = await fetch('http://localhost:3000/api/email/twostepauth/checkcode',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parsed = await request.json()
        if(request.ok) return {status: true, data: parsed}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}