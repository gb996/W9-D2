import { Component } from 'react'
import fantasy from '../data/fantasy.json'
import { Container, Row, Col, Card, Button, ButtonGroup } from 'react-bootstrap'

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});


class BookList extends Component {
    state = { order: 'asc', }

    render() {
        const priceOrder = fantasy.toSorted((a, b) =>
            this.state.order === 'title'
                 ? a.title < b.title ? -1 : a.title > b.title ? 1 : 0
                    : this.state.order === 'asc'
                        ? a.price - b.price
                        : b.price - a.price)


        return (
            <Container className='mt-4'>
                <ButtonGroup className='mb-3'>

                <Button
						variant={
							this.state.order === 'title' ? 'dark' : 'outline-dark'
						}
						onClick={() => this.setState({ order: 'title' })}
					>
						Titolo
					</Button>
                    <Button
                        variant={this.state.order === 'asc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'asc' })}
                    >
                        Prezzo crescente
                    </Button>
                    <Button
                        variant={this.state.order === 'desc' ? 'dark' : 'outline-dark'}
                        onClick={() => this.setState({ order: 'desc' })}
                    >
                        Prezzo decrescente
                    </Button>
                </ButtonGroup>
                <Row className='g-3'>
                    {priceOrder.map((libro) => (
                        <Col s={12} md={6} lg={4} xl={3} key={libro.asin}>
                            <Card className='h-100'>
                                <Card.Img variant='top' src={libro.img} alt={libro.title} />
                                <Card.Body>
                                    <Card.Title>{libro.title}</Card.Title>
                                    <Card.Text>{euro.format(libro.price)}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        )
    }
} 

export default BookList