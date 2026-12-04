import { useEffect, useState } from 'react';
import { Button, Form, Table } from 'react-bootstrap';
import AlertaError from '../components/AlertaError';
import CampoFormulario from '../components/CampoFormulario';
import PanelGestion from '../components/PanelGestion';

export default function MantenedorPage({ servicio, campos, titulo, tituloFormulario, tituloListado }) {
  const formularioInicial = Object.fromEntries(campos.map(({ nombre }) => [nombre, '']));
  const [formulario, setFormulario] = useState(formularioInicial);
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    servicio.listar()
      .then((datos) => { if (activo) setItems(datos); })
      .catch((err) => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });

    return () => { activo = false; };
  }, [servicio]);

  function cambiarCampo({ target }) {
    const { name, value } = target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function guardar(evento) {
    evento.preventDefault();
    setGuardando(true);
    setError('');
    try {
      const creado = await servicio.crear(formulario);
      setItems((actuales) => [...actuales, creado]);
      setFormulario(formularioInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar(id) {
    setGuardando(true);
    setError('');
    try {
      await servicio.eliminar(id);
      setItems((actuales) => actuales.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  const form = (
    <Form onSubmit={guardar}>
      <fieldset disabled={guardando}>
        {campos.map((campo) => (
          <CampoFormulario key={campo.nombre} {...campo} formulario={formulario} onChange={cambiarCampo} />
        ))}
        <Button type="submit" variant="success" disabled={cargando}>Guardar registro</Button>
      </fieldset>
    </Form>
  );

  return (
    <>
      <AlertaError mensaje={error} onClose={() => setError('')} />
      <PanelGestion
        titulo={titulo}
        tituloFormulario={tituloFormulario}
        tituloListado={tituloListado}
        formulario={form}
        cargando={cargando}
      >
        {items.length === 0 ? <p className="text-muted mb-0">No hay registros disponibles.</p> : (
          <Table striped hover responsive className="mb-0 align-middle">
            <thead>
              <tr>
                {campos.map(({ nombre, etiqueta }) => <th key={nombre} scope="col">{etiqueta}</th>)}
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  {campos.map(({ nombre }) => <td key={nombre}>{item[nombre]}</td>)}
                  <td>
                    <Button variant="outline-danger" size="sm" disabled={guardando} onClick={() => eliminar(item.id)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </PanelGestion>
    </>
  );
}
