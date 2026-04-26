import React from 'react'

const Tube = () => {
  return (
    <div className = "flex mb-10">
        <div className="bg-gray-700 w-5 h-5"></div>
        <div className= "w-80 h-5 bg-gradient-to-r from-cyan-500 to-cyan-300 drop-shadow-[0_0_15px_cyan] animate-pulse"></div>
        <div className="bg-gray-700 w-5 h-5"></div>
    </div>
  )
}

export default Tube