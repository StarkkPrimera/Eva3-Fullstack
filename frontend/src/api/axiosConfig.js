import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8082/api/v1',
  timeout: 10000,
  headers: { Accept: 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const datos = error.response?.data;
    if (datos?.detalles) {
      error.message = Object.values(datos.detalles).join(' ');
    } else if (datos?.mensaje) {
      error.message = datos.mensaje;
    } else if (!error.response) {
      error.message = 'No se pudo conectar con AndesDrive. Revisa que Spring Boot esté ejecutándose en el puerto 8082.';
    } else {
      error.message = 'AndesDrive no pudo completar la operación.';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
