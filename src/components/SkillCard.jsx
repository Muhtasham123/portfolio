import React from 'react'
import PercentCircle from './PercentCircle'
import { FaReact } from "react-icons/fa6";
import PercentBar from './PercentBar';

const SkillCard = ({index, skill:{mainSkill, subSkills}}) => {
  return (
      <div key={index} className= 'border border-cyan-300 p-8 flex flex-col gap-8 orbitron flex-grow'>

        <div className = "font-bold text-2xl text-white flex items-center gap-4">
              <PercentCircle percentage={mainSkill.percent}/>
              <h1 className= "drop-shadow-[0_0_50px_cyan]">{mainSkill.name}</h1>
        </div>

        <ul>
            {
                subSkills.map((skill, index)=>{
                    return <li key={index}
                    className = "flex items-center gap-2 mt-2">
                        {skill.logo}
                        <p className="text-gray-300 mr-5">{skill.name}</p>
                        <PercentBar percentage={skill.percent}/>
                    </li>
                })
            }
        </ul>

    </div>
  )
}

export default SkillCard