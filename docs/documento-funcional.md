# Documento Funcional — Gestor de Tareas API (Prueba)

## 1. Propósito
API interna ficticia para gestionar tareas por usuario autenticado.

## 2. Reglas de negocio
- **RN-01 (Crear tarea):** Todo usuario autenticado puede crear una tarea enviando un `title` obligatorio (texto de 3 a 80 caracteres) y un `status` opcional (`pending` o `done`). Si la creación es exitosa, responde `201`.
- **RN-02 (Consultar tarea por ID):** Al consultar `GET /tasks/{id}`, si la tarea existe y pertenece al usuario, responde `200`. Si la tarea **no existe**, el sistema debe responder `404`.
- **RN-03 (Eliminar tarea):** El usuario puede eliminar una tarea propia mediante `DELETE /tasks/{id}`, recibiendo `204` si se elimina correctamente.

## 3. Reglas de seguridad
- **RS-01 (Autenticación):** Todas las operaciones requieren token Bearer válido. Si falta el token o es inválido/vencido, responder `401`.
- **RS-02 (Autorización):** Un usuario no puede leer ni modificar tareas de otro usuario. En ese caso, responder `403`.
- **RS-03 (Exposición de datos):** Ninguna respuesta de error (`4xx`/`5xx`) debe exponer trazas internas ni datos de otros usuarios.
