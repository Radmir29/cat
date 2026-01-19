import { useContext, useState } from "react"
import UserContext from "../../../app/context/UserContext"
import { useNavigate } from "react-router"

type ValidationErrorsType = {
  email?: string;
  password?: string;
}

function AuthForm() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const [errors, setErrors] = useState<ValidationErrorsType>({})

    const { auth } = useContext(UserContext)

    const navigate = useNavigate()

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm({
            ...form,
            [name]: value
        })
    }

    const validateForm = (): boolean => {
        const newErrors: ValidationErrorsType = {}

        if (!form.email.trim()) {
            newErrors.email = "Твое поле Email пустое, заполни его чем-нибудь"
        }

        if (!form.password.trim()) {
            newErrors.password = "Твое поле Password пустое, заполни его чем-нибудь"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (validateForm()) {
            if (await auth(form)) {
                navigate('/')
            }
        }
    }

    return (
        <form onSubmit={onSubmitHandler}>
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
            <button type="submit">Login! </button>
        </form>
    )
}

export default AuthForm

