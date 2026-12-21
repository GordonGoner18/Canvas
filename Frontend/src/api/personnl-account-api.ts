import type { ApiResult } from "../types/types";

export async function editPasswordRequest(password: string):Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/email/sendcodeforedite',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({password: password})
        })
        if(request.ok) return {status: true}
        else return {status: false, reason: await request.json().then(({message})=>message)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}


// Сейчас не вызывается во фронтенде.
export async function delSessionRequest():Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/email/deleditesession',{
            method: "GET",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
        })
        if(request.ok) return {status: true}
        else return {status: false, reason: await request.json().then(({message})=>message)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

// Сейчас не вызывается во фронтенде.
export async function checkCodeRequest(code: string):Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/email/checkcodeforedite',{
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({code: code})
        })
        if(request.ok) return {status: true}
        else return {status: false, reason: await request.json().then(({message})=>message)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

export async function setnewpassordRequest(password: string):Promise<ApiResult>{
    try{
        const request = await fetch('http://localhost:3000/api/updatepassword',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({password: password})
        })
        if(request.ok) return {status: true}
        else return {status: false, reason: await request.json().then(({message})=>message)}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}