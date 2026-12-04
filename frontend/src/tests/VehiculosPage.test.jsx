import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sucursalService, vehiculoService } from '../api/entidadService';
import VehiculosPage from '../pages/VehiculosPage';

vi.mock('../api/entidadService', () => ({
  sucursalService: { listar: vi.fn() },
  vehiculoService: { listar: vi.fn(), crear: vi.fn() },
}));

const sucursal = { id: 7, nombre: 'Aeropuerto' };
const flota = {
  id: 1,
  patente: 'TR-MN-19',
  marca: 'Hyundai',
  modelo: 'Tucson',
  anio: 2024,
  tarifaDiaria: 52000,
  estado: 'ARRENDADO',
  sucursal,
};

describe('CU-03 · Flota vehicular', () => {
  beforeEach(() => vi.resetAllMocks());

  it('muestra la sucursal y el estado que entrega la API', async () => {
    sucursalService.listar.mockResolvedValue([sucursal]);
    vehiculoService.listar.mockResolvedValue([flota]);
    render(<VehiculosPage />);

    expect(await screen.findByRole('cell', { name: 'ARRENDADO' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: sucursal.nombre })).toBeInTheDocument();
  });

  it('crea el vehículo con la sucursal como objeto anidado', async () => {
    sucursalService.listar.mockResolvedValue([sucursal]);
    vehiculoService.listar.mockResolvedValue([]);
    vehiculoService.crear.mockResolvedValue({
      ...flota, patente: 'RT-XY-89', marca: 'Toyota', modelo: 'RAV4', anio: 2025, tarifaDiaria: 55000, estado: 'DISPONIBLE',
    });

    const user = userEvent.setup();
    render(<VehiculosPage />);
    await screen.findByRole('option', { name: sucursal.nombre });
    await user.type(screen.getByLabelText('Patente'), 'RT-XY-89');
    await user.type(screen.getByLabelText('Marca'), 'Toyota');
    await user.type(screen.getByLabelText('Modelo'), 'RAV4');
    await user.type(screen.getByLabelText('Año'), '2025');
    await user.type(screen.getByLabelText('Tarifa diaria (CLP)'), '55000');
    await user.selectOptions(screen.getByLabelText('Sucursal'), '7');
    await user.click(screen.getByRole('button', { name: 'Registrar vehículo' }));

    expect(vehiculoService.crear).toHaveBeenCalledWith({
      patente: 'RT-XY-89', marca: 'Toyota', modelo: 'RAV4', anio: 2025, tarifaDiaria: 55000, sucursal: { id: 7 },
    });
    expect(await screen.findByRole('cell', { name: 'DISPONIBLE' })).toBeInTheDocument();
  });
});
