export async function requestFogetPasswordCheckCode(code: string, email: string){
    const data = {
        code: code,
        email: email,
    }
    try{
        const request = await fetch('http://localhost:3000/api/email/forgetpassword/checkcode',{
            method: "PATCH",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(data)
        })
        const parsed = await request.json()
        if(request.ok) return {status: true}
        else return {status: false, reason: parsed.message}
    }catch(err){
        console.log(err)
        return {status: false, reason: String(err)}
    }
}