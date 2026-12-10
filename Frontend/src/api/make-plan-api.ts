import type { PlanFroSend } from "../interface/interfaces"
import type { MakePlanResult } from "../types/types"

export async function makeplanreqest(plan:PlanFroSend):Promise<MakePlanResult>{
    const data:PlanFroSend = {
        value:{
            title: plan.value.title,
            text: plan.value.text,
        },
        until: plan.until,
    }
    try{
        const request = await fetch('http://localhost:3000/makeplan',{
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
            return {status: false, reason: await request.json().then((message)=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}