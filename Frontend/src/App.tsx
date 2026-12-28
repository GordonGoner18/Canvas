import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/header-layout/layout";
import Reg from "./pages/reg-page/reg";
import Login from "./pages/login-page/login";
import Checkcode from "./components/checkcode/checkcode";
import { useEffect, useState } from "react";
import Home from "./pages/home-page/home-page";
import type { User, preUser } from "./interface/interfaces";
import Notfound from "./pages/notfound-page/notfound-page";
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
import { requestToStepAuthCheckCode } from "./api/checkCode/check-tostepauth-code";
import { requestSwitchToStepAuthCheckCode } from "./api/checkCode/check-code-switchtostepauth";
import { requestCurrentUser } from "./api/auth/current-user";
import { requestCheckRegCode } from "./api/checkCode/check-reg-code";

export default function App(){
  const [email, setEmail] = useState<string>('')
  const [user, setUser] = useState<User | null>(null)

  const [registration, setRegistration] = useState<preUser | null>(null)
  const [loading, setLoading] = useState(true)
  const { pathname } = useLocation()

  useEffect(() => {
    let active = true
    requestCurrentUser().then(result => {
      if (!active) return
      if (result.status) setUser(result.user)
      setLoading(false)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (pathname !== '/checkcode/reg') setRegistration(null)
  }, [pathname])

  if (loading) return <p role="status">Загрузка…</p>

  const home = <Navigate to="/" replace />
  const login = <Navigate to="/login" replace />
  const security = '/personal-account/security'

  return (
    <div>
      <Routes>
        <Route element={<Layout user={user} />}>
          <Route path="/" element={user ? <Home setUser={setUser} user={user} /> : <Guest />} />
          <Route path="/login" element={user ? home :
            <Login setUser={setUser} email={email} setEmail={setEmail} />
          } />
          <Route path="/reg" element={user ? home :
            <Reg email={email} setEmail={setEmail} onCodeSent={setRegistration} />
          } />
          <Route path="/checkcode/reg" element={user ? home : registration ?
            <Checkcode<void>
              to="/login"
              backTo="/reg"
              checkFunction={code => requestCheckRegCode(code, registration)}
            /> : <Navigate to="/reg" replace />
          } />
          <Route path="/checkcode/tostepauth" element={user ? home : email ?
            <Checkcode<User>
              to="/"
              backTo="/login"
              callback={setUser}
              checkFunction={code => requestToStepAuthCheckCode(code, email)}
            /> : login
          } />
          <Route path="/checkcode/swithtostepauth" element={user ?
            <Checkcode<User>
              to={security}
              backTo={security}
              callback={setUser}
              checkFunction={requestSwitchToStepAuthCheckCode}
            /> : login
          } />
          <Route path="/plans" element={user ? <Plans user={user} setUser={setUser} /> : login} />
          <Route path="/makeplan" element={user ? <MakePlane user={user} setUser={setUser} /> : login} />
          <Route path="/makenote" element={user ? <MakeNote user={user} setUser={setUser} /> : login} />
          <Route path="/notes" element={user ? <NotesPage user={user} setUser={setUser} /> : login} />
        </Route>
        <Route path="/personal-account" element={user ? <AccountLayout user={user} /> : login}>
          <Route index element={<PersonalAccount />} />
          <Route path="accept-password" element={<AcceptPassword user={user} />} />
          <Route path="change-password" element={<ChangePassword />} />
          <Route path="security" element={<SecurityPage />} />
          <Route path="personal-data" element={<PersonalDataPage />} />
          <Route path="other" element={<OtherSettingsPage />} />
          <Route path="statistics" element={<StatisticsPage />} />
        </Route>
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  )
}
