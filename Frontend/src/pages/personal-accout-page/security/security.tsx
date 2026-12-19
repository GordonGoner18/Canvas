import { Link } from "react-router-dom"
import './security.css'

export function SecurityPage() {
    return (
        <section className="account-security">
            <h1>Безопасность</h1>
            <Link to="../accept-password">Сменить пароль</Link>
            
        </section>
    )
}
