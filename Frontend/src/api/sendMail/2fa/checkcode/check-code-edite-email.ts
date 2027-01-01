import type { ApiResult } from "../../../../types/types"

export async function requestEditeEmailCheckCode(code: string):Promise<ApiResult>{
    const data = {
        code: code
    }

    try{
        const request = await fetch('http://localhost:3000/api/email/editeemail/checkcode',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parserd = await request.json()
        if(request.ok){
            return {status: true}
        }else{
            return {status: false, reason: parserd.message}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
