import { Link } from "react-router-dom";

export default function Header(){
    return(
        <header>
            <Link to={'/'}>Главная</Link>
            <Link to={'/'}>Профиль</Link>
            <Link to={'/'}>Записи</Link>
            <Link to={'/'}>Мысли</Link>
        </header>
    )
}