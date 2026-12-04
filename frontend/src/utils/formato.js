const monedaCLP = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });

export function formatoMoneda(monto) {
  return monedaCLP.format(monto);
}
