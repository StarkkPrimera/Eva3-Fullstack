import { clienteService } from '../api/entidadService';
import MantenedorPage from './MantenedorPage';

const campos = [
  { nombre: 'nombreCompleto', etiqueta: 'Nombre completo' },
  { nombre: 'licenciaConducir', etiqueta: 'Licencia de conducir' },
  { nombre: 'email', etiqueta: 'Correo electrónico', tipo: 'email' },
  { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'tel' },
];

export default function ClientesPage() {
  return (
    <MantenedorPage
      servicio={clienteService}
      campos={campos}
      titulo="Registro de conductores"
      tituloFormulario="Nuevo conductor"
      tituloListado="Conductores registrados"
    />
  );
}
