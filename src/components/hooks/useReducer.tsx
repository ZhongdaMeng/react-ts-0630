// import { useState } from "react"
// export const ReducerComp = () => {
//     const [info, setInfo] = useState({
//         name: "xiaobai",
//         age: 18
//     })
//     return (
//         <div>
//             <div>{info.name}</div>
//             <div>{info.age}</div>
//             <input type="text" name="name" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
//             <input type="text" name="age" value={info.age} onChange={(e) => setInfo({ ...info, age: Number(e.target.value) })} />
//         </div>
//     )
// }

import { useReducer } from "react"

const initialState = {
    name: "xiaobai",
    age: 18
}

const reducer = (
    state: typeof initialState,
    action: { type: string, payload: string | number }
) => {
    switch (action.type) {
        case 'changeName':
            return {
                ...state, name: action.payload
            };
        case 'changeAge':
            return {
                ...state, age: Number(action.payload)
            };
        default:
            return state;
    }
}

export const ReducerComp = () => {
    const [info, dispatch] = useReducer(reducer, initialState)
    return (
        <div>
            <div>{info.name}</div>
            <div>{info.age}</div>
            <input type="text" name="name" value={info.name} onChange={(e) => dispatch({ type: 'changeName', payload: e.target.value })} />
            <input type="text" name="age" value={info.age} onChange={(e) => dispatch({ type: 'changeAge', payload: e.target.value })} />
        </div>
    )
}