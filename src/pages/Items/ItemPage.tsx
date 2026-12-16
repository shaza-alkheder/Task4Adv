import { Link, useLoaderData } from 'react-router-dom'
import type { ItemInterface } from '../../interfaces'
import { Col, Container, Image, Row } from 'react-bootstrap'
import { RiArrowLeftSLine } from 'react-icons/ri'
import './ItemPage.css'
const ItemPage = () => {
    const item = useLoaderData<ItemInterface>()

    return (
        <>
            <Container fluid className="show-item-container bg-white  d-flex  flex-column mt-4">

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
                        <h2 className="show-item-title fw-semibold fs-1 text-black text-capitalize">
                            {item.name}
                        </h2>


                        <div className="show-item-image-container d-flex justify-content-center align-items-center">
                            <Image
                                src={item.image}
                                alt={item.name}
                                className="show-item-image object-fit-contain  rounded-4"
                            />
                        </div>

                    </Col>
                    <Row className="show-item-info align-items-center">
                        <Col xs={12} xl={5}>
                            <p className="show-item-detail fw-semibold text-black text-capitalize mb-0">
                                Price:
                                <span className="show-item-price fw-medium ms-2 text-capitalize">
                                    {item.price}$
                                </span>
                            </p>
                        </Col>

                        <Col xs={12} xl={7}>
                            <p className="show-item-detail fw-semibold text-black text-capitalize mb-0">
                                Added At:
                                <span className="show-item-price fw-medium ms-2 text-capitalize">
                                    {new Date(item.created_at).toLocaleDateString("en-GB")}
                                </span>
                            </p>
                        </Col>

                        <Col xs={12}>
                            <p className="show-item-detail fw-semibold text-center mb-0 text-black text-capitalize">
                                Updated At:
                                <span className="show-item-price fw-medium ms-2 text-capitalize">
                                    {new Date(item.updated_at).toLocaleDateString("en-GB")}
                                </span>
                            </p>
                        </Col>
                    </Row>
                </Row>





            </Container >
        </>
    )
}

export default ItemPage
