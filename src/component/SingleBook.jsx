import { Card } from 'react-bootstrap'

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
})

function SingleBook({ libro }) {
    return (
        <Card className='h-100'>
            <Card.Img variant='top' src={libro.img} alt={libro.title} />
            <Card.Body>
                <Card.Title className='fs-6'>{libro.title}</Card.Title>
                <Card.Text>{euro.format(libro.price)}</Card.Text>
            </Card.Body>
        </Card>
    )
}

export default SingleBook