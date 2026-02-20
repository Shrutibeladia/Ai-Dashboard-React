import "./Sidebar.css"
import { useState } from "react"

function Sidebar() {
    const [active, setActive] = useState("Home");

    
   return (
    <div className="Sidebar">
        <div className="logo">AI App</div>

        <ul className="menu">
            <li className = {active === "Home" ? "active" : ""} 
            onClick={()=> setActive("Home")}>Home</li>
            <li className= {active === "Tasks" ? "active" : ""}
            onClick={()=> setActive("Tasks")}>Tasks</li>
            <li className= {active === "Notes" ? "active" : ""}
            onClick={()=> setActive("Notes")}>Notes</li>
            <li className = {active === "Analytics" ? "active" : ""}
            onClick={()=> setActive("Analytics")}>Analytics</li>
        </ul>

    </div>
   )
}

export default Sidebar