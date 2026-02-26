function Home() {
  return (
   <div className="grid grid-cols-3 gap-8">

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
    <h2 className="text-gray-400 text-sm uppercase">Tasks</h2>
    <p className="text-4xl font-bold mt-2">12</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
    <h2 className="text-gray-400 text-sm uppercase">Notes</h2>
    <p className="text-4xl font-bold mt-2">5</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
    <h2 className="text-gray-400 text-sm uppercase">Completed</h2>
    <p className="text-4xl font-bold mt-2">8</p>
  </div>

</div>
  )
}

export default Home