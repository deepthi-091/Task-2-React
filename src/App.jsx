import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Home from "./Home/Home1";
import Dashboard from "./Dashboard/Dashboard";
import About from "./About/About";
import PageNotFound from "./PageNotFound/PageNotFound";
import Home2 from "./Home/Home2";
export default function App(){
  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/Home2" element={<Home2 />}></Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </>
  )
}