import React from 'react'
import SkillNode from './SkillNode'

const Graph = ({skillStructure}) => {
    const {mainSkill, subSkills, percentage} = skillStructure
  return (
      <div className="flex items-center">
          <SkillNode 
          name = {mainSkill.name}/>
          <div className='w-40 h-[1px] bg-cyan-300'></div>
          <div className={`w-[1px] bg-cyan-300`}
          style={{ height: `${subSkills.length * 80}px` }}></div>

          <div className={`flex flex-col justify-between`}
          style={{ height: `${subSkills.length * 80}px` }}>
            {
                subSkills.map((skill, index)=>{
                    return(
                    <div key = {index} className="flex items-center">
                        <div className="w-10 h-[1px] bg-cyan-300"></div>
                        <SkillNode 
                        name = {skill.name}/>
                    </div>
                    )
                })
            }
            
           </div>
      </div>
  )
}

export default Graph