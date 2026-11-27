import type { RegResult } from "../types/types"

export async function regreqest (name: string, email: string, password: string, regdate: Date): Promise<RegResult>{
    const data = {
        name: name,
        email: email,
        password: password,
        regdate: regdate,
    }

    try{
        const reqest = await fetch('http://localhost:3000/api/reg', {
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