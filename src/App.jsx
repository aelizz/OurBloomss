import { supabase } from './supabaseClient'
import { Route, Routes } from "react-router"
import Home from "./pages/home/Home"
import Gallery from "./pages/gallery/Gallery"
import About from "./pages/about/About"
import SignUp from "./pages/signup/SignUp"
import Login from "./pages/login/Login"
import ForgotPass from "./pages/forgotpassword/ForgotPass"
import ResetPass from "./pages/reset/ResetPass"

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/gallery" element={<Gallery/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/forgotpass" element={<ForgotPass/>}/>
      <Route path="/reset" element={<ResetPass/>}/>
    </Routes>
    </>
  )
}

export default App