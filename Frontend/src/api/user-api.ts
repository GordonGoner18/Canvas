import type { User } from "../interface/interfaces"
import type { ApiResult } from "../types/types"

export async function requestCurrentUser():Promise<ApiResult<{ user: User | null }>>{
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
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}

// Сейчас не вызывается во фронтенде.
export async function requestEditEmail(email: string):Promise<ApiResult<{ user: User | null }>>{
    try{
        const request = await fetch('http://localhost:3000/api/user/editename',{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({name: email})
        })
        if(request.ok){
            return {status: true, user: await request.json()}
        }else{
            return {status: false, reason: await request.json().then(({message})=>message)}
        }
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}