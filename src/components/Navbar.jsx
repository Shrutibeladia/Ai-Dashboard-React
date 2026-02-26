import "./Navbar.css"

function Navbar({username}){
    
    return (
          <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-700">Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Welcome, {username}</span>

        <div className="w-10 h-10 bg-green-400 rounded-full flex items-center justify-center text-white font-bold">
          {username.charAt(0)}
        </div>
      </div>
    </div>
    )
}

export default Navbar