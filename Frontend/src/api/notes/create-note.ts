import type { CreateNote } from "../../interface/notes.inteface";
import type { Notes } from "../../interface/interfaces";
import type { ApiResult } from "../../types/types";

export async function requestCreateNote(data: CreateNote):Promise<ApiResult<{ note: Notes }>>{
    try{
        const request = await fetch('http://localhost:3000/api/notes/createnote',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data),
        })
        if(request.ok){
            return {status: true, note: await request.json()}
        }else{
            const parsed = await request.json()
            return {status: false, reason: parsed.message}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}
