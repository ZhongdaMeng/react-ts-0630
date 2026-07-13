import { useState } from "react"
import { SonComp } from "./son"
import { ContextComp } from "./useContext"

export const FatherComp = () => {
    const [theme, setTheme] = useState('light')
    const toggleTheme = () => {
        setTheme((t) => t === 'light' ? 'dark' : 'light')
    }
    return (
        <div>
            <ContextComp.Provider value={{ theme, toggleTheme }}>
                <SonComp />
                <button onClick={toggleTheme}>change Theme</button>
            </ContextComp.Provider>
        </div>
    )
}