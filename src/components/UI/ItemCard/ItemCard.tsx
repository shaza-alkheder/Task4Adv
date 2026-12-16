import { useNavigate } from "react-router-dom"
import type { ItemCardPropsInterface } from "../../../interfaces"
import { Button, Card, Modal } from "react-bootstrap"
import "./ItemCard.css"
import { useState } from "react"

const ItemCard = ({ item, deleteItem }: ItemCardPropsInterface) => {
    const navigate = useNavigate()
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [imageDefult, setImageDefult] = useState(item.image)

    return (
        <>
            <Card
                className="item-card border-0 d-block overflow-hidden position-relative"
                onClick={() => navigate(`/dashboard/items/details/${item.id}`)}
            >
                {/* <Card.Img
                    src={item.image}
                    alt={item.name}
                    className="item-card-image object-fit-cover"
                /> */}
                <Card.Img
                    src={imageDefult}
                    alt={item.name}
                    className="item-card-image object-fit-cover"
                    onError={() => setImageDefult("/default-image.png")}
                />
                <div className="item-card-overlay position-absolute d-flex flex-column align-items-center justify-content-center">
                    <h2 className=" text-center mb-5 fw-medium">
                        {item.name}
                    </h2>

                    <div className="d-flex justify-content-center gap-2">
                        <Button
                            className="item-edit-button border-0 fw-medium"
                            size="sm"
                            onClick={(event) => {
                                event.stopPropagation()
                                navigate(`/dashboard/items/edit/${item.id}`)
                            }}
                        >
                            Edit
                        </Button>

                        <Button
                            className="item-delete-button border-0 fw-medium"
                            size="sm"
                            onClick={(event) => {
                                event.stopPropagation()
                                setShowDeleteModal(true)
                            }}
                        >
                            Delete
                        </Button>
                    </div>
                </div>

            </Card>

            <Modal
                size="lg"
                show={showDeleteModal}
                onHide={() => setShowDeleteModal(false)}
                centered
                dialogClassName="delete-modal"
                contentClassName="rounded-4 border-0 shadow"
            >


                <Modal.Body className="text-center border-0 fw-semibold fs-4 text-black text-uppercase">
                    Are you sure you want to delete the product?
                </Modal.Body>

                <Modal.Footer className="justify-content-center btn-modal border-0">
                    <Button
                        className="delete-confirm-button text-white border-0 fw-medium  fs-2 text-white"
                        onClick={() => setShowDeleteModal(false)}
                    >
                        No
                    </Button>

                    <Button
                        className="delete-confirm-button text-white border-0 fw-medium fs-2 text-white"
                        onClick={() => {
                            deleteItem(item.id)
                            setShowDeleteModal(false)
                        }}
                    >
                        Yes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>



    )
}

export default ItemCard
