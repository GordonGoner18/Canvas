import type { ApiResult } from "../../types/types";

export async function requestDeleteNote(id:number):Promise<ApiResult<{ id: number }>>{
    try{
        const reqest = await fetch("http://localhost:3000/api/notes/delete",{
            method: 'DELETE',
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({id: id})
        })
        if(reqest.ok) return {status: true, id: await reqest.json().then(({id})=>id)}
        const parsed = await reqest.json()
        return {status: false, reason: String(parsed.message)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
