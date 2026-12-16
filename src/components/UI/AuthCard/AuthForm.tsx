import type { AuthFormProps } from '../../../interfaces'
import Inputs from '../Inputs/Inputs'
import { Button, Col, Form, Row } from 'react-bootstrap'

const AuthForm = <T,>({
    inputs,
    submitTitle,
    setData,
    setIsSubmitted
}: AuthFormProps<T>) => {
    return (
        <>
            <Form
                onSubmit={(event) => {
                    event.preventDefault()
                    setIsSubmitted(true)
                }}
            >
                <Row>
                    {inputs.map((input) => (
                        <Col
                            key={input.name}
                            xs={12}
                            md={input.fieldsPerRow === 2 ? 6 : 12}
                        >
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium text-secondary">
                                    {input.label || "\u00A0"}
                                </Form.Label>

                                {input.type === "file" ? (
                                    <>
                                        <Form.Control
                                            id={input.name}
                                            type="file"
                                            accept="image/*"
                                            className="visually-hidden"
                                            name={input.name}
                                            onChange={(event) => {
                                                const file = (event.target as HTMLInputElement).files?.[0] ?? null

                                                setData(prev => ({
                                                    ...prev,
                                                    [input.name]: file
                                                } as T))
                                            }}
                                        />

                                        <label
                                            htmlFor={input.name}
                                            className="image-upload-box d-flex align-items-center justify-content-center"
                                        >
                                            <img
                                                src="/upload.png"
                                                alt="Upload image"
                                            />
                                        </label>
                                    </>
                                ) : (
                                    <Inputs
                                        {...input}
                                        onChange={(event) => {
                                            const { name, value } = event.target

                                            setData(prev => ({
                                                ...prev,
                                                [name]: value
                                            } as T))
                                        }}
                                    />
                                )}
                            </Form.Group>
                        </Col>
                    ))}
                </Row>

                <Button
                    type="submit"
                    className="w-100 border-0 mt-3 text-white fw-medium"
                    variant="warning"
                >
                    {submitTitle}
                </Button>
            </Form>
        </>
    )
}

export default AuthForm
