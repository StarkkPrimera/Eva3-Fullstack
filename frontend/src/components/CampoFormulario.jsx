import { Form } from 'react-bootstrap';

export default function CampoFormulario({ nombre, etiqueta, formulario, onChange, tipo = 'text', ...opciones }) {
  return (
    <Form.Group className="mb-3" controlId={nombre}>
      <Form.Label>{etiqueta}</Form.Label>
      <Form.Control
        type={tipo}
        name={nombre}
        value={formulario[nombre]}
        onChange={onChange}
        required
        {...opciones}
      />
    </Form.Group>
  );
}
