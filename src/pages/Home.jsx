import React from 'react'
import {useState} from 'react'
import TypeWritter from '../components/TypeWritter'
import Sidebar from '../components/Sidebar'
import Tube from '../components/Tube'
import ArcReactor from '../components/ArcReactor'
import DoorSide from '../components/DoorSide'
import BottomHeadline from '../components/BottomHeadline'
import Eye from '../components/Eye'
import { useContext } from 'react'
import { context } from '../contexts/context'

const Home = () => {
    const {openDoor} = useContext(context)
  return (
      <div className={`h-[100vh] w-full bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] transition-all ease-in-out duration-1000 relative p-10`}>

        <div className="absolute border border-cyan-900 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-[1px] z-0"></div>

        <div className= "grid grid-cols-2 w-full h-full border border-cyan-900 p-10 gap-20 z-0 relative">
            <div className='absolute bg-black w-[50vw] text-cyan-300 flex items-center justify-center left-1/2 -translate-x-1/2 z-100 -top-[5%] p-4'>
                <TypeWritter
                textArray={["Welcome, Visitor!", "Tap on reactor to explore lab"]}
                classes="press-font"
                wrapperClasses="flex items-center"
                cursorRequired={true}/>
            </div>

            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-300"></div>

            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-300"></div>

            <div className="absolute left-0 bottom-0 w-8 h-8 border-b-2 border-l-2 border-cyan-300"></div>

            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-300"></div>

            <DoorSide/>
            <DoorSide />

            <Eye
            extras="skew-x-12 skew-y-12 absolute top-1/2 left-1/2 -translate-x-100 -translate-y-20"/>

            <Eye
            extras="-skew-x-12 -skew-y-12 absolute top-1/2 right-1/2 translate-x-100 -translate-y-20" />

            <Sidebar/>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
            <ArcReactor />
        </div>

        <BottomHeadline />
        
    </div>
  )
}

export default Home