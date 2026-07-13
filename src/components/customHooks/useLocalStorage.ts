import { useState, useEffect } from 'react';

export const useLocalStorage = <T>(key: string, values: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
    // 1. 初始化：只在第一次渲染时运行一次，读取本地存储或默认值
    const [state, setState] = useState<T>(() => {
        const storedValue = localStorage.getItem(key);
        // 如果有存储值就解析，没有就用默认值
        return storedValue !== null ? JSON.parse(storedValue) : values
    })
    // 2. 副作用：每当 state 发生变化，就把它同步写入本地存储
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(state))
    }, [key, state])
    return [state, setState]
}

