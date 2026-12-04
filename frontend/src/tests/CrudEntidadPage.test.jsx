import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sucursalService } from '../api/entidadService';
import CrudEntidadPage from '../pages/CrudEntidadPage';

vi.mock('../api/entidadService', () => ({
  sucursalService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
}));

const sucursal = { id: 1, nombre: 'Sede Central', ciudad: 'Santiago', direccion: 'Av. Alameda 100', telefono: '222222222' };

async function ingresarSucursal(user) {
  await user.type(screen.getByLabelText('Nombre'), sucursal.nombre);
  await user.type(screen.getByLabelText('Ciudad'), sucursal.ciudad);
  await user.type(screen.getByLabelText('Dirección'), sucursal.direccion);
  await user.type(screen.getByLabelText('Teléfono'), sucursal.telefono);
}

describe('CU-01 · Sucursales', () => {
  beforeEach(() => vi.resetAllMocks());

  it('carga las sucursales y quita la que la API confirma como eliminada', async () => {
    sucursalService.listar.mockResolvedValue([sucursal]);
    sucursalService.eliminar.mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<CrudEntidadPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando registros');
    expect(await screen.findByRole('cell', { name: sucursal.nombre })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Eliminar' }));

    expect(sucursalService.eliminar).toHaveBeenCalledWith(sucursal.id);
    await waitFor(() => expect(screen.queryByRole('cell', { name: sucursal.nombre })).not.toBeInTheDocument());
  });

  it('envía el formulario y muestra la sucursal creada', async () => {
    sucursalService.listar.mockResolvedValue([]);
    sucursalService.crear.mockResolvedValue(sucursal);
    const user = userEvent.setup();
    render(<CrudEntidadPage />);
    await ingresarSucursal(user);
    await user.click(screen.getByRole('button', { name: 'Guardar registro' }));

    expect(sucursalService.crear).toHaveBeenCalledWith({
      nombre: sucursal.nombre, ciudad: sucursal.ciudad, direccion: sucursal.direccion, telefono: sucursal.telefono,
    });
    expect(await screen.findByRole('cell', { name: sucursal.nombre })).toBeInTheDocument();
  });

  it('muestra la alerta cuando el servidor rechaza el alta', async () => {
    sucursalService.listar.mockResolvedValue([]);
    sucursalService.crear.mockRejectedValue(new Error('Ya existe una sucursal con ese nombre.'));
    const user = userEvent.setup();
    render(<CrudEntidadPage />);
    await ingresarSucursal(user);
    await user.click(screen.getByRole('button', { name: 'Guardar registro' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe una sucursal con ese nombre.');
    expect(screen.getByLabelText('Nombre')).toHaveValue(sucursal.nombre);
  });
});
