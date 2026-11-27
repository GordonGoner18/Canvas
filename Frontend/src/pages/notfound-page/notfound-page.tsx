import { Link } from "react-router-dom";

export default function Notfound(){
    return(
        <div id="Notfound-body">
            <label>Страница не найдена 404</label>
            <Link to={'/'}>На главную</Link>
        </div>
    )
}