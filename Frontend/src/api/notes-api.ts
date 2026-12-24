import type { CreateNote } from "../interface/notes.inteface";
import type { Notes } from "../interface/interfaces";
import type { ApiResult } from "../types/types";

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
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

export async function requestEditNote(updateinfo: CreateNote, id: number):Promise<ApiResult<{ note: Notes }>> {
    const data = {
        title: updateinfo.title,
        text: updateinfo.text,
        name: updateinfo.name,
        id: id,
    }
    try{
        const request = await fetch('http://localhost:3000/api/notes/edite',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify(data),
        })
        if(request.ok){
            return {status: true, note: await request.json()}
        }else{
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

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
        else return {status: false, reason: String(await reqest.json().then(({message})=>message))}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}