import {BrowserRouter , Routes , Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import Home from "./pages/Home"
import Tasks from "./pages/Tasks"
import Notes from "./pages/Notes"
import Analytics from "./pages/Analytics"
import "./components/Layout.css"


//BrowserRouter - controls navigation and URL management
//Routes - container of pages
//Route - defines each page

function App() {
  return (
    //“Enable page navigation in this app.”
    <BrowserRouter>  
    <div className="app-layout">
      <Sidebar/>
      <div className="main-content">
        <Navbar username="Shruti"/>

        {/* This block holds all page routes. */}
        <Routes>
          {/* URL "/" → show Home page */}
          <Route path="/" element = {<Home/>}/>
          <Route path="/tasks" element = {<Tasks/>}/>
          <Route path ="/notes" element = {<Notes/>}/>
          <Route path = "/analytics" element = {<Analytics/>}/>
        </Routes>
      </div>

    </div>
    </BrowserRouter> 
   )
}

export default App
