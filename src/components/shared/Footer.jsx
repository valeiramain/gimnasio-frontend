import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router";


const Footer = () => {
  return (
     <footer className=" p-3 bg-body-tertiary ">
            
                <Row className="gy-4">
                   

                    {/*contacto */}
                    <Col xs={12} md={4}>
                        <h5 className='verde' >Contacto</h5>
                        <ul className="list-unstyled">
                            <li><i className="bi bi-geo-alt"></i> Av Corrientes 1234, CABA</li>
                            <li><i className="bi bi-telephone"></i> +54 11 1234-5678</li>
                            <li><i className="bi bi-envelope"></i> info@fitzone.com.ar</li>
                        </ul>
                    </Col>

                    {/* horarios */}
                    <Col xs={12} md={4}>
                        <h5 className='verde'>Horarios</h5>
                        <ul className="list-unstyled">
                           <li>Lunes a Viernes 6:00 - 23:00</li>
                           <li>Sábados 8:00 - 20:00</li>
                           <li>Domingos 9:00 - 14:00</li>
                        </ul>
                    </Col>

                    {/* Redes sociales */}
                    <Col xs={12} md={4}>
                        <h5 className="verde">Seguinos</h5>
                        <div className="footer-socials">
                            <i className="bi bi-facebook me-2"></i>
                            <i className="bi bi-instagram me-2"></i>
                            <i className="bi bi-linkedin"></i>
                        </div>
                    </Col>
                </Row>

                {/* Línea inferior */}
                <div className="mt-3 verde text-center">
                    © {new Date().getFullYear()}<i className="bi bi-code-slash ms-3"></i> CODE — Todos los derechos reservados.
                </div>
            
        </footer>
  )
}

export default Footer