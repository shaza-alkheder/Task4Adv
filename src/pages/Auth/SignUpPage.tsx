import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import type { InputInterface, RegisterInterface } from "../../interfaces"
import Forms from "../../components/UI/Form/Forms"
import axios from "axios"
import AuthCard from "../../components/UI/AuthCard/AuthCard"
import AuthForm from "../../components/UI/AuthCard/AuthForm"

const SignUpPage = () => {
    const [data, setData] = useState<RegisterInterface>({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        password_confirmation: "",
        profile_image: null,
    })
    const [isSubmitted, setIsSubmitted] = useState(false)
    const navagite = useNavigate()

    const inputs: Array<InputInterface> = [

        {
            type: "text",
            name: "first_name",
            placeholder: "First Name",
            label: "Name",
            fieldsPerRow: 2

        },
        {
            type: "text",
            name: "last_name",
            placeholder: "Last Name",
            label: "",
            fieldsPerRow: 2

        },
        {
            type: "email",
            name: "email",
            placeholder: "Enter your email",
            label: "Email"

        },
        {
            type: "password",
            name: "password",
            placeholder: "Enter password",
            label: "Password",
            fieldsPerRow: 2

        },
        {
            type: "password",
            name: "password_confirmation",
            placeholder: "Re-enter your password",
            label: "",
            fieldsPerRow: 2

        }
        ,
        {
            type: "file",
            name: "profile_image",
            placeholder: "",
            label: "Profile Image"

        }
    ]
    useEffect(() => {
        if (isSubmitted) {
            axios.post(
                "https://dashboard-back-api.wasmer.app/api/register",
                {
                    ...data,
                    user_name: `${data.first_name} ${data.last_name}`
                },
                {
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "multipart/form-data"
                    }
                }
            )
                .then(res => {
                    console.log(res.data)
                    localStorage.setItem("token", `Bearer ${res.data.data.token}`)
                    localStorage.setItem("user", JSON.stringify(res.data.data.user))

                    navagite("/dashboard")
                })
                .catch(err => console.log(err))
                .finally(() => setIsSubmitted(false))
        }
    }, [isSubmitted, data])
    return (
        <>
            <AuthCard
                title="SIGN UP"
                description="Fill in the following fields to create an account."
                footer={
                    <p className="text-center fw-semibold mt-4" style={{ fontSize: "14px", color: "#6C6C6C" }}>
                        Do you have an account?
                        <Link to="/" className="text-warning"> Sign in</Link>
                    </p>
                }
            >
                {/* <Forms<RegisterInterface>
                    inputs={inputs}
                    submitTitle="SIGN UP"
                    setData={setData}
                    setIsSubmitted={setIsSubmitted}
                    fieldsPerRow={1}
                    buttonFullWidth
                    buttonVariant="warning"
                /> */}
                <AuthForm<RegisterInterface>
                    inputs={inputs}
                    submitTitle="SIGN UP"
                    setData={setData}
                    setIsSubmitted={setIsSubmitted}
                />
            </AuthCard>
        </>
    )
}

export default SignUpPage
