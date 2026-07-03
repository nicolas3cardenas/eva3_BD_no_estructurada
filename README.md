# Evaluación Unidad 3 - Búsqueda avanzada con MongoDB

Proyecto basado en la estructura vista en clases (Usuario - País), modificado para la evaluación N°3.

## Cambios realizados

- Se actualizó el objeto **Usuario** agregando los campos `rut`, `correo`, `telefono`, `fechaRegistro` (automático) y `activo` (por defecto `true`).
- Se creó la colección y el modelo **Inmueble**, relacionado 1:N con Usuario.
- Se agregaron los endpoints `POST /guardarInmueble` y `GET /listadoInmuebles` (este último con `$lookup` hacia `usuarios`).
- Se agregaron las vistas `formularioInmueble.html` y `listadoInmuebles.html`.

## Instalación

1. Instalar Node.js.
2. Dentro de la carpeta `backend`, ejecutar:
   ```
   npm install
   ```
3. Cargar las colecciones base en MongoDB (usando `mongosh` o la extensión de MongoDB en VSCode):
   - `backend/data/paises.js`
   - `backend/data/comunas_chile.js`
4. Levantar el servidor:
   ```
   node server.js
   ```
5. Abrir `frontend/inicio.html` con Live Server (o el servidor estático de tu preferencia).

## Endpoints

| Método | Ruta               | Descripción                                   |
|--------|---------------------|------------------------------------------------|
| POST   | /guardarUsuario     | Registra un usuario                             |
| GET    | /listadoUsuarios    | Lista usuarios con su nacionalidad ($lookup)    |
| GET    | /listadoPaises      | Lista países (para el select del formulario)    |
| GET    | /listadoComunas     | Lista comunas (para el select del formulario)   |
| POST   | /guardarInmueble    | Registra un inmueble asociado a un usuario      |
| GET    | /listadoInmuebles   | Lista inmuebles con los datos del usuario dueño |
