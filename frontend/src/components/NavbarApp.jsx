import { useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

export default function NavbarApp({ titulo = 'Sistema Fullstack' }) {
  const [expandido, setExpandido] = useState(false);
  return (
    <Navbar variant="dark" expand="lg" expanded={expandido} onToggle={setExpandido} collapseOnSelect className="andes-navbar" aria-label="Navegación principal">
      <Container fluid className="andes-shell">
        <Navbar.Brand as={Link} to="/" className="andes-wordmark">
          <span className="andes-brand-mark" aria-hidden="true">AD</span>
          {titulo}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" aria-expanded={expandido} label="Abrir o cerrar el menú" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="ms-auto andes-nav-links">
            <Nav.Link as={NavLink} to="/" eventKey="/" end>
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/sucursales" eventKey="/sucursales">
              Sucursales
            </Nav.Link>
            <Nav.Link as={NavLink} to="/clientes" eventKey="/clientes">Conductores</Nav.Link>
            <Nav.Link as={NavLink} to="/vehiculos" eventKey="/vehiculos">Flota vehicular</Nav.Link>
            <Nav.Link as={NavLink} to="/arriendos" eventKey="/arriendos">Arriendos</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}