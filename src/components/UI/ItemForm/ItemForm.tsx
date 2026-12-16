import React, { useEffect, useState, type ChangeEvent } from 'react'
import type { ManageItemFormProps } from '../../../interfaces'
import { useNavigate } from 'react-router-dom'
import { Button, Col, Form, Image, Row } from 'react-bootstrap';
import { FormEvent } from 'react';
import './ItemForm.css'

const ItemForm = ({
    inputs,
    title,
    setData,
    setIsSubmitted
}: ManageItemFormProps) => {

    const [preview, setPreview] = useState("")

    const submitBtn = (event: FormEvent) => {
        event.preventDefault()
        setIsSubmitted(true)
    }
    const imageUpdate = (
        event: ChangeEvent<HTMLInputElement>,
        name: string
    ) => {
        const file = event.target.files?.[0] ?? null

        setData(prev => ({
            ...prev,
            [name]: file
        }))

        if (file) {
            setPreview(URL.createObjectURL(file))
        }
    }


    return (
        <div className="manage-item-form">

            <h2
                className="fw-semibold text-black text-uppercase"
                style={{ fontSize: "60px", marginBottom: "76px" }}
            >
                {title}
            </h2>
            <Form onSubmit={submitBtn}>
                <Row>
                    <Col md={6}>
                        {inputs.filter(input => input.type !== "file").map(input => (
                            <Form.Group className="custom-label d-flex flex-column g-3" key={input.name}>
                                <Form.Label className="product-label fw-medium fs-2 text-secondary">
                                    {input.label}
                                </Form.Label>

                                <Form.Control
                                    type={input.type}
                                    name={input.name}
                                    placeholder={input.placeholder}
                                    defaultValue={input.oldValue}
                                    className="product-input bg-white rounded placeholder-style p-3"
                                    onChange={event => {
                                        setData(prev => ({
                                            ...prev,
                                            [input.name]: event.target.value
                                        }))
                                    }}
                                />
                            </Form.Group>
                        ))}
                    </Col>

                    <Col md={6}>
                        {inputs.filter(input => input.type === "file").map(input => (
                            <Form.Group className="mb-4" key={input.name}>
                                <Form.Label className="product-label fw-medium fs-2 text-secondary ">
                                    {input.label}
                                </Form.Label>

                                <Form.Control
                                    id={input.name}
                                    type="file"
                                    accept="image/*"
                                    className="visually-hidden"
                                    name={input.name}
                                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                                        imageUpdate(event, input.name)
                                    }
                                />

                                <label
                                    htmlFor={input.name}
                                    className="product-image-upload d-flex align-items-center justify-content-center rounded overflow-hidden"
                                >
                                    {preview || input.oldValue ? (
                                        <Image
                                            src={preview || input.oldValue}
                                            alt="Product"
                                            className="product-image-preview w-100 h-100 object-fit-contain"
                                        />
                                    ) : (
                                        <Image
                                            src="/UploadIcon.png"
                                            alt="Upload"
                                            className="product-upload-icon object-fit-contain"
                                        />
                                    )}
                                </label>
                            </Form.Group>
                        ))}
                    </Col>
                </Row>

                <div className="text-center mt-4">
                    <Button
                        type="submit"
                        variant="warning"
                        className="product-save-button fw-medium text-white border-0 rounded"
                    >
                        Save
                    </Button>
                </div>
            </Form >
        </div >
    )
}

export default ItemForm
