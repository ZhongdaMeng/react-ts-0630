import { createContext } from "react"

export const ContextComp = createContext({
    theme: "light",
    toggleTheme: () => { }
})