import type { ApiResult } from "../../types/types"

// Сейчас не вызывается во фронтенде.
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
            const parsed = await reqest.json()
            return {status: false, reason: parsed.message}
        }

    }catch(err: any){
        console.log(err)
        return {status: false, reason: err.toString()}
    }

}
