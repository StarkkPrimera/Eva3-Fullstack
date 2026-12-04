import { Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const modulos = [
  { ruta: '/sucursales', titulo: 'Sucursales', descripcion: 'Administra los puntos de retiro y devolución.' },
  { ruta: '/clientes', titulo: 'Conductores', descripcion: 'Registra conductores y sus licencias.' },
  { ruta: '/vehiculos', titulo: 'Flota vehicular', descripcion: 'Consulta la disponibilidad y asigna vehículos a una sucursal.' },
  { ruta: '/arriendos', titulo: 'Arriendos', descripcion: 'Crea contratos y consulta los montos de arriendo.' },
];

export default function InicioPage() {
  return (
    <>
      <header className="andes-home-heading mb-4">
        <h1 className="andes-heading">Gestión de arriendos AndesDrive</h1>
      </header>
      <Row xs={1} sm={2} lg={4} className="g-3">
        {modulos.map(({ ruta, titulo, descripcion }) => (
          <Col key={ruta}>
            <Card className="h-100 andes-card andes-module">
              <Card.Body className="d-flex flex-column align-items-start">
                <Card.Title as="h2" className="h5">{titulo}</Card.Title>
                <Card.Text className="flex-grow-1">{descripcion}</Card.Text>
                <Link to={ruta} className="btn btn-sm btn-outline-primary andes-entry-link">
                  Ir a {titulo.toLowerCase()} <span aria-hidden="true">→</span>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
