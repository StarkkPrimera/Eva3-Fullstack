import { useEffect, useState } from 'react';
import { Button, Form, Table } from 'react-bootstrap';
import { sucursalService, vehiculoService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import CampoFormulario from '../components/CampoFormulario';
import EstadoVehiculo from '../components/EstadoVehiculo';
import PanelGestion from '../components/PanelGestion';
import { formatoMoneda } from '../utils/formato';

const formularioInicial = { patente: '', marca: '', modelo: '', anio: '', tarifaDiaria: '', sucursalId: '' };

export default function VehiculosPage() {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [vehiculos, setVehiculos] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    Promise.all([vehiculoService.listar(), sucursalService.listar()])
      .then(([flota, sedes]) => {
        if (!activo) return;
        setVehiculos(flota);
        setSucursales(sedes);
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
      const creado = await vehiculoService.crear({
        patente: formulario.patente,
        marca: formulario.marca,
        modelo: formulario.modelo,
        anio: Number(formulario.anio),
        tarifaDiaria: Number(formulario.tarifaDiaria),
        sucursal: { id: Number(formulario.sucursalId) },
      });
      setVehiculos((actuales) => [...actuales, creado]);
      setFormulario(formularioInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  const form = (
    <Form onSubmit={guardar}>
      <fieldset disabled={guardando}>
        <CampoFormulario nombre="patente" etiqueta="Patente" formulario={formulario} onChange={cambiarCampo} />
        <CampoFormulario nombre="marca" etiqueta="Marca" formulario={formulario} onChange={cambiarCampo} />
        <CampoFormulario nombre="modelo" etiqueta="Modelo" formulario={formulario} onChange={cambiarCampo} />
        <CampoFormulario nombre="anio" etiqueta="Año" tipo="number" min={2018} formulario={formulario} onChange={cambiarCampo} />
        <CampoFormulario
          nombre="tarifaDiaria" etiqueta="Tarifa diaria (CLP)" tipo="number" min={10000} step="any"
          formulario={formulario} onChange={cambiarCampo}
        />
        <Form.Group className="mb-3" controlId="sucursalId">
          <Form.Label>Sucursal</Form.Label>
          <Form.Select name="sucursalId" value={formulario.sucursalId} onChange={cambiarCampo} required>
            <option value="">Selecciona una sucursal</option>
            {sucursales.map((sucursal) => <option key={sucursal.id} value={sucursal.id}>{sucursal.nombre}</option>)}
          </Form.Select>
          {!cargando && sucursales.length === 0 && <Form.Text>Agrega una sucursal para registrar vehículos.</Form.Text>}
        </Form.Group>
        <Button type="submit" variant="success" disabled={cargando || sucursales.length === 0}>Registrar vehículo</Button>
      </fieldset>
    </Form>
  );

  return (
    <>
      <AlertaError mensaje={error} onClose={() => setError('')} />
      <PanelGestion
        titulo="Flota vehicular" tituloFormulario="Nuevo vehículo" tituloListado="Vehículos registrados"
        formulario={form} cargando={cargando}
      >
        {vehiculos.length === 0 ? <p className="text-muted mb-0">No hay vehículos registrados.</p> : (
          <Table striped hover responsive className="mb-0 align-middle">
            <thead>
              <tr>
                <th scope="col">Patente</th>
                <th scope="col">Vehículo</th>
                <th scope="col">Año</th>
                <th scope="col">Tarifa diaria</th>
                <th scope="col">Sucursal</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {vehiculos.map((vehiculo) => (
                <tr key={vehiculo.id}>
                  <td>{vehiculo.patente}</td>
                  <td>{vehiculo.marca} {vehiculo.modelo}</td>
                  <td>{vehiculo.anio}</td>
                  <td>{formatoMoneda(vehiculo.tarifaDiaria)}</td>
                  <td>{vehiculo.sucursal?.nombre ?? '—'}</td>
                  <td><EstadoVehiculo estado={vehiculo.estado} /></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </PanelGestion>
    </>
  );
}
