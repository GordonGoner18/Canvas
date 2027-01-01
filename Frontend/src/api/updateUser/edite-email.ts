import type { ApiResult } from "../../types/types"

export async function requestEditeEmail(email: string):Promise<ApiResult>{
    const data = {
        email: email,
    }

    try{
        const request = await fetch('http://localhost:3000/api/editeemail',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data)

        })
        const parserd = await request.json()
        if(request.ok){
            return {status: true}
        }else{
            return {status: false, reason: parserd.message}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}