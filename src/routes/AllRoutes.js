import {Routes, Route} from "react-router-dom";
import{ UserList,Home,Login,Search,Signup,Admin,WeatherDashboard,About,Contact} from "../pages";
import{Footer,Header,Sidebar} from "../components";

export const AllRoutes = () => {
  return (
    <>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="weatherdashboard" element={<WeatherDashboard/>}/>
            <Route path="signup" element={<Signup/>}/>
            <Route path="login" element={<Login/>}/>
            <Route path="Admin" element={<Admin/>}/>
            <Route path="userlist" element={<UserList/>}/>
            <Route path="search" element={<Search/>}/>
            <Route path="header" element={<Header/>}/>
            <Route path="footer" element={<Footer/>}/>
            <Route path="sidebar" element={<Sidebar/>}/>
            <Route path="About" element={<About/>}/>
            <Route path="Contact" element={<Contact/>}/>
        </Routes>
    </>
  )
}
