# AndesDrive · Sumativa N.º 3 Fullstack

**Mundo asignado** — Mundo B, AndesDrive

**Integrantes** — Vicente Durán, Joshua Orellana y Gabriel Pérez

Este repositorio reúne el backend oficial en `backend/` y el frontend del equipo en `frontend/`. La aplicación administra sucursales, conductores, vehículos y contratos de arriendo. Partimos del starter `react-frontend-base` en React + Vite e integramos la API oficial de Spring Boot. React Router DOM organiza la navegación y React-Bootstrap presenta los formularios, tablas, indicadores de carga y alertas. Axios centraliza las llamadas REST y los mensajes de error.

## Cómo ejecutar la entrega

### 1. Iniciar Spring Boot y SQLite

Abra una terminal en la raíz del repositorio con un JDK 17 o compatible y Maven disponibles. Entre a `backend/`, donde se encuentra el archivo XML `pom.xml`, e inicie Spring Boot.

```powershell
Set-Location backend
mvn spring-boot:run
```

Deje esta terminal abierta. Spring Boot inicia en el **puerto `8082`**. Con la conexión `jdbc:sqlite:andesdrive.db` crea o abre **`andesdrive.db`** en esa carpeta. Hibernate prepara las tablas y `DataLoader` añade los datos de ejemplo cuando la base es nueva. SQLite se ejecuta dentro del backend. [Comprobar la API de sucursales](http://localhost:8082/api/v1/sucursales) · [Swagger UI](http://localhost:8082/swagger-ui/index.html)

### 2. Iniciar el frontend

Con Node.js 22 o superior, abra otra terminal en la raíz. Ejecute los comandos desde `frontend/`, donde se encuentra `package.json`.

```powershell
Set-Location frontend
npm ci
npm run dev
```

Abra la URL indicada por Vite. El script `npm run dev` levanta la interfaz y el paso anterior prepara SQLite. Axios usa `http://localhost:8082/api/v1` de forma predeterminada. Para una API instalada en otra dirección, establezca `VITE_API_URL` con la URL base completa en `.env.local` y reinicie Vite. [Frontend local habitual](http://localhost:5173)

## Casos de uso implementados

| Caso | Vista | Implementación |
| --- | --- | --- |
| CU-01 · Sucursales | `/sucursales` | Listar, crear y eliminar sucursales. |
| CU-02 · Conductores | `/clientes` | Listar, registrar un conductor con su licencia y eliminarlo. |
| CU-03 · Flota vehicular | `/vehiculos` | Listar vehículos con sucursal y estado, y registrar un vehículo asignando su sucursal en un desplegable. |
| CU-04 · Contratos de arriendo | `/arriendos` | Listar y crear contratos, mostrar el monto calculado, reflejar el estado `ARRENDADO` y presentar la alerta HTTP 400 cuando el vehículo está ocupado. |

Las rutas de React están en [App.jsx](frontend/src/App.jsx). La [configuración de Axios](frontend/src/api/axiosConfig.js) traduce las respuestas de error y los [servicios REST](frontend/src/api/entidadService.js) exponen las operaciones a las vistas. En contratos, el backend calcula el total como tarifa diaria multiplicada por los días y retorna el vehículo actualizado. La interfaz usa esa respuesta para reflejar el estado de inmediato.

## Verificación

Desde la carpeta `frontend/`, ejecute las pruebas y la compilación.

```powershell
npm test
npm run build
```

Se verificaron **9 pruebas en 4 suites** con Vitest y Testing Library. Las pruebas simulan los servicios mediante `vi.mock()`. Los cuatro módulos también se probaron en el navegador contra la API real, incluida la respuesta HTTP 400 del arriendo.

Para reproducir el CU-04, abra **Arriendos** y seleccione un conductor y un vehículo disponible. En la base inicial, la patente **`SX-KL-42`** tiene una tarifa de **$60.000 por día**. Un arriendo de **3 días** debe mostrar **$180.000** y el estado **ARRENDADO**. Intente crear otro contrato con ese mismo vehículo para ver la alerta. En **Flota vehicular** se puede comprobar el estado guardado.

## Checklist de la Evaluación 3

### Código fuente · 50 %

- [x] Frontend basado en el starter React + Vite e integrado con el backend oficial de AndesDrive.
- [x] Navegación SPA desde Inicio hacia los cuatro módulos mediante React Router DOM.
- [x] Consumo REST mediante una instancia Axios en `frontend/src/api/axiosConfig.js`.
- [x] Formularios, tablas responsivas, spinners y alertas en React-Bootstrap.
- [x] CU-01 con listado, alta y eliminación de sucursales.
- [x] CU-02 con listado, registro con licencia y eliminación de conductores.
- [x] CU-03 con registro de vehículos mediante `Form.Select` y envío de la relación `sucursal: { id }`.
- [x] CU-04 con conductor y vehículo seleccionados, total calculado por el backend, estado actualizado y alerta controlada al recibir un HTTP 400.
- [x] Cuatro archivos `.test.jsx` en verde con `npm test`, uno por caso de uso.
- [x] README del frontend con integrantes y mundo asignado. El ZIP de entrega se prepara desde `frontend/` y excluye `node_modules`.
- [ ] Subida del ZIP en la plataforma dentro del plazo de clase.

### Video de exposición · 50 %

La pauta indica un video de **6 a 10 minutos**, con participación identificable de todo el equipo. La grabación debe cubrir los siguientes cinco hitos.

1. Arquitectura y navegación SPA mediante React Router, con explicación de `useState` y `useEffect`.
2. Consumo de la API mediante Axios, mostrando la configuración y el envío del JSON.
3. Creación del arriendo y cambio de estado del vehículo en la interfaz.
4. Segundo intento con un vehículo ocupado y alerta visible de HTTP 400.
5. Ejecución de `npm test`, cuatro suites en verde y explicación de `vi.mock()`.

- [ ] Enlace del video enviado y permisos de visualización comprobados.
