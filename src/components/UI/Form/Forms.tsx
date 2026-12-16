import React, { useRef, type FormEvent } from 'react'
import type { FormInterface } from '../../../interfaces'
import Form from 'react-bootstrap/Form';
import { Button, Col, Row } from 'react-bootstrap';
import './Forms.css'
const Forms = <T,>({ inputs, submitTitle, setData, fieldsPerRow = 2, buttonFullWidth = false, buttonVariant = "primary", setIsSubmitted }: FormInterface<T>) => {
    const data = useRef<object>({})

    const sendData = (event: FormEvent) => {
        event.preventDefault()
        setData(data.current as T)
        setIsSubmitted?.(true)
    }
    return (

        <Form onSubmit={sendData}>

            <Row>
                {inputs.map((input, index) => (
                    <Col xs={12} md={input.fieldsPerRow === 2 ? 6 : 12} key={index}>

                        {input.type === "file" && input.oldValue && (
                            <img
                                src={input.oldValue}
                                alt={input.label}
                                width={100}
                                className="mb-2"
                            />
                        )}

                        <Form.Group className="mb-3" >
                            <Form.Label className={`fw-medium text-secondary ${fieldsPerRow === 1 ? "fs-6" : "fs-2"}`}>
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
                                            data.current = {
                                                ...data.current,
                                                [event.target.name]: (event.target as HTMLInputElement).files?.[0]
                                            }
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
                                <Form.Control
                                    // required
                                    className="custom-placeholder p-3"
                                    type={input.type}
                                    placeholder={input.placeholder}
                                    name={input.name}
                                    onChange={(event) => {
                                        data.current = {
                                            ...data.current,
                                            [event.target.name]: event.target.value
                                        }
                                    }}
                                    defaultValue={input.oldValue}
                                />
                            )}
                        </Form.Group>

                    </Col>
                ))}
            </Row>

            <Button
                variant="warning"
                type="submit"
                className={`${buttonFullWidth ? "w-100 mt-3" : ""} text-white fw-medium custom-submit-button`}
            >
                {submitTitle}
            </Button>

        </Form>

    )
}

export default Forms
