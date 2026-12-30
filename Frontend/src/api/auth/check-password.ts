import type { CheckPasswordResult } from "../../types/types"

export async function requestCheckPassword(password: string): Promise<CheckPasswordResult>{
    const data = {
        password: password,
    }
    try{
        const request = await fetch('http://localhost:3000/api/changepassword/checkpassword', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parserd = await request.json()
        if(!request.ok) return {status: false, reason: parserd.message}
        else if(parserd?.status === '2fa') return {status: '2fa'}
        return {status: true}
    }catch(err: any){
        console.log(err)
        return {status: false, reason: String(err)}
    }

}