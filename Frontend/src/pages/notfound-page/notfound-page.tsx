import { Link } from "react-router-dom";
import "./notfound-page.css";

export default function Notfound() {
    return (
        <main id="Notfound-body">
            <div className="notfound-card">
                <h1>
                    <span className="notfound-code">404</span>
                    Страница не найдена
                </h1>
                <Link to="/">На главную</Link>
            </div>
        </main>
    );
}
