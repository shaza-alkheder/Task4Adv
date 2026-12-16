import { Form } from "react-bootstrap"
import type { InputInterface } from "../../../interfaces"

const Inputs = ({ type, name, label, placeholder, oldValue, onChange }: InputInterface) => {
    return (
        <>
            <Form.Group className="mb-3">



                <Form.Control
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    defaultValue={type === "file" ? undefined : oldValue}
                    onChange={onChange}
                    accept={type === "file" ? "image/*" : undefined}
                    className="custom-placeholder"
                />

            </Form.Group>
        </>
    )
}

export default Inputs
