
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'

const Planes = () => {
    return (
        <main className='container'>
            <section className="text-center py-2 my-3">
                <h3 className="display-6">Descubrí nuestros precios</h3>
                <h2 className='display-4'>PLANES DISEÑADOS PARA VOS</h2>
                <h2 className="verde display-4">EMPEZA HOY CON LA MEJOR OPCIÓN</h2>
            </section>

            <section className='my-5 container'>
                {/* sistema de grillas con las cards */}
                <Row xs={1} md={3} className="g-4">
                    <Col>
                       <Card className='card-plan text-center h-100'>
                            <Card.Body>
                                <Card.Title className='display-5'>FitZone Full</Card.Title>
                                <Card.Text>
                                   Mensual Multisede.
                                   Incluye acceso a un mes completo de gimnasio en cualquiera de nuestras sedes
                                </Card.Text>
                                <Button variant="primary" className='btn-verde'>Inscribirme Ahora</Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col>
                        <Card className='card-plan text-center h-100'>
                            <Card.Body>
                                <Card.Title className='display-5'>Musculación</Card.Title>
                                <Card.Text>
                                   Mensual en Sede a elección.
                                   Incluye acceso a un mes completo de gimnasio sólo para realizar actividades de musculación.
                                </Card.Text>
                                <Button variant="primary" className='btn-verde'>Inscribirme Ahora</Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col>
                       <Card className='card-plan text-center h-100'>
                            <Card.Body>
                                <Card.Title className='display-5'>Clases</Card.Title>
                                <Card.Text>
                                   Mensual en Sede a elección.
                                   Incluye acceso a un mes completo de gimnasio sólo para asistir a Clases.
                                </Card.Text>
                                <Button variant="primary" className='btn-verde'>Inscribirme Ahora</Button>
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>

            </section>

        </main>
    )
}

export default Planes