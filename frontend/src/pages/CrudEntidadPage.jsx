import { sucursalService } from '../api/entidadService';
import MantenedorPage from './MantenedorPage';

const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre' },
  { nombre: 'ciudad', etiqueta: 'Ciudad' },
  { nombre: 'direccion', etiqueta: 'Dirección' },
  { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'tel' },
];

export default function CrudEntidadPage() {
  return (
    <MantenedorPage
      servicio={sucursalService}
      campos={campos}
      titulo="Gestión de sucursales"
      tituloFormulario="Nueva sucursal"
      tituloListado="Sucursales registradas"
    />
  );
}
