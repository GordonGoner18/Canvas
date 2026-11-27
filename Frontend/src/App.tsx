import { Route, Routes } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/layout";
import Reg from "./components/reg/reg";
import Login from "./components/login/login";

export default function App(){
  return(
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Guest/>}/>
        </Route>
        <Route path="/login" element={<Layout/>}>
          <Route index element={<Login/>}/>
        </Route>
        <Route path="/reg" element={<Layout/>}>
          <Route index element={<Reg/>}/>
        </Route>
      </Routes>
    </div>
  )
}