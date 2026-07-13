import { useContext } from "react"
import { ContextComp } from './useContext'

// export const GrandSonComp = () => {
//     const { theme } = useContext(ContextComp)
//     return (
//         <div>grandSonComp theme={theme}</div>
//     )
// }

export const GrandSonComp = () => {
    return (
        <ContextComp.Consumer>
            {({ theme }) => <div>grandSonComp theme={theme}</div>}
        </ContextComp.Consumer>
    )
}