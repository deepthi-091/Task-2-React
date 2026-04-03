import { useNavigate } from "react-router-dom"

export default function PageNotFound(){
    const navigate=useNavigate()
    return(
        <>
            <h1>Sorry page is not found</h1>
            <p style={{color:"blue", cursor:"pointer"}} onClick={()=>{navigate("/")}}>Click here to go to home</p>
        </>
    )
}