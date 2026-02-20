import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import "./components/layout.css"

function App() {
  return (
    <div className="app-layout">
      <Sidebar/>
      <div className="main-content">
        <Navbar username="Shruti"/>
        <h1 style={{ padding: "20px" }}>Dashboard Content</h1>
      </div>

    </div>
  )
}

export default App
