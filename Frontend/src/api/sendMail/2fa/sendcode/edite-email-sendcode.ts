import type { ApiResult } from "../../../../types/types"

export async function requestEditeEmailSendCode():Promise<ApiResult>{

    try{
        const request = await fetch('http://localhost:3000/api/email/editeemail/sendcode',{
            method: "GET",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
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