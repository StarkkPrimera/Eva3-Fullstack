import { useEffect, useState } from 'react';
import { Badge, Button, Form, Table } from 'react-bootstrap';
import { arriendoService, clienteService, vehiculoService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import CampoFormulario from '../components/CampoFormulario';
import EstadoVehiculo from '../components/EstadoVehiculo';
import PanelGestion from '../components/PanelGestion';
import { formatoMoneda } from '../utils/formato';

function nuevoFormulario() {
  return { clienteId: '', vehiculoId: '', diasArriendo: '1', fechaInicio: new Date().toLocaleDateString('sv-SE') };
}

function sumarDias(fechaInicio, dias) {
  const fecha = new Date(fechaInicio + 'T00:00:00Z');
  fecha.setUTCDate(fecha.getUTCDate() + dias);
  return fecha.toISOString().slice(0, 10);
}

export default function ArriendosPage() {
  const [formulario, setFormulario] = useState(nuevoFormulario);
  const [arriendos, setArriendos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const vehiculoSeleccionado = vehiculos.find(({ id }) => id === Number(formulario.vehiculoId));

  useEffect(() => {
    let activo = true;
    Promise.all([arriendoService.listar(), clienteService.listar(), vehiculoService.listar()])
      .then(([contratos, conductores, flota]) => {
        if (!activo) return;
        setArriendos(contratos);
        setClientes(conductores);
        setVehiculos(flota);
      })
      .catch((err) => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });

    return () => { activo = false; };
  }, []);

  function cambiarCampo({ target }) {
    const { name, value } = target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function guardar(evento) {
    evento.preventDefault();
    setGuardando(true);
    setError('');
    try {
      const diasArriendo = Number(formulario.diasArriendo);
      const creado = await arriendoService.crear({
        cliente: { id: Number(formulario.clienteId) },
        vehiculo: { id: Number(formulario.vehiculoId) },
        diasArriendo,
        fechaInicio: formulario.fechaInicio,
        fechaFin: sumarDias(formulario.fechaInicio, diasArriendo),
      });
      setArriendos((actuales) => [...actuales, creado]);
      setVehiculos((actuales) => actuales.map((vehiculo) => (
        vehiculo.id === creado.vehiculo.id ? creado.vehiculo : vehiculo
      )));
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  const form = (
    <Form onSubmit={guardar}>
      <fieldset disabled={guardando}>
        <Form.Group className="mb-3" controlId="clienteId">
          <Form.Label>Conductor</Form.Label>
          <Form.Select name="clienteId" value={formulario.clienteId} onChange={cambiarCampo} required>
            <option value="">Selecciona un conductor</option>
            {clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.nombreCompleto}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3" controlId="vehiculoId">
          <Form.Label>Vehículo</Form.Label>
          <Form.Select name="vehiculoId" value={formulario.vehiculoId} onChange={cambiarCampo} required>
            <option value="">Selecciona un vehículo</option>
            {vehiculos.map((vehiculo) => (
              <option key={vehiculo.id} value={vehiculo.id}>
                {vehiculo.patente} · {vehiculo.marca} {vehiculo.modelo} · {vehiculo.estado}
              </option>
            ))}
          </Form.Select>
          {vehiculoSeleccionado && <Form.Text>Estado actual <EstadoVehiculo estado={vehiculoSeleccionado.estado} /></Form.Text>}
        </Form.Group>
        <CampoFormulario
          nombre="fechaInicio" etiqueta="Fecha de retiro" tipo="date" formulario={formulario} onChange={cambiarCampo}
        />
        <CampoFormulario
          nombre="diasArriendo" etiqueta="Días de arriendo" tipo="number" min={1}
          formulario={formulario} onChange={cambiarCampo}
        />
        {!cargando && (!clientes.length || !vehiculos.length) && (
          <p className="text-muted small">Registra un conductor y un vehículo para crear un contrato.</p>
        )}
        <Button type="submit" variant="success" disabled={cargando || !clientes.length || !vehiculos.length}>
          Crear contrato
        </Button>
      </fieldset>
    </Form>
  );

  return (
    <>
      <AlertaError mensaje={error} onClose={() => setError('')} />
      <PanelGestion
        titulo="Contratos de arriendo" tituloFormulario="Nuevo contrato" tituloListado="Contratos registrados"
        formulario={form} cargando={cargando}
      >
        {arriendos.length === 0 ? <p className="text-muted mb-0">No hay contratos registrados.</p> : (
          <Table striped hover responsive className="mb-0 align-middle">
            <thead>
              <tr>
                <th scope="col">Conductor</th>
                <th scope="col">Patente</th>
                <th scope="col">Retiro</th>
                <th scope="col">Devolución</th>
                <th scope="col">Días</th>
                <th scope="col">Total</th>
                <th scope="col">Contrato</th>
              </tr>
            </thead>
            <tbody>
              {arriendos.map((arriendo) => (
                <tr key={arriendo.id}>
                  <td>{arriendo.cliente?.nombreCompleto ?? '—'}</td>
                  <td>{arriendo.vehiculo?.patente ?? '—'}</td>
                  <td>{arriendo.fechaInicio ?? '—'}</td>
                  <td>{arriendo.fechaFin ?? '—'}</td>
                  <td>{arriendo.diasArriendo}</td>
                  <td className="text-nowrap">{formatoMoneda(arriendo.montoTotal)}</td>
                  <td><Badge bg={arriendo.estado === 'ACTIVO' ? 'primary' : 'secondary'}>{arriendo.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </PanelGestion>
    </>
  );
}
