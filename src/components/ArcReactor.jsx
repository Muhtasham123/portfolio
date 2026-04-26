import React from 'react'
import {easeInOut, motion} from 'motion/react'
import { useContext } from 'react'
import {context} from "../contexts/context"
import {Link} from "react-router-dom"

const ArcReactor = () => {
    const {setOpenDoor} = useContext(context)
  return (
      <div className= "p-10 border-5 border-cyan-300 rounded-full relative drop-shadow-[0_0_40px_rgba(0,255,255,1)] animate-pulse z-50 bg-[#0a0e1a]">

    <div className="p-5 border border-cyan-300 rounded-full relative">
          {/* Rotating Wrapper */}
          <motion.div
              className="absolute inset-0 flex justify-center"
              animate={{
                  rotate: -360
              }}
              transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
              }}
          >
              {/* Needle */}
              <div className="w-[0.5px] h-42 bg-cyan-300 origin-bottom -translate-y-full" />
          </motion.div>

    <div
    className="p-5 border border-cyan-300 rounded-full relative"
    >

              {/* Rotating Wrapper */}
              <motion.div
                  className="absolute inset-0 flex justify-center"
                  animate={{
                      rotate: 360
                  }}
                  transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear"
                  }}
              >
                  {/* Needle */}
                  <div className="w-[0.5px] h-32 bg-cyan-300 origin-bottom -translate-y-full" />
              </motion.div>
        
        <Link to="/main">
        <motion.div 
        className= "rounded-full h-20 w-20 bg-cyan-300 drop-shadow-[0_0_15px_cyan] cursor-pointer"
        animate={{ scale: [0.7, 0.9, 0.7] }}
        transition={{
            repeat:Infinity,
            duration:2,
            ease:'easeInOut'
            }}
        
        onClick={()=>setOpenDoor(true)}>

        </motion.div>
        </Link>
    </div>
    </div>
    </div>
  )
}

export default ArcReactor