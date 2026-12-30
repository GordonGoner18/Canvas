export async function requestFogetSendCodePassword(email: string){
    try{
        const request = await fetch('http://localhost:3000/api/email/forgetpassword/sendcode',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            credentials: 'include',
            body: JSON.stringify({email: email})
        })
        const parsed = await request.json()
        if(request.ok) return {status: true}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}   