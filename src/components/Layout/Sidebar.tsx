import { Container, Image, Nav, Stack } from "react-bootstrap"
import { Link, NavLink, useNavigate } from "react-router-dom"
import './Sidebar.css'
import axios from "axios"
import { BsBoxes } from "react-icons/bs"
import AddItemPage from './../../pages/Items/AddItemPage';
const Sidebar = () => {
    const navagite = useNavigate()

    const logOut = (): void => {
        axios.post(
            "https://dashboard-back-api.wasmer.app/api/logout",
            null,
            {
                headers: {
                    Accept: "application/json",
                    Authorization: localStorage.getItem("token")!
                }
            }
        )
            .then(res => {
                localStorage.removeItem("token")
                navagite("/")
            })
            .catch(err => console.log(err))
    }
    const user = JSON.parse(localStorage.getItem("user") || "{}")

    const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim()

    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100  d-flex flex-column "
            style={{
                width: "270px",
                backgroundColor: "#F2EAE1",
                paddingBottom: "30px",
                // padding: "35px",

            }}
        >
            <Stack className="align-items-center justify-content-evenly">

                <Image src="/Logo-dash.png" />
                {/* <div className="p-2 d-flex flex-column gap-4">
                    <Image
                        src="/user_profile.png"
                        roundedCircle

                    />

                    <p className="text-center  fw-bold  text-black fs-6">
                        Mohammed Alkordy
                    </p>
                </div> */}
                <div className="p-2 d-flex flex-column gap-4">
                    <Image
                        src={user.profile_image || "/user_profile.png"}
                        roundedCircle
                        width={140}
                        height={140}
                        onError={(event) => {
                            event.currentTarget.src = "/user_profile.png"
                        }}
                    />

                    <p className="text-center fw-bold text-black fs-6">
                        {fullName || user.user_name || "User"}
                    </p>
                </div>
            </Stack>

            <Stack className=" align-items-center  text-center custom-padding-nav justify-content-center" >
                <Nav className="flex-column gap-2 w-100">
                    <NavLink
                        to="/dashboard"

                        className={({ isActive }) =>
                            `nav-link sidebar-link ${isActive ? "active" : ""} fw-medium text-black  `
                        }
                    >
                        <Stack direction="horizontal" gap={3} className="align-items-center  justify-content-center ">
                            <Image src="/product-icon.png" />
                            <span>Products</span>
                        </Stack>
                    </NavLink>

                    <NavLink
                        to="/dashboard/favorites"
                        className={({ isActive }) =>
                            `nav-link sidebar-link ${isActive ? "active" : ""}fw-medium text-black`
                        }
                    >
                        <Stack direction="horizontal" gap={3} className="align-items-center  justify-content-center">
                            <Image src="/bookmark.png" />
                            <span>Favorites</span>
                        </Stack>
                    </NavLink>

                    <NavLink
                        to="/dashboard/orders"
                        className={({ isActive }) =>
                            `nav-link sidebar-link ${isActive ? "active" : ""} fw-medium text-black`
                        }
                    >
                        <Stack direction="horizontal" gap={3} className="align-items-center justify-content-center">
                            <Image src="/bookmark.png" />
                            <span>Order List</span>
                        </Stack>
                    </NavLink>
                </Nav>
            </Stack>

            <Stack className="mt-auto justify-content-end gap-3 ">
                <button className="btn d-flex align-items-center justify-content-center gap-3"
                    onClick={logOut}
                >

                    Logout
                    <Image src="/sign-out.png" />

                </button>
            </Stack>
        </Container>

    )
}

export default Sidebar
