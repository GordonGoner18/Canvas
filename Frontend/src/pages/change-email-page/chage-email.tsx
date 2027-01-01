import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { checkEmail } from "../../utils/validation"
import { requestEditeEmail } from "../../api/updateUser/edite-email"
import "../reg-page/reg.css"
import "./chage-email.css"

export default function ChangeEmail() {
    const [email, setEmail] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const navigate = useNavigate()


    async function submitEmail() {
        const address = email.trim()
        const result = checkEmail(address)
        if (result !== true) return setErrorMessage(result)
        const request = await requestEditeEmail(address)
        if (!request.status) return setErrorMessage(request.reason)
        navigate('checkcode/checkemail')
    }

    return (
        <section className="Reg-body change-email">
            <h1>Смена почты</h1>
            <label htmlFor="new-email">Новая электронная почта</label>
            <input
                id="new-email"
                autoComplete="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={event => setEmail(event.target.value)}
            />
            <p className="error-message" role="alert">{errorMessage}</p>
            <div className="change-email-actions">
                <Link to="/personal-account/personal-data">Назад</Link>
                <button className="reg-submit" type="button" onClick={submitEmail}>Продолжить</button>
            </div>
        </section>
    )
}
