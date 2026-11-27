import { Route, Routes } from "react-router-dom";
import Guest from "./pages/guest-page/guest-page";
import Layout from "./layout/layout";

export default function App(){
  return(
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Guest/>}/>
        </Route>
      </Routes>
    </div>
  )
}