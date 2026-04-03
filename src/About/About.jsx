import { useNavigate } from "react-router-dom"

export default function About(){
    const navigate=useNavigate();
    return(
       <>
       <button style={{padding:0, display:"flex", margin:"0"}} onClick={()=>{navigate("/")}}>Back to home</button>
        <div>
             <h1>About App</h1>
        <p>App is related to Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias sequi ab voluptates, eius esse commodi obcaecati voluptas quidem deleniti pariatur facilis adipisci consequatur labore, quas veniam. Tempore cumque est voluptates?</p>
        </div>
        
       </>
    )
}