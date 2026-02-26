import "./Sidebar.css"
import { useState } from "react"
import { NavLink } from "react-router-dom"
function Sidebar() {
    //const [active, setActive] = useState("Home");
    
   return (
    <div className="Sidebar">
        <div className="logo">AI App</div>

        <ul className="menu">
            <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>       
        <li>
          <NavLink to="/tasks" className={({ isActive }) => isActive ? "active" : ""}>
            Tasks
          </NavLink>
        </li>
            <li>
          <NavLink to="/notes" className={({ isActive }) => isActive ? "active" : ""}>
            Notes
          </NavLink>
        </li>
            <li>
           <NavLink to="/analytics" className={({ isActive }) => isActive ? "active" : ""}>
            Analytics
          </NavLink>
        </li>

        </ul>
    </div>
   )
}

export default Sidebar