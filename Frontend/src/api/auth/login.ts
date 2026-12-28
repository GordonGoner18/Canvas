import type { LoginResult } from "../../types/types"

export async function requestLogin (email: string, password: string): Promise<LoginResult>{
    const data = {
        email: email,
        password: password,
    }
    try{
        const reqest = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parserd = await reqest.json()
        if(!reqest.ok) return {status: false, reason: parserd.message}
        if(parserd?.email) return {status: true, user: parserd}
        if(parserd?.status === '2fa') return {status: '2fa'}
        return {status: false, reason: 'Ошибка'}
    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }

}
