# Evaluación 3 - Bases de Datos No Estructuradas

Proyecto basado en la estructura del profe (Usuario-País), agregando:
- Campos nuevos a Usuario: rut, correo, telefono, fechaRegistro y activo
- Nuevo objeto Inmueble relacionado con Usuario (1:N)
- Endpoints POST y GET para inmuebles, con $lookup hacia usuarios

Para correrlo:
1. npm install en backend
2. Cargar paises.js y comunas_chile.js en Mongo
3. node server.js
4. Abrir frontend/inicio.html con Live Server