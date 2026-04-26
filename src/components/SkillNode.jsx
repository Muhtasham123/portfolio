import React from 'react'

const SkillNode = ({name, components, percentage}) => {
  return (
    <div className='border border-cyan-300  flex flex-col gap-4 orbitron p-2 -skew-x-12'>
        <div>
            <h3 className = "text-white text-lg font-bold">{name}</h3>
        </div>
    </div>
  )
}

export default SkillNode