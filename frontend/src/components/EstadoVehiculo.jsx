import { Badge } from 'react-bootstrap';

const colores = { DISPONIBLE: 'success', ARRENDADO: 'warning', TALLER: 'secondary' };

export default function EstadoVehiculo({ estado }) {
  return <Badge bg={colores[estado] ?? 'secondary'} text={estado === 'ARRENDADO' ? 'dark' : undefined}>{estado}</Badge>;
}
