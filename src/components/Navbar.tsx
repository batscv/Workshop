function Navbar() {

  return (
    
    <nav className="p-4 shadow flex justify-between items-center bg-[#0D1B2A]">
      {}
      <h1 className="font-bold text-xl text-gray-800">WorkBridges</h1>
      
      <div className="flex items-center gap-4">
        <button 
          type ="button"
          className="bg-[#3DD6C8]
            text-gray px-4 py-2
            rounded-md hover:opacity-55
            transition-opacity 
            mr-0">
          Login
        </button>

        <button  
        type ="button"
          className="bg-[#3DD6C3]
            text-gray px-4 py-2
            rounded-md hover:opacity-55
            transition-opacity 
            mr-0">
          Registar
        </button>

      </div>
      
    </nav>
  )
}

export default Navbar

