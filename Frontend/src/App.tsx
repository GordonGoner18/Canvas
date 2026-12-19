import { Navigate, Route, Routes } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/header-layout/layout";
import Reg from "./components/reg/reg";
import Login from "./components/login/login";
import Checkcode from "./components/checkcode/checkcode";
import { useEffect, useState } from "react";
import Home from "./pages/home-page/home-page";
import type { User, SuccesMessage } from "./interface/interfaces";
import Notfound from "./pages/notfound-page/notfound-page";
import SuccesMassage from "./components/success-message/succes-massage";
import { AuntificationRequest } from "./api/user-api";
import Plans from './pages/plans-page/plans-page'
import MakePlane from "./pages/make-plan/make-plane";
import MakeNote from "./pages/make-note/make-note";
import { NotesPage } from "./pages/notes-page/notes-page";
import { AcceptPassword } from "./components/acceptpassword/accept-password";
import PersonalAccount from "./pages/personal-accout-page/main/personal-accout-page";
import AccountLayout from "./layout/account-layout/layout";
import { SecurityPage } from "./pages/personal-accout-page/security/security";
import { PersonalDataPage } from "./pages/personal-accout-page/data/data";
import { OtherSettingsPage } from "./pages/personal-accout-page/other/other";
import { StatisticsPage } from "./pages/personal-accout-page/statistics/statistics";
import ChangePassword from "./pages/chage-password-page/chage-password-page";

export default function App(){

  interface preUser {
    email: string;
    name: string;
    password: string;
  }


  const [preuser, setPreuser] = useState<preUser | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [succesmassage, setSuccesmassage] = useState<SuccesMessage | null >(null)

  useEffect(()=>{
    const auntefication = async () => {
      try{
        const getuser = await AuntificationRequest()
        if(getuser.status){
          setUser(getuser.user)
          console.log(getuser.user)
        }
      }catch(err){
        console.log(err)
      }
    }
    auntefication()
    return
  },[])

  return(
    <div>
      <Routes>
        <Route path="/" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <Home setUser={setUser} user={user}/> : <Guest/>}/>
        </Route>
        <Route path="/login" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <Navigate to={'/'}/> : < Login setUser={setUser}/>}/>
        </Route>
        <Route path="/reg" element={<Layout user={user}/>}>
          <Route index element={<Reg setPreuser={setPreuser}/>}/>
        </Route>
        <Route path="/regemailcode" element={<Layout user={user}/>}>
          <Route index element={preuser !== null ? <Checkcode setSuccesmassage={setSuccesmassage} preuser={preuser} setPreuser={setPreuser} purpose={{purpose: 'reg'}}/> : <Navigate to={'/reg'} replace/>}/>
        </Route>
        <Route path="*" element={<Notfound/>}/> 
        <Route path="/success-massage" element={<Layout user={user}/>}>
          <Route element={succesmassage !== null ?<SuccesMassage purpose={succesmassage}/> : <Navigate to={'/'}/>}/>
        </Route>
        <Route path="/plans" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <Plans user={user} setUser={setUser}/> : <Login setUser={setUser}/>}/>
        </Route>
        <Route path="/makeplan" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <MakePlane setUser={setUser} user={user}/> : <Login setUser={setUser}/>}/>
        </Route>
        <Route path="/makenote" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <MakeNote setUser={setUser} user={user}/> : <Login setUser={setUser}/>}/>
        </Route>
        <Route path="/notes" element={<Layout user={user}/>}>
          <Route index element={user !== null ? <NotesPage setUser={setUser} user={user}/> : <Login setUser={setUser}/>}/>
        </Route>
        <Route path="/personal-account" element={<AccountLayout user={user}/>}>
          <Route index element={<PersonalAccount/>}/>
          <Route path="accept-password" element={<AcceptPassword user={user}/>}/>
          <Route path="change-password" element={<ChangePassword/>}/>
          <Route path="security" element={<SecurityPage/>}/>
          <Route path="personal-data" element={<PersonalDataPage/>}/>
          <Route path="other" element={<OtherSettingsPage/>}/>
          <Route path="statistics" element={<StatisticsPage/>}/>
        </Route>
      </Routes>
    </div>
  )
}