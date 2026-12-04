import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clienteService } from '../api/entidadService';
import ClientesPage from '../pages/ClientesPage';

vi.mock('../api/entidadService', () => ({
  clienteService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
}));

const conductor = {
  nombreCompleto: 'Ana Silva',
  licenciaConducir: 'CL-902134',
  email: 'ana@example.com',
  telefono: '+56912345678',
};

describe('CU-02 · Conductores', () => {
  beforeEach(() => vi.resetAllMocks());

  it('registra al conductor con su licencia y lo muestra en la tabla', async () => {
    clienteService.listar.mockResolvedValue([]);
    clienteService.crear.mockResolvedValue({ id: 3, ...conductor });
    const user = userEvent.setup();
    render(<ClientesPage />);

    await user.type(screen.getByLabelText('Nombre completo'), conductor.nombreCompleto);
    await user.type(screen.getByLabelText('Licencia de conducir'), conductor.licenciaConducir);
    await user.type(screen.getByLabelText('Correo electrónico'), conductor.email);
    await user.type(screen.getByLabelText('Teléfono'), conductor.telefono);
    await user.click(screen.getByRole('button', { name: 'Guardar registro' }));

    expect(clienteService.crear).toHaveBeenCalledWith(conductor);
    expect(await screen.findByRole('cell', { name: conductor.licenciaConducir })).toBeInTheDocument();
  });

  it('elimina al conductor que aparece en la tabla', async () => {
    clienteService.listar.mockResolvedValue([{ id: 3, ...conductor }]);
    clienteService.eliminar.mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<ClientesPage />);

    expect(await screen.findByRole('cell', { name: conductor.nombreCompleto })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Eliminar' }));

    expect(clienteService.eliminar).toHaveBeenCalledWith(3);
    await waitFor(() => expect(screen.queryByRole('cell', { name: conductor.nombreCompleto })).not.toBeInTheDocument());
  });
});
