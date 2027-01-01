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
import PersonalAccount from "./pages/personal-accout-page/main/personal-accout-page";
import AccountLayout from "./layout/account-layout/layout";
import { SecurityPage } from "./pages/personal-accout-page/security/security";
import { PersonalDataPage } from "./pages/personal-accout-page/data/data";
import { OtherSettingsPage } from "./pages/personal-accout-page/other/other";
import { StatisticsPage } from "./pages/personal-accout-page/statistics/statistics";
import ChangeEmail from "./pages/change-email-page/chage-email";
import ChangePassword from "./pages/chage-password-page/chage-password-page";
import { requestToStepAuthCheckCode } from "./api/sendMail/2fa/checkcode/check-tostepauth-code";
import { requestSwitchToStepAuthCheckCode } from "./api/sendMail/2fa/checkcode/check-code-switchtostepauth";
import { requestCurrentUser } from "./api/auth/current-user";
import { requestCheckRegCode } from "./api/checkCode/check-reg-code";
import { ConfirmPassword } from "./components/confirm-password/confirm-password";
import { requestCheckPassword } from "./api/auth/check-password";
import { requestEditePasswordCheckCode } from "./api/sendMail/2fa/checkcode/edite-password-checkcode";
import { requestEditeEmailCheckCode } from "./api/sendMail/2fa/checkcode/check-code-edite-email";
import { requestCheckEmail } from "./api/checkCode/check-email";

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

  const homeNav = <Navigate to="/" replace />
  const loginNav = <Navigate to="/login" replace />
  const security = '/personal-account/security'

  return (
    <div>
      <Routes>
        <Route element={<Layout user={user} />}>
          <Route path="*" element={<Notfound />} />

          <Route path="/" element={user ? <Home setUser={setUser} user={user} /> : <Guest />} />
          <Route path="/plans" element={user ? <Plans user={user} setUser={setUser} /> : loginNav} />
          <Route path="/makeplan" element={user ? <MakePlane user={user} setUser={setUser} /> : loginNav} />
          <Route path="/makenote" element={user ? <MakeNote user={user} setUser={setUser} /> : loginNav} />
          <Route path="/notes" element={user ? <NotesPage user={user} setUser={setUser} /> : loginNav} />
          <Route path="/login" element={user ? homeNav : <Login setUser={setUser} email={email} setEmail={setEmail} />} />
          <Route path="/reg" element={user ? homeNav : <Reg email={email} setEmail={setEmail} onCodeSent={setRegistration} />} />
          <Route path="change-password" element={user ? <ChangePassword /> : loginNav} />
          <Route path="changeemail" element={user ? <ChangeEmail /> : loginNav} />

          <Route path="checkcode">

            <Route path="reg" element={user ? homeNav : registration ?
              <Checkcode<void>
                to="/login"
                backTo="/reg"
                checkFunction={code => requestCheckRegCode(code, registration)}
              /> : <Navigate to="/" replace />
            }/>

            <Route path="tostepauth" element={user ? homeNav : email ?
              <Checkcode<User>
                to="/"
                backTo="/login"
                callback={setUser}
                checkFunction={code => requestToStepAuthCheckCode(code, email)}
              /> : loginNav
            }/>

            <Route path="switchtostepauth" element={user ?
              <Checkcode<User>
                to={security}
                backTo={security}
                callback={setUser}
                checkFunction={requestSwitchToStepAuthCheckCode}
              /> : loginNav
            }/>

            <Route path="editepassword" element={user ?
              <Checkcode
                to="/change-password"
                backTo={"/confirmpassword/editepassword"}
                checkFunction={requestEditePasswordCheckCode}
              /> : loginNav
            }/>

            <Route path="editeemail" element={user ?
              <Checkcode<void> key="current-email"
                to="/changeemail"
                backTo="/personal-account/personal-data"
                checkFunction={requestEditeEmailCheckCode}
              /> : loginNav
            }/>

            <Route path="checkemail" element={user ?
              <Checkcode<User> key="new-email"
                to="/personal-account/personal-data"
                backTo="/change-email"
                callback={setUser}
                checkFunction={requestCheckEmail}
              /> : loginNav
            }/>

          </Route>

          <Route path="/confirmpassword">

            <Route path='editepassword' element={user ? (
              <ConfirmPassword
                requestCheckPassword={requestCheckPassword}
                to="/change-password"
                backTo={security}
                twoStepAuthRoute="/checkcode/editepassword"
              />
            ) : loginNav} />

          </Route>


        </Route>

        <Route path="/personal-account" element={user ? <AccountLayout user={user} /> : loginNav}>

          <Route index element={<PersonalAccount />} />
          <Route path="security" element={<SecurityPage />} />
          <Route path="personal-data" element={<PersonalDataPage />} />
          <Route path="other" element={<OtherSettingsPage />} />
          <Route path="statistics" element={<StatisticsPage />} />

        </Route>
      </Routes>
    </div>
  )
}
