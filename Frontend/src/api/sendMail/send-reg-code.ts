import type { ApiResult } from "../../types/types"

export async function requestSendRegEmail(email: string): Promise<ApiResult>{
    const data = {
        email: email,
    }
    try{
        const reqest = await fetch(`http://localhost:3000/api/email/reg/sendletter`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        if(reqest.ok){
            return {status: true}
        }else{
            const parsed = await reqest.json()
            return {status: false, reason: parsed.message}
        }

    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }

}
