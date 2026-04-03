import { NavLink } from "react-router-dom";
import Styles from "./Navbar.module.css";
export default function Navbar(){
    return(
        <div className={Styles.navcontainer}>
            <div className={Styles.left}>
                <span>App</span>
            </div>
            <div className={Styles.right}>
                <NavLink to="/" className={({isActive})=> (isActive ? Styles.active : "")}>Home</NavLink>
                <NavLink to="/dashboard" className={({isActive})=> (isActive ? Styles.active : "")}>Dashboard</NavLink>
                <NavLink to="/about" className={({isActive})=> (isActive ? Styles.active : "")}>About</NavLink>
            </div>
        </div>
    )
}