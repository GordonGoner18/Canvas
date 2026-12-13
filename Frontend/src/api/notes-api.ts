import type { CreateNote } from "../interface/notes.inteface";
import type { MakeNoteResult } from "../types/types";

export async function createnote(data: CreateNote):Promise<MakeNoteResult>{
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

export async function editenote(updateinfo: CreateNote, id: number):Promise<MakeNoteResult> {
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