import type { ChangeEvent, Dispatch, FormEvent, ReactNode, SetStateAction } from "react"

export interface InputInterface {
    // type: string
    type: "text" | "email" | "password" | "number" | "file";
    name: string
    placeholder?: string;
    label?: string;
    oldValue?: string;
    fieldsPerRow?: 1 | 2;
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;


}
// export interface FormInterface<T> {
//     inputs: Array<InputInterface>
//     submitTitle: string
//     setData: Dispatch<SetStateAction<T>>
//     setIsSubmitted?: Dispatch<SetStateAction<boolean>>
//     fieldsPerRow?: 1 | 2
//     buttonFullWidth?: boolean
//     buttonVariant?: "primary" | "warning"
// }
export interface AuthFormProps<T> {
    inputs: InputInterface[];
    submitTitle: string;
    setData: Dispatch<SetStateAction<T>>;
    setIsSubmitted: Dispatch<SetStateAction<boolean>>;
}

export interface LoginInterface {
    email: string
    password: string
}
export interface RegisterInterface {
    first_name: string
    last_name: string
    email: string
    password: string
    password_confirmation: string
    profile_image: File | null
}
export interface ItemInterface {
    id: number
    name: string
    price: string
    image: string
    created_at: string
    updated_at: string
}

export interface ManageItemInterface extends Omit<ItemInterface, 'id' | 'image' | 'created_at' | 'updated_at'> {
    image: File | null
    submit?: boolean

}

export interface ManageItemFormProps {
    inputs: InputInterface[];
    title: string;
    setData: Dispatch<SetStateAction<ManageItemInterface>>;
    setIsSubmitted: Dispatch<SetStateAction<boolean>>;
}

export interface AuthCardPropsInterface {
    title: string
    description: string
    children: ReactNode
    footer: ReactNode
    descriptionMargin?: string

}

export interface ItemCardPropsInterface {
    item: ItemInterface
    deleteItem: (id: number) => void
}