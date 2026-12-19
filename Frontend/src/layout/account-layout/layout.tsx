import { Outlet } from "react-router-dom";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import type { User } from "../../interface/interfaces";
import AccountSidePannel from "../../pages/personal-accout-page/side-pannel/side-pannel";

interface Props{
    user: User | null;
}

export default function AccountLayout({user}: Props){
    return(
        <>
            <Header user={user}/>
            <AccountSidePannel/>
            <Outlet context={{user}}/>
            <Footer/>
        </>
    )
}