import type { PlanFroSend, Plans } from "../interface/interfaces"
import type { ApiResult } from "../types/types"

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
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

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
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}