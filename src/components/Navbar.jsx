import React from 'react'
import {Link} from "react-router-dom"

const Navbar = ({currentRoute}) => {

  return (
      <nav className='fixed top-0 left-1/2 -translate-x-1/2 orbitron border border-t-0 border-cyan-300 drop-shadow-[0_0_15px_cyan] bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] z-50'>

        <ul className='flex items-center gap-8'>
            <li className={`${currentRoute == '/main' ? "bg-cyan-300 text-black":"text-white"} p-4`}>
                <Link to="/main">Entrance</Link>
            </li>

            <li className={`${currentRoute == '/skills' ? "bg-cyan-300 text-black":"text-white"} p-4`}>
                <Link to="/skills">Skills</Link>
            </li>

            <li className={`${currentRoute == '/projects' ? "bg-cyan-300 text-black":"text-white"} p-4`}>
                <Link to="/projects">Projects</Link>
            </li>

            <li className={`${currentRoute == '/about' ? "bg-cyan-300 text-black":"text-white"} p-4`}>
                <Link to="/about">About</Link>
            </li>

            <li className={`${currentRoute == '/contact' ? "bg-cyan-300 text-black":"text-white"} p-4`}>
                <Link to="/contact">Contact</Link>
            </li>
            
        </ul>
    </nav>
  )
}

export default Navbar