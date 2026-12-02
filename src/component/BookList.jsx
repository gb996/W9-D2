import { Component } from 'react'
import { Container, Row, Col, Form, Button, ButtonGroup } from 'react-bootstrap'
import fantasy from '../data/fantasy.json'
import SingleBook from './SingleBook'

const initialState = {
    search: '',
    maxPrice: '',
}

class BookList extends Component {
    state = {
        filters: initialState,
        order: 'title',
    }

    handleChange = (e) => {
        const { name, value } = e.target
        this.setState((prevState) => ({
            filters: {
                ...prevState.filters,
                [name]: value,
            },
        }))
    }

    render() {
        const { filters, order } = this.state

        const libri = fantasy
            .filter((libro) =>
                libro.title.toLowerCase().includes(filters.search.trim().toLowerCase()),
            )
            .filter((libro) =>
                filters.maxPrice === '' || libro.price <= Number(filters.maxPrice),
            )
            .toSorted((a, b) =>
                order === 'title'
                    ? a.title < b.title ? -1 : a.title > b.title ? 1 : 0
                    : order === 'asc'
                        ? a.price - b.price
                        : b.price - a.price,
            )

        return (
            <Container className='mt-4'>
                <Row className='g-2 mb-3'>
                    <Col xs={12} md={8}>
                        <Form.Group controlId='search'>
                            <Form.Label>Cerca un libro</Form.Label>
                            <Form.Control
                                type='text'
                                name='search'
                                placeholder='Titolo...'
                                value={filters.search}
                                onChange={this.handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col xs={12} md={4}>
                        <Form.Group controlId='maxPrice'>
                            <Form.Label>Prezzo massimo</Form.Label>
                            <Form.Select
                                name='maxPrice'
                                value={filters.maxPrice}
                                onChange={this.handleChange}
                            >
                                <option value=''>Tutti</option>
                                {[5, 10, 15, 20].map((n) => (
                                    <option key={n} value={n}>
                                        Fino a {n} €
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <ButtonGroup className='mb-3'>
                    <Button
                        variant={order === 'title' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'title' })}
                    >
                        Titolo
                    </Button>
                    <Button
                        variant={order === 'asc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'asc' })}
                    >
                        Prezzo ↑
                    </Button>
                    <Button
                        variant={order === 'desc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'desc' })}
                    >
                        Prezzo ↓
                    </Button>
                </ButtonGroup>

                <p className='text-body-secondary'>{libri.length} libri trovati</p>

                <Row className='g-3'>
                    {libri.map((libro) => (
                        <Col xs={12} md={6} lg={3} key={libro.asin}>
                            <SingleBook libro={libro} />
                        </Col>
                    ))}
                </Row>
            </Container>
        )
    }
}

export default BookList