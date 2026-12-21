import type { RegResult } from "../types/types"

export async function regreqest (name: string, email: string, password: string): Promise<RegResult>{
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

export async function reqsendemial(email: string): Promise<Omit<RegResult, 'user'>>{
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
        return {status: false, reason: err.toString()}
    }

}

// Сейчас не вызывается во фронтенде.
export async function checkcodeforreg(code: string): Promise<RegResult>{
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

