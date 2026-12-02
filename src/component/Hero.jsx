import { Container} from 'react-bootstrap';


function Hero() {
    return(
        <Container className='mt-3'>
        <div className='bg-light rounded text-center p-5'>
            <h1>Benvenuti in EpiBooks!</h1>
            <p className='lead'>Il catalogo dei libri fantasy</p>
        </div>
    </Container>
    )
}

export default Hero;