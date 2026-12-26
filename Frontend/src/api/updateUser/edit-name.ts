import type { User } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

// Сейчас не вызывается во фронтенде.
export async function requestEditName(name: string):Promise<ApiResult<{ user: User | null }>>{
    try{
        const request = await fetch('http://localhost:3000/api/user/editename',{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({name: name})
        })
        if(request.ok){
            return {status: true, user: await request.json()}
        }else{
            const parsed = await request.json()
            return {status: false, reason: parsed.message}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
