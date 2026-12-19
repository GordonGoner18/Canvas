import { Outlet } from "react-router-dom";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import type { User } from "../../interface/interfaces";

interface Props{
    user: User | null;
}

export default function Layout({user}: Props){
    return(
        <>
            <Header user={user}/>
            <Outlet context={{user}}/>
            <Footer/>
        </>
    )
}