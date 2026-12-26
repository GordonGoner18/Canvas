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
        const parserd = await reqest.json()
        if(reqest.ok){
            window.location.reload()
            return {status: true}
        }else return {status: false, reason: String(parserd)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
