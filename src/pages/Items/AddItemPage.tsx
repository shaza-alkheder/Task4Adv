import { Link, useNavigate } from "react-router-dom"
import type { InputInterface, ManageItemInterface } from "../../interfaces"
import { useEffect, useState } from "react"
import axios from "axios"
import ItemForm from "../../components/UI/ItemForm/ItemForm"
import { Col, Container, Row } from "react-bootstrap"
import './AddItemPage.css'
import { RiArrowLeftSLine } from "react-icons/ri"

const AddItemPage = () => {
    const [data, setData] = useState<ManageItemInterface>({
        name: "",
        price: "",
        image: null
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

    const navagite = useNavigate()
    useEffect(() => {
        if (isSubmitted) {
            axios.post("https://dashboard-back-api.wasmer.app/api/items", data, {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "multipart/form-data",
                    "Authorization": localStorage.getItem("token")

                }
            })
                .then(res => {
                    console.log(res.data)
                    navagite("/dashboard")
                })
                .catch(err => console.log(err))
        }
    }, [isSubmitted, data])
    const inputs: Array<InputInterface> = [

        {
            type: "text",
            name: "name",
            placeholder: " Enter the product name",
            label: "Name",

        },
        {
            type: "text",
            name: "price",
            placeholder: "Enter the product price",
            label: "Price",
        },

        {
            type: "file",
            name: "image",
            placeholder: "",
            label: "image",
        }
    ]
    return (
        <>
            <Container fluid className="add-item-container d-flex  flex-column mt-4">
                <Row>
                    <Col>
                        <Link
                            to="/dashboard"
                            className="back-link d-inline-flex align-items-center justify-content-center bg-white rounded-circle border border-dark text-dark"
                        >
                            <RiArrowLeftSLine size={24} />
                        </Link>

                    </Col>
                </Row>
                <Row >
                    <Col>
                        <ItemForm
                            title="ADD NEW ITEM"
                            inputs={inputs}
                            setData={setData}
                            setIsSubmitted={setIsSubmitted}
                        /></Col>
                </Row>
            </Container>
        </>
    )
}

export default AddItemPage
