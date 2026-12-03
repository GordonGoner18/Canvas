import { Navigate, Route, Routes } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/layout";
import Reg from "./components/reg/reg";
import Login from "./components/login/login";
import Checkcode from "./components/checkcode/checkcode";
import { useState } from "react";
import Home from "./pages/home-page/home-page";
import type { User } from "./interface/interfaces";

export default function App(){

  interface preUser {
    email: string;
    name: string;
    password: string;
  }


  const [preuser, setPreuser] = useState<preUser | null>(null)
  const [user, setUser] = useState<User | null>(null)

  return(
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={user !== null ? <Home/> : <Guest/>}/>
        </Route>
        <Route path="/login" element={<Layout/>}>
          <Route index element={user !== null ? <Navigate to={'/'}/> : < Login setUser={setUser}/>}/>
        </Route>
        <Route path="/reg" element={<Layout/>}>
          <Route index element={<Reg setPreuser={setPreuser} purpose={{purpose: 'reg'}}/>}/>
        </Route>
        <Route path="/regemailcode" element={<Layout />}>
          <Route index element={preuser !== null ? <Checkcode preuser={preuser} setPreuser={setPreuser} purpose={{purpose: 'reg'}}/> : <Navigate to={'/reg'} replace/>}/>
        </Route>
      </Routes>
    </div>
  )
}