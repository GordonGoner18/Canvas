import type { PlanFroSend, Plans } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

export async function requestCreatePlan(plan:PlanFroSend):Promise<ApiResult<{ plan: Plans }>>{
    const data:PlanFroSend = {
        until: plan.until,
        value:{
            title: plan.value.title,
            text: plan.value.text,
        },
    }
    try{
        const request = await fetch('http://localhost:3000/api/plans/createplan',{
            method: 'POST',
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
