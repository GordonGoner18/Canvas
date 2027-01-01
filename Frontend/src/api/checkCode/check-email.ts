import type { User } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

export async function requestCheckEmail(code: string):Promise<ApiResult<{data: User}>>{
    const data = {
        code: code,
    }
    try{
        const request = await fetch('http://localhost:3000/api/email/checkemail/checkcode',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(data),
            credentials: 'include',
        })
        const parsed = await request.json()
        if(request.ok) return {status: true, data: parsed}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}