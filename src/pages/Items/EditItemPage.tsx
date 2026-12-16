import { useEffect, useState } from "react"
import type { InputInterface, ItemInterface, ManageItemInterface } from "../../interfaces"
import { Link, useLoaderData, useNavigate } from "react-router-dom"
import axios from "axios"
import { Col, Container, Row } from "react-bootstrap"
import { RiArrowLeftSLine } from "react-icons/ri"
import ItemForm from "../../components/UI/ItemForm/ItemForm"

const EditItemPage = () => {
    const oldItem = useLoaderData<ItemInterface>()
    const [data, setData] = useState<ManageItemInterface>({
        name: oldItem.name,
        price: oldItem.price,
        image: null,
        submit: false
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

    const navagite = useNavigate()
    useEffect(() => {
        if (isSubmitted) {
            axios.post(`https://dashboard-back-api.wasmer.app/api/items/${oldItem.id}`, {
                name: data.name ? data.name : oldItem.name,
                price: data.price ? data.price : oldItem.price,
                image: data.image
                , "_method": "PUT"
            }, {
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
            placeholder: " Name",
            oldValue: oldItem.name,
            label: "Name",

        },
        {
            type: "text",
            name: "price",
            placeholder: "price",
            oldValue: oldItem.price,
            label: "Price",

        },

        {
            type: "file",
            name: "image",
            placeholder: "",
            oldValue: oldItem.image,
            label: "image",

        }
    ]
    return (
        <>
            <Container fluid className="add-item-container d-flex flex-column p-5 mt-4">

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

                <Row>
                    <Col>
                        <ItemForm
                            title="EDIT ITEM"
                            inputs={inputs}
                            setData={setData}
                            setIsSubmitted={setIsSubmitted}
                        />
                    </Col>
                </Row>

            </Container>
        </>
    )
}

export default EditItemPage
