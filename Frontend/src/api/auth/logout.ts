import type { ApiResult } from "../../types/types"

export async function requestLogout():Promise<ApiResult>{
    try{
        const reqest = await fetch('http://localhost:3000/api/logout',{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
        })
        if(reqest.ok){
            window.location.reload()
            return {status: true}
        }
        const parsed = await reqest.json()
        return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
