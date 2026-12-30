import type { ApiResult } from "../../../../types/types";

export async function requestEditePasswordCheckCode(code: string):Promise<ApiResult>{
    const data = {
        code: code,
    }
    try{
        const request = await fetch('http://localhost:3000/api/email/editepassword/checkcode',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parsed = await request.json()
        if(request.ok) return {status: true}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}