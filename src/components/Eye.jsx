import React from 'react'
import {motion} from 'motion/react'

const Eye = ({extras}) => {
  return (
    <motion.div
      className={`w-50 bg-cyan-300 ${extras} origin-bottom drop-shadow-[0_0_15px_cyan]`}
    animate={{height:[40, 5, 40]}}
    transition={{
      duration:3,
      repeat:Infinity,
      repeatDelay:3,
      ease:"easeInOut"
    }}
    ></motion.div>
  )
}

export default Eye