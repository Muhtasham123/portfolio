import React from 'react'
import {Link} from 'react-router-dom'

const Sidebar = () => {
  return (
    <>
          <div className='orbitron absolute bottom-0 left-0 w-55 h-40 border-r border-t border-cyan-300 rounded-tr-2xl flex flex-col bg-[#0a0e1a]'>

              <div className="flex gap-4 items-center p-4 drop-shadow-[0_0_15px_cyan]">
            <h1 className = "text-cyan-300">Focus : </h1>
            <h1 className="text-white">High</h1>
        </div>

              <div className="flex gap-4 items-center p-4 drop-shadow-[0_0_15px_cyan]">
            <h1 className="text-cyan-300">System : </h1>
            <h1 className="text-white">Online</h1>
        </div>

              <div className="flex gap-4 items-center p-4 drop-shadow-[0_0_15px_cyan]">
            <h1 className="text-cyan-300">Security : </h1>
            <h1 className="text-white">Maximum</h1>
        </div>
    
      </div>
    </>
  )
}

export default Sidebar