import type { AuthFlowResult } from "../../types/types";

export async function requsetEditePassword(password: string):Promise<AuthFlowResult>{
    const data = {
        password: password,
    }

    try{
        const request = await fetch('http://localhost:3000/api/user/editepassword',{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(data)
        })
        const parserd = await request.json()
        if(!request.ok) return {status: false, reason: parserd.message}
        else if(parserd?.email) return {status: true, user: parserd}
        else if(parserd?.status === '2fa') return {status: '2fa'}
        return {status: false, reason: "произошла ошибка"}
    }catch(err){
        return {status: false, reason: String(err)}
    }

}