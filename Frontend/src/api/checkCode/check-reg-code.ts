import type { User } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

export async function requestCheckRegCode(code: string): Promise<ApiResult<{user: User}>>{
    const data = {
        code: code,
    }

    try{
        const reqest = await fetch('http://localhost:3000/api/email/checkcodeforreg',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data),
        })
        const parsed = await reqest.json()
        if(reqest.ok){
            return {status: true, user: parsed}
        }else{
            return {status: false, reason: parsed.message}
        }

    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }

}
