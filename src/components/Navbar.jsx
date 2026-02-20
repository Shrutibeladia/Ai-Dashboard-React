import "./Navbar.css"

function Navbar({username}){
    
    return (
        <div className="Navbar">
            <h3>Dashboard</h3>
            <p>Welcome, {username}</p>
            </div>
    )
}

export default Navbar