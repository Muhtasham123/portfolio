import React from 'react'

const Map = ({activeSection}) => {
  return (
    <div className='fixed left-0 bottom-0 '>
        <div className='border border-cyan-300 w-70 h-70 relative rounded-full grid grid-cols-2 grid-rows-2 overflow-clip drop-shadow-[0_0_15px_cyan] animate-pulse gap-0'>

        <div className={`w-full h-full border border-cyan-300 orbitron flex items-center justify-center ${activeSection == '/skills' ? "bg-cyan-300 text-black" :"text-white"}`}>
            <p className = "-rotate-45">Skills</p>
        </div>

        <div className={`w-full h-full border border-cyan-300 orbitron flex items-center justify-center ${activeSection == '/projects' ? "bg-cyan-300 text-black" : "text-white"}`}>
            <p className="rotate-45">Projects</p>
        </div>

        <div className={`w-full h-full border border-cyan-300 orbitron flex items-center justify-center ${activeSection == '/about' ? "bg-cyan-300 text-black" : "text-white"}`}>
            <p className="rotate-45">About</p>
        </div>

        <div className={`w-full h-full border border-cyan-300 orbitron flex items-center justify-center ${activeSection == '/contact' ? "bg-cyan-300 text-black" : "text-white"}`}>
            <p className="-rotate-45">Contact</p>
        </div>

        <div className={`absolute rounded-full border border-cyan-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-30 h-30 orbitron flex items-center justify-center ${activeSection == '/main' ? "bg-cyan-300 text-black" : "bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] text-white"}`}>
            <p>Entrance</p>
        </div>
    </div>
    </div>
  )
}

export default Map