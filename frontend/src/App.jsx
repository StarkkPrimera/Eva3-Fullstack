import { Container } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavbarApp from './components/NavbarApp';
import ArriendosPage from './pages/ArriendosPage';
import ClientesPage from './pages/ClientesPage';
import CrudEntidadPage from './pages/CrudEntidadPage';
import InicioPage from './pages/InicioPage';
import VehiculosPage from './pages/VehiculosPage';

export default function App() {
  return (
    <BrowserRouter>
      <NavbarApp titulo="AndesDrive" />
      <Container as="main" fluid className="andes-shell andes-main">
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/sucursales" element={<CrudEntidadPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/vehiculos" element={<VehiculosPage />} />
          <Route path="/arriendos" element={<ArriendosPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
