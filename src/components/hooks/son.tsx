import { memo } from 'react'
import { GrandSonComp } from "./grandSon"
export const SonComp = memo(() => {
    return (
        <GrandSonComp />
    )
}, () => true)