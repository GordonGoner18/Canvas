import { Link } from "react-router-dom";
import './header.css'
import { requestLogout } from "../../api/auth/logout";
import type { User } from "../../interface/interfaces";

interface Props{
    user: User | null;
}

export default function Header({user}: Props) {
    return (
        <header className="site-header">
            <Link to="/" className="site-header__brand">Canvas</Link>
            <nav className="site-header__nav" aria-label="Основная навигация">
                <Link to="/">Главная</Link>
                <Link to="/personal-account">Профиль</Link>
                <Link to="/notes">Заметки</Link>
                <Link to="/plans">Планы</Link>
                <Link to="/login" onClick={user ? ()=>{requestLogout()} : () => {}}>{user ? 'Выход' : 'Вход'}</Link>
            </nav>
        </header>
    )
}
