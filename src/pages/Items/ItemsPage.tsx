import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useLoaderData, useNavigate } from "react-router-dom"
import type { ItemInterface } from "../../interfaces"
import { Button, Card, Col, Container, Form, Pagination, Row } from "react-bootstrap"
import './ItemsPage.css'
import ItemCard from "../../components/UI/ItemCard/ItemCard"
import { RiSearchLine } from "react-icons/ri"

const ItemsPage = () => {
    const data = useLoaderData<ItemInterface[]>()
    const [items, setItems] = useState<ItemInterface[]>(data)
    const [deleted, setDeleted] = useState<boolean>(false)
    const [search, setSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const navigate = useNavigate()
    const itemsPerPage = 8

    useEffect(() => {
        const response = axios.get("https://dashboard-back-api.wasmer.app/api/items", {
            headers: {
                "Accept": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        })
            .then(res => setItems(res.data))
            .catch(err => console.log(err))
    }, [deleted])

    const deleteItem = (id: number) => {
        axios.delete(`https://dashboard-back-api.wasmer.app/api/items/${id}`, {
            headers: {
                "Accept": "application/json",
                "Authorization": localStorage.getItem("token")

            }
        })
            .then(res => {
                console.log(res.data)
                setDeleted(!deleted)
            })
            .catch(err => console.log(err))
    }
    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    )

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
    const getPaginationItems = () => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, index) => index + 1)
        }

        if (currentPage <= 4) {
            return [1, 2, 3, 4, 5, "...", totalPages]
        }

        if (currentPage >= totalPages - 3) {
            return [
                1,
                "...",
                totalPages - 4,
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            ]
        }

        return [
            1,
            "...",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalPages
        ]
    }
    const displayedItems = filteredItems.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <Container fluid className="py-4 ">
            <Row className="align-items-center mb-5 justify-content-center ">
                <Col xs={12} md={8} className="d-flex justify-content-center center">
                    <div className="search-wrapper position-relative">
                        <Form.Control
                            type="search"
                            placeholder="Search product by name"
                            className="items-search  w-100 fw-normal rounded-3"
                            value={search}
                            onChange={event => {
                                setSearch(event.target.value)
                                setCurrentPage(1)
                            }}
                        />

                        <RiSearchLine className="search-icon position-absolute top-50 translate-middle-y pe-none " />
                    </div>

                </Col>


            </Row>
            <Row className="justify-content-end ">
                <Col xs={12} md={8} className="d-flex justify-content-end justify-content-md-end  mt-md-0">
                    <Link

                        to="/dashboard/items/add"
                        className="add-item-button text-white border-0 rounded-1 text-decoration-none d-inline-flex align-items-center justify-content-center fw-medium"                    >
                        ADD NEW PRODUCT
                    </Link>

                </Col>
            </Row>
            <Row className="item-grid row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 justify-content-center">
                {displayedItems.map(item => (
                    <Col key={item.id} className="p-0">
                        <ItemCard
                            item={item}
                            deleteItem={deleteItem}
                        />
                    </Col>
                ))}
            </Row>
            <Row>
                {totalPages > 1 && (
                    <div className="d-flex justify-content-center ">
                        {/* <Pagination className="items-pagination border-0 gap-2">
                            <Pagination.Prev
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(prev => prev - 1)}
                                className="rounded-circle border text-center align-content-center"

                            />

                            {Array.from({ length: totalPages }, (_, index) => (
                                <Pagination.Item
                                    key={index + 1}
                                    active={currentPage === index + 1}
                                    onClick={() => setCurrentPage(index + 1)}
                                    className="rounded-circle border text-center align-content-center"
                                >
                                    {index + 1}
                                </Pagination.Item>
                            ))}

                            <Pagination.Next
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(prev => prev + 1)}
                                className="rounded-circle border text-center align-content-center"
                            />
                        </Pagination> */}
                        <Pagination className="items-pagination gap-2">

                            <Pagination.Prev
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(prev => prev - 1)}
                            />

                            {getPaginationItems().map((page, index) => (
                                page === "..." ? (
                                    <Pagination.Ellipsis key={`ellipsis-${index}`} disabled />
                                ) : (
                                    <Pagination.Item
                                        key={page}
                                        active={currentPage === page}
                                        onClick={() => setCurrentPage(Number(page))}
                                    >
                                        {page}
                                    </Pagination.Item>
                                )
                            ))}

                            <Pagination.Next
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(prev => prev + 1)}
                            />

                        </Pagination>
                    </div>
                )}
            </Row>
            {/* <Row className="justify-content-center g-4">
                {items.map(item => (
                    <Col
                        key={item.id}
                        xs="auto"
                        className="d-flex justify-content-center"
                    >
                        <ItemCard
                            item={item}
                            deleteItem={deleteItem}
                        />
                    </Col>
                ))}
            </Row> */}
        </Container>
    )
}

export default ItemsPage


// width: 664;
