import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import imgFormularioSocios from '../../assets/imgFormularioSocios.jpg'



const FormularioSocio = () => {
  return (
    <main className='container'>
      
      <Row className='align-items-center'>
        {/* Imagen - en mobile se muestra arriba, en md a la izquierda */}
        <Col xs={12} md={6} className='my-4 '>
          <img
            src={imgFormularioSocios}
            alt="FitZone Gimnasio"
            className='img-formulario'
          />
        </Col>

        {/* Formulario */}
        <Col xs={12} md={6}>
        <h1 className='verde my-3'>Formulario Socio</h1>
          <Form>
            <Form.Group className="mb-3" controlId="formBasicNomYAp">
              <Form.Label>Nombre y Apellido</Form.Label>
              <Form.Control type="text" placeholder="ingrese nombre y apellido" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicTelefono">
              <Form.Label>Telefono</Form.Label>
              <Form.Control type="text" placeholder="ingrese teléfono" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="ingrese email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="contraseña" />
            </Form.Group>

            {/* Si el plan no es full, permite seleccionar Sede */}
            <Form.Group className="mb-3" controlId="formBasicSede">
              <Form.Label>Sede</Form.Label>
              <Form.Select aria-label="Default select example">
                <option>Elija una Sede</option>
                <option value="1">Centro</option>
                <option value="2">Perón</option>
                <option value="3">El Solar</option>
                <option value="4">Catalinas</option>
                <option value="5">Distrito</option>
                <option value="6">Barrio Norte</option>
                <option value="7">Barrio Sur</option>
                <option value="8">MultiSede</option>
              </Form.Select>
            </Form.Group>

            {/* El plan tiene que venir por props segun la card que elija */}
            <Form.Group className="mb-3" controlId="formBasicPlan">
              <Form.Label>Plan</Form.Label>
              <Form.Control type="text" placeholder="Plan" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicCheckbox">
              <Form.Check type="checkbox" label="Quiero recibir información" />
            </Form.Group>

            <Button type="submit" className='mb-3 btn-verde'>
              Inscribir
            </Button>
          </Form>
        </Col>

      </Row>
    </main>
  )
}

export default FormularioSocio