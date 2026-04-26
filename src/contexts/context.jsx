import {createContext, useState} from 'react'

export const context = createContext()

const ContextProvider = ({children})=>{
    const [openDoor, setOpenDoor] = useState(false)
    return(
        <context.Provider value={{
            openDoor,
            setOpenDoor
        }}>
            {children}
        </context.Provider>
    )
}

export default ContextProvider