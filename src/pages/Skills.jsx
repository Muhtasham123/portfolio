import React from 'react'
import Navbar from '../components/Navbar'
import Map from '../components/Map'
import Graph from '../components/Graph'
import SkillCard from '../components/SkillCard'
import { percent } from 'motion'
import { FaReact } from "react-icons/fa6";
import { FaNodeJs } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { FaPhp } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";
import { SiLangchain, SiLanggraph, SiMongodb } from "react-icons/si";
import { TbSchema } from "react-icons/tb";
import { GrMysql } from "react-icons/gr";

const Skills = () => {
    const path = window.location.pathname
    const skills = [
        {
            mainSkill : {
                name:"Web Development",
                percent:89
            },
            subSkills:[
                {
                    name:"React.js",
                    logo: <FaReact className = "text-cyan-300 text-2xl"/>

                },
                {
                    name:"Node.js",
                    logo: <FaNodeJs className="text-cyan-300 text-2xl" />
                },
                {
                    name: "Tailwindcss",
                    logo: <SiTailwindcss className="text-cyan-300 text-2xl" />

                },
                {
                    name: "Express.js",
                    logo: <FaNodeJs className="text-cyan-300 text-2xl" />
                },
                {
                    name:"PHP",
                    logo: <FaPhp className="text-cyan-300 text-2xl" />

                }
            ]
        },

        {
            mainSkill: {
                name: "Artificial Intelligence",
                percent:70
            },
            subSkills: [
                {
                    name: "Agentic AI",
                    logo: <FaRobot className="text-cyan-300 text-2xl" />

                },
                {
                    name: "Generative AI",
                    logo: <FaRobot className="text-cyan-300 text-2xl" />
                },
                {
                    name: "Langchain",
                    logo: <SiLangchain className="text-cyan-300 text-2xl" />
                },
                {
                    name: "Langgraph",
                    logo: <SiLanggraph className="text-cyan-300 text-2xl" />
                }
            ]
        },

        {
            mainSkill: {
                name: "Databases",
                percent:80
            },
            subSkills: [
                {
                    name: "Schema design",
                    logo: <TbSchema className="text-cyan-300 text-2xl" />

                },
                {
                    name: "MYSQL",
                    logo: <GrMysql className="text-cyan-300 text-2xl" />

                },
                {
                    name: "MongoDB",
                    logo: <SiMongodb className="text-cyan-300 text-2xl" />
                }
            ]
        },

        {
            mainSkill: {
                name: "Software Design",
                percent: 50
            },
            subSkills: [
                {
                    name: "Factory Pattern",
                },
                {
                    name: "Abstract Factory Pattern"
                },
                {
                    name: "Decorator Pattern",
                },
                {
                    name: "Observer Pattern",
                },
                {
                    name: "SOLID principles",
                }
            
            ]
        },

        {
            mainSkill: {
                name: "Fundamentals",
                percent: 90
            },
            subSkills: [
                {
                    name: "Object Oriented Programming",
                },
                {
                    name: "Data Structures and Algorithms"
                }
            ]
        }
    ]

    return (
        <div className='min-h-[100vh] min-w-[100vw] flex justify-end bg-[#0a0e1a] [background-image:radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] p-8 relative overflow-x-hidden'>

            <Navbar
                currentRoute={path} />
                
            <Map
                activeSection={path} />
            
            <div className= "flex flex-wrap gap-8 w-[50vw] mt-20">
                {
                    skills.map((skill, index)=>{
                        return <SkillCard
                        index={index}
                        skill={skill}/>
                    })
                }
            </div>
        </div>
    )
}

export default Skills