import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { arriendoService, clienteService, vehiculoService } from '../api/entidadService';
import ArriendosPage from '../pages/ArriendosPage';

vi.mock('../api/entidadService', () => ({
  arriendoService: { listar: vi.fn(), crear: vi.fn() },
  clienteService: { listar: vi.fn() },
  vehiculoService: { listar: vi.fn() },
}));

const cliente = { id: 4, nombreCompleto: 'Ana Silva' };
const vehiculo = { id: 2, patente: 'SX-KL-42', marca: 'Subaru', modelo: 'Crosstrek', estado: 'DISPONIBLE' };

async function seleccionarContrato(user) {
  await screen.findByRole('option', { name: cliente.nombreCompleto });
  await user.selectOptions(screen.getByLabelText('Conductor'), '4');
  await user.selectOptions(screen.getByLabelText('Vehículo'), '2');
}

describe('CU-04 · Contratos de arriendo', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    arriendoService.listar.mockResolvedValue([]);
    clienteService.listar.mockResolvedValue([cliente]);
    vehiculoService.listar.mockResolvedValue([vehiculo]);
  });

  it('muestra el total del servidor y cambia inmediatamente el estado de la opción', async () => {
    const vehiculoArrendado = { ...vehiculo, estado: 'ARRENDADO' };
    arriendoService.crear.mockResolvedValue({
      id: 5, cliente, vehiculo: vehiculoArrendado, diasArriendo: 3, montoTotal: 180000, estado: 'ACTIVO',
      fechaInicio: '2026-12-04', fechaFin: '2026-12-07',
    });
    const user = userEvent.setup();
    render(<ArriendosPage />);
    await seleccionarContrato(user);
    fireEvent.change(screen.getByLabelText('Fecha de retiro'), { target: { value: '2026-12-04' } });
    await user.clear(screen.getByLabelText('Días de arriendo'));
    await user.type(screen.getByLabelText('Días de arriendo'), '3');
    await user.click(screen.getByRole('button', { name: 'Crear contrato' }));

    expect(arriendoService.crear).toHaveBeenCalledWith({
      cliente: { id: 4 }, vehiculo: { id: 2 }, diasArriendo: 3, fechaInicio: '2026-12-04', fechaFin: '2026-12-07',
    });
    expect(await screen.findByRole('cell', { name: '$180.000' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /ARRENDADO/ })).toHaveValue('2');
  });

  it('muestra el mensaje de negocio de HTTP 400 para un vehículo ocupado', async () => {
    const mensaje = 'El vehículo con patente SX-KL-42 no está disponible para arriendo (Estado actual: ARRENDADO)';
    vehiculoService.listar.mockResolvedValue([{ ...vehiculo, estado: 'ARRENDADO' }]);
    arriendoService.crear.mockRejectedValue(Object.assign(new Error(mensaje), { response: { status: 400 } }));
    const user = userEvent.setup();
    render(<ArriendosPage />);
    await seleccionarContrato(user);
    await user.click(screen.getByRole('button', { name: 'Crear contrato' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(mensaje);
    expect(screen.queryByRole('cell', { name: 'ACTIVO' })).not.toBeInTheDocument();
  });
});
