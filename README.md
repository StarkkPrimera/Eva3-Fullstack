# Eva3 Fullstack · AndesDrive

**Equipo** — Vicente Durán, Joshua Orellana y Gabriel Pérez

| Carpeta | Contenido |
| --- | --- |
| [backend/](backend/) | Backend oficial AndesDrive con Spring Boot y SQLite. |
| [frontend/](frontend/) | Starter oficial React + Vite para la Sumativa N.º 3. |

## Arranque local

Desde la raíz, abra dos terminales. En la primera use un JDK 17 o compatible y Maven.

```powershell
Set-Location backend
mvn spring-boot:run
```

Spring Boot escucha en el puerto `8082` y genera `backend/andesdrive.db` al iniciar por primera vez.

En la segunda terminal, con Node.js 22 o superior, ejecute lo siguiente desde la raíz.

```powershell
Set-Location frontend
npm ci
npm run dev
```

Use la URL que indique Vite, normalmente [http://localhost:5173](http://localhost:5173).
