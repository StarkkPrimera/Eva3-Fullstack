import { Card, Col, Row, Spinner } from 'react-bootstrap';

export default function PanelGestion({ titulo, tituloFormulario, tituloListado, formulario, cargando, children }) {
  return (
    <>
      <h1 className="andes-heading">{titulo}</h1>
      <Row className="g-4">
        <Col lg={4}>
          <Card className="andes-card andes-form">
            <Card.Header as="h2" className="mb-0">{tituloFormulario}</Card.Header>
            <Card.Body>{formulario}</Card.Body>
          </Card>
        </Col>
        <Col lg={8}>
          <Card className="andes-card andes-list">
            <Card.Header as="h2" className="mb-0">{tituloListado}</Card.Header>
            <Card.Body aria-busy={cargando}>
              {cargando ? (
                <div className="d-flex justify-content-center py-4">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando registros</span>
                  </Spinner>
                </div>
              ) : children}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
