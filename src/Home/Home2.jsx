import { useState } from "react"
import { Navigate, useNavigate } from "react-router-dom";

export default function Home2(){
    const [checke,setchecke] = useState(false);
    const navigate = useNavigate();
    const handleChange=()=>{
        setchecke(true);
        console.log(checke);
    }
    return(
        <div style={{display:"flex" ,  width:"400px", alignItems:"center"}} >
            <label><input type="checkbox" checked={checke} onChange={handleChange}/> Terms&conditions</label>
            <button onClick={()=>{
                ({checke} && navigate("/dashboard"))
            }}>Next</button>
        </div>
    )
}