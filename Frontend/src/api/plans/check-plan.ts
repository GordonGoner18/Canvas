import type { Plans } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

export async function requestCheckPlan(id: number):Promise<ApiResult<{ plan: Plans }>>{
    const data = {
        id: id
    }
    try{
        const request = await fetch('http://localhost:3000/api/plans/check',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data),
        })
        if(request.ok){
            return {status: true, plan: await request.json()}
        }else{
            const parsed = await request.json()
            return {status: false, reason: parsed.message}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
