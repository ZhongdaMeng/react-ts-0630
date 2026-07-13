import { useState } from "react"

interface formType {
    username: string
    password: string
}
export const FormComp = () => {
    const [formData, setFormData] = useState<formType>({
        username: "",
        password: ""
    })
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    用户名：
                    <input type="text" name="username" onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                </label>
                <label>
                    密码：
                    <input type="password" name="password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                </label>
                <button type="submit">提交</button>
            </form>
        </div>
    )
}