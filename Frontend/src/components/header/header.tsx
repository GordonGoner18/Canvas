import { Link } from "react-router-dom";
import './header.css'
import { LogOut } from "../../api/login-api";

export default function Header() {
    return (
        <header className="site-header">
            <Link to="/" className="site-header__brand">Canvas</Link>
            <nav className="site-header__nav" aria-label="Основная навигация">
                <Link to="/">Главная</Link>
                <Link to="/">Профиль</Link>
                <Link to="/">Заметки</Link>
                <Link to="/plans">Планы</Link>
                <Link to="/" onClick={()=>{LogOut()}}>Выйти</Link>
            </nav>
        </header>
    )
}
