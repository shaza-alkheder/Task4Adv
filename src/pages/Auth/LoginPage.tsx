import { Link, useNavigate } from "react-router-dom"
import type { InputInterface, LoginInterface } from "../../interfaces"
import { useEffect, useState } from "react"
import AuthCard from "../../components/UI/AuthCard/AuthCard"
import axios from "axios"
import AuthForm from "../../components/UI/AuthCard/AuthForm"

const LoginPage = () => {
    const [data, setData] = useState<LoginInterface>({
        email: "",
        password: ""
    })
    const [isSubmitted, setIsSubmitted] = useState(false)
    const inputs: Array<InputInterface> = [

        {
            type: "email",
            name: "email",
            placeholder: "Enter your email",
            label: "Email"

        },
        {
            type: "password",
            name: "password",
            placeholder: "Enter your password",
            label: "Password"
        }
    ]
    const navigate = useNavigate()

    useEffect(() => {
        if (isSubmitted) {
            axios.post(
                "https://dashboard-back-api.wasmer.app/api/login",
                data,
                {
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                }
            )
                .then(res => {
                    console.log("Login response:", res.data)

                    localStorage.setItem("token", `Bearer ${res.data.token}`)
                    localStorage.setItem("user", JSON.stringify(res.data.user))

                    navigate("/dashboard")
                })
                .catch(err => {
                    console.log("Login error:", err.response?.data || err.message)
                })
                .finally(() => setIsSubmitted(false))
        }
    }, [isSubmitted, data])
    return (
        <AuthCard
            title="SIGN IN"
            description="Enter your credentials to access your account"
            descriptionMargin="mb-5"

            footer={
                <p
                    className="text-center fw-semibold mt-4"
                    style={{
                        fontSize: "14px",
                        color: "#6C6C6C"
                    }}
                >
                    Don't have an account?
                    <Link to="/signUp" className="text-warning"> Create one</Link>
                </p>
            }
        >
            <AuthForm
                inputs={inputs}
                submitTitle="SIGN IN"
                setData={setData}
                setIsSubmitted={setIsSubmitted}
            />

        </AuthCard>
    )

}

export default LoginPage
