import type { AuthFlowResult } from "../../types/types"

export async function requestLogin (email: string, password: string): Promise<AuthFlowResult>{
    const data = {
        email: email,
        password: password,
    }
    try{
        const request = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parserd = await request.json()
        if(!request.ok) return {status: false, reason: parserd.message}
        if(parserd?.email) return {status: true, user: parserd}
        if(parserd?.status === '2fa') return {status: '2fa'}
        return {status: false, reason: 'Ошибка'}
    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }

}
