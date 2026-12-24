import type { User } from "../interface/interfaces"
import type { ApiResult } from "../types/types"

export async function requestReg (name: string, email: string, password: string): Promise<ApiResult>{
    const data = {
        name: name,
        email: email,
        password: password,
    }

    try{
        const reqest = await fetch('http://localhost:3000/api/reg',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(reqest.ok){
            return {status: true}
        }else{
            return {status: false, reason: await reqest.json().then(({message})=>message)}
        }

    }catch(err: any){
        console.log(err)
        return {status: false, reason: err.toString()}
    }

}

export async function requestSendRegEmail(email: string): Promise<ApiResult>{
    const data = {
        email: email,
    }
    try{
        const reqest = await fetch(`http://localhost:3000/api/reg-check-email`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        if(reqest.ok){
            return {status: true}
        }else{
            return {status: false, reason: await reqest.json().then(({message})=>message)}
        }
        
    }catch(err: any){
        console.log(err)
        return {status: false, reason: err}
    }

}

// Сейчас не вызывается во фронтенде.
export async function requestCheckRegCode(code: string): Promise<ApiResult<{user: User}>>{
    const data = {
        code: code,
    }

    try{
        const reqest = await fetch(`http://localhost:3000/api/email/checkcodeforreg`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data),
        })
        const parsed = await reqest.json()
        if(reqest.ok){
            return {status: true, user: parsed}   
        }else{
            return {status: false, reason: parsed.message}
        }
        
    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }
    
}

