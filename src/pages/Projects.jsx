import React from 'react'
import Navbar from '../components/Navbar'
import Map from '../components/Map'

const Projects = () => {
    const path = window.location.pathname
    return (
        <div className='min-h-[100vh] min-w-[100vw] flex items-center justify-center bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] p-8 relative'>

            <Navbar
                currentRoute={path} />

            <Map
                activeSection={path} />
        </div>
    )
}

export default Projects