import { useCallback, useMemo, useState } from "react"

export const MemoComp = () => {
    // 定义一个基础状态
    const [count, setCount] = useState(0)
    const [info, setInfo] = useState({ name: 'xiaohei', age: 18 })
    // 定义一个缓存当前数值 double，作为派生状态，用useMemo包裹后，仅count发生变化时，重新计算
    const double = useMemo(() => {
        return count * 2
    }, [count])
    // 仅count发生变化时，重新创建该方法
    const handleClick = useCallback(() => {
        console.log('点击')
    }, [count])
    return (
        <div>
            <div>{double}</div>
            <div onClick={handleClick}>点击</div>
        </div>
    )
}