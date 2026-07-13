import { useState } from "react"

export const FormComp = () => {
    // action 函数内默认接收参数 formData
    const handleAction = (formData: FormData) => {
        console.log(formData)
        const username = formData.get('username')
        console.log(username)
    }
    return (
        <div>
            <form action={handleAction}>
                <label>
                    用户名：
                    <input type="text" name="username" />
                </label>
                <label>
                    密码：
                    <input type="password" name="password" />
                </label>
                <button type="submit">提交</button>
            </form>
        </div>
    )
}