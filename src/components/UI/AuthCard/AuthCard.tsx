import { Card, Col, Container, Row } from 'react-bootstrap'
import type { AuthCardPropsInterface } from '../../../interfaces'
import './AuthCard.css'

const AuthCard = ({ title, description, children, footer, descriptionMargin = "mb-3" }: AuthCardPropsInterface) => {
    return (
        <>

            <Container
                fluid
                className="min-vh-100 d-flex justify-content-center align-items-center auth-card-container"
            >
                <Row className="w-100 justify-content-center">
                    <Col xs={11} sm={8} md={8} lg={6}>


                        <Card
                            className="mx-auto w-100 rounded-4 border bg-white auth-card"  >
                            <Card.Body className="p-4 p-md-4 pb-md-2">


                                <img src="/Logo.png" alt="logo" className="d-block mx-auto p-md-5" />

                                <h2
                                    className="text-center mb-2 text-uppercase fw-semibold text-black auth-card-title"  >
                                    {title}
                                </h2>

                                <p className={`text-center fw-normal ${descriptionMargin} auth-card-description`}>
                                    {description}
                                </p>

                                {children}

                                {footer}

                            </Card.Body>
                        </Card>

                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default AuthCard
