import type { AuntificationResult } from "../types/types"

export async function AuntificationRequest():Promise<AuntificationResult>{
    try{
        const request = await fetch('http://localhost:3000/api/autification',{
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        })
        if(request.ok){
            return {status: true, user: await request.json()}
        }else{
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false}
    }
}