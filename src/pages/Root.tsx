import axios from "axios"
import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import Sidebar from "../components/Layout/Sidebar"
import { Container } from "react-bootstrap"

const Root = () => {
    const navagite = useNavigate()
    useEffect(() => {
        if (localStorage.getItem("token") == null) {
            navagite("/")
        }
    }, [])


    return (
        <>


            <Container fluid className="p-0">
                <Sidebar />

                <main style={{ marginLeft: "270px", paddingLeft: "64px", paddingRight: "64px" }} >
                    <Outlet />
                </main>
            </Container>
        </>
    )
}

export default Root
