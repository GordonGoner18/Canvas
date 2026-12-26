import type { ApiResult } from "../../types/types"

export async function requestSendRegEmail(email: string): Promise<ApiResult>{
    const data = {
        email: email,
    }
    try{
        const reqest = await fetch(`http://localhost:3000/api/reg-check-email`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        const parsed = await reqest.json()
        if(reqest.ok){
            return {status: true}
        }else{
            return {status: false, reason: parsed.json()}
        }

    }catch(err: any){
        console.log(err)
        return {status: false, reason: err}
    }

}
