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

export async function reqsendemial(email: string, purpose: string): Promise<RegResult>{
    const data = {
        email: email,
        purpose: purpose,
    }
    const urlelement = function(){ 
        switch(purpose){
            case 'reg': return 'reg-check-email'
        }
    }
    try{
        const reqest = await fetch(`http://localhost:3000/api/${urlelement()}`,{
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

export async function checkcodeforreg(code: string, purpose: string, email: string, password: string, name: string): Promise<RegResult>{
    const data = {
        code: code,
        email: email,
        purpose: purpose,
        name: name,
        password: password,
    }

    try{
        const reqest = await fetch(`http://localhost:3000/api/checkcodeforreg`,{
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


