import "./Sidebar.css"
import { useState } from "react"
import { NavLink } from "react-router-dom"
function Sidebar() {
    //const [active, setActive] = useState("Home");
    
   return (
    <div className="w-64 h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">AI Dashboard</h2>

      <ul className="space-y-5">

        <NavLink to="/" className={({isActive}) =>
          isActive ? "block text-green-400 font-semibold"
                   : "block hover:text-green-400"
        }>
          Home
        </NavLink>

        <NavLink to="/tasks" className={({isActive}) =>
          isActive ? "block text-green-400 font-semibold"
                   : "block hover:text-green-400"
        }>
          Tasks
        </NavLink>

        <NavLink to="/notes" className={({isActive}) =>
          isActive ? "block text-green-400 font-semibold"
                   : "block hover:text-green-400"
        }>
          Notes
        </NavLink>

        <NavLink to="/analytics" className={({isActive}) =>
          isActive ? "block text-green-400 font-semibold"
                   : "block hover:text-green-400"
        }>
          Analytics
        </NavLink>

      </ul>
    </div>
   )
}

export default Sidebar