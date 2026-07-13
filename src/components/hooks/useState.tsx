import { useState } from "react"

export const StateComp = () => {
    // const [count, setCount] = useState<number>(0)
    const [count, setCount] = useState<number>(() => 0)
    return (
        <div>
            <div>count:{count}</div>
            <button onClick={() => setCount((pre) => pre + 1)}>+1</button>
            <button onClick={() => setCount((pre) => pre - 1)}>-1</button>
        </div>
    )
}