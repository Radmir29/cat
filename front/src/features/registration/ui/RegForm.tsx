import { useContext, useState } from "react"
import type { UserTypeWithoutId } from "../../../entities/Users/types/UserType"
import UserContext from "../../../app/context/UserContext"
import { useNavigate } from "react-router"
import { validateRegForm, type ValidationErrorsType } from "../lib/validation"


function RegForm() {

    const [form, setForm] = useState<UserTypeWithoutId>({
        username: "",
        email: "",
        password: ""
    })

    const [errors, setErrors] = useState<ValidationErrorsType>({})

    const { reg } = useContext(UserContext)

    const navigate = useNavigate()

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm({
            ...form,
            [name]: value
        })
    }

    const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const validation = validateRegForm(form)
        if (validation.isValid) {
            if (await reg(form)) {
                navigate('/')
            }
        }
        setErrors(validation.errors)


    }

    return (
        <form onSubmit={onSubmitHandler}>
            <label>
                Username
                <input type="text" name="username" value={form.username} onChange={onChangeHandler}></input>
            </label>
            {
                errors.username && (<span style={{ color: "red" }}>
                    {
                        errors.username
                    }
                </span>)
            }
            <label>
                Email
                <input type="text" name="email" value={form.email} onChange={onChangeHandler}></input>
            </label>
            {
                errors.email && (<span style={{ color: "red" }}>
                    {
                        errors.email
                    }
                </span>)
            }
            <label>
                Password
                <input type="password" name="password" value={form.password} onChange={onChangeHandler}></input>

                {
                    errors.password && (<span style={{ color: "red" }}>
                        {
                            errors.password
                        }
                    </span>)
                }
            </label>
            <button type="submit">Registration! </button>
        </form>
    )
}

export default RegForm

