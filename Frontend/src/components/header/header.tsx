import { Link } from "react-router-dom";
import './header.css'

export default function Header() {
    return (
        <header className="site-header">
            <Link to="/" className="site-header__brand">Canvas</Link>
            <nav className="site-header__nav" aria-label="Основная навигация">
                <Link to="/">Главная</Link>
                <Link to="/">Профиль</Link>
                <Link to="/">Записи</Link>
                <Link to="/">Мысли</Link>
            </nav>
        </header>
    )
}
