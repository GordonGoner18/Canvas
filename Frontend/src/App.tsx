import { Navigate, Route, Routes } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/layout";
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
        <Route path="/" element={<Layout/>}>
          <Route index element={user !== null ? <Home setUser={setUser} user={user}/> : <Guest/>}/>
        </Route>
        <Route path="/login" element={<Layout/>}>
          <Route index element={user !== null ? <Navigate to={'/'}/> : < Login setUser={setUser}/>}/>
        </Route>
        <Route path="/reg" element={<Layout/>}>
          <Route index element={<Reg setPreuser={setPreuser} purpose={{purpose: 'reg'}}/>}/>
        </Route>
        <Route path="/regemailcode" element={<Layout />}>
          <Route index element={preuser !== null ? <Checkcode setSuccesmassage={setSuccesmassage} preuser={preuser} setPreuser={setPreuser} purpose={{purpose: 'reg'}}/> : <Navigate to={'/reg'} replace/>}/>
        </Route>
        <Route path="*" element={<Notfound/>}/> 
        <Route path="/success-massage" element={<Layout/>}>
          <Route element={succesmassage !== null ?<SuccesMassage purpose={succesmassage}/> : <Navigate to={'/'}/>}/>
        </Route>
        <Route path="/plans" element={<Layout/>}>
          <Route index element={user !== null ? <Plans plans={user.plans}/> : <Login setUser={setUser}/>}/>
        </Route>
        <Route path="/makeplan" element={<Layout/>}>
          <Route index element={user !== null ? <MakePlane setUser={setUser} user={user}/> : <Login setUser={setUser}/>}/>
        </Route>
      </Routes>
    </div>
  )
}