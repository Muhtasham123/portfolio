import React from 'react'
import {motion} from 'motion/react'
import TypeWritter from '../components/TypeWritter'
import Map from '../components/Map'
import Navbar from '../components/Navbar'

const MainSection = () => {
    const path = window.location.pathname
    console.log(path)
  return (
      <div className='min-h-[100vh] min-w-[100vw] flex items-center justify-center bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] p-8 relative'>

        <Navbar
        currentRoute = {path}/>
        <motion.div
        animate={{
            translateY:[0, 20, 0]
        }}
        transition={{
            duration:2,
            ease:"easeInOut",
            repeat:Infinity
        }}>
            <TypeWritter
                  classes="orbitron text-2xl md:text-4xl lg:text-8xl font-extrabold  text-center text-white drop-shadow-[0_0_15px_cyan]"
            textArray={[
                "HELLO VISITOR", 
                "I'M MUHTASHAM", 
                "THE OWNER OF THE LAB", 
                "NICE TO MEET YOU!", 
                "READY FOR YOUR NEXT QUEST?"
            ]}
            wrapperClasses=""
            cursorRequired={false}/>
        </motion.div>

        <Map
        activeSection={path}/>
    </div>
  )
}

export default MainSection