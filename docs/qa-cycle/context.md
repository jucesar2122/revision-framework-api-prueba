# Contexto del Proyecto: Gestor de Tareas API (Prueba)

## Resumen
- **Proyecto (`project.name`):** Gestor de Tareas API (Prueba)
- **Ruta:** `C:\Users\PC 2026\projects\Revision Framework API`
- **URL (`project.target_url`):** `https://api-prueba.local`
- **Stack (`project.stack`):** `api-rest`
- **Dominio:** API interna ficticia para gestionar tareas por usuario autenticado (`docs/documento-funcional.md`, sección 1).
- **Actores:** usuario autenticado. Otros actores: `No declarado`.
- **Vocabulario:** tarea, `title`, `status` (`pending`, `done`), token Bearer.
- **Fecha de lectura:** 2026-12-22

## Arquitectura y módulos
El repositorio contiene configuración, documentación y código de pruebas. No contiene código de producto.

| Ruta | Contenido |
| :--- | :--- |
| `.agent/cycle.config.yaml` | Configuración del ciclo: `project`, `api` y `security` |
| `docs/documento-funcional.md` | Reglas `RN-01` a `RN-03` y `RS-01` a `RS-03` |
| `docs/openapi.yaml` | Contrato de API |
| `src/`, `tests/api/` | Clientes, fixtures y pruebas |
| `simulador/` | Simulador local para probar la suite. No es la API real |
| `mutantes/` | Copias del simulador con defectos intencionales (`DEC-23`, `DEC-29`). Solo miden detección |

- **`project.test_dir`:** `tests/api`.
- **`project.pattern` y `project.pages_dir`:** `No declarado`.
- **Arquitectura interna de la API:** `No declarado`.

## Tecnología y versiones
- **Stack de pruebas:** `api-rest`, con Playwright + TypeScript (`DEC-21`). Versiones en `package.json`.
- **Tecnología del servicio:** `No declarado`.
- **Especificación del contrato:** OpenAPI `3.0.3`.

## Contratos
- **Ruta (`api.contract_path`):** `docs/openapi.yaml`, legible.
- **Formato (`api.contract_format`):** `openapi-3`. El archivo declara `openapi: 3.0.3`.
- **Versión (`info.version`):** `1.0.0`. Coincide con `api.contract_version`: `1.0.0`.
- **`api.validation_required`:** `true`

| Operación del contrato | Respuestas declaradas |
| :--- | :--- |
| `POST /tasks` | `201`, `400`, `401` |
| `GET /tasks/{id}` | `200`, `400`, `401`, `403`, `404` |
| `DELETE /tasks/{id}` | `204`, `400`, `401`, `403`, `404` |

El contrato no contiene otras operaciones. Se actualizó el 2026-12-22 por `DEC-01`, `DEC-12`, `DEC-13` y `DEC-14` de `registro-decisiones.md`.

**Seguridad declarada en la configuración:**
- `security.validation_required`: `true`
- `security.authorized_scope`: Entorno local de prueba — endpoints /tasks
- `security.authorized_by`: Julio Delamar
- `security.auth_scheme`: `bearer`. El contrato declara `bearerAuth` (`type: http`, `scheme: bearer`).

## Módulos de datos
Esquema `Task` del contrato, con `id`, `title` y `status` obligatorios:

| Campo | Tipo | Restricción declarada |
| :--- | :--- | :--- |
| `id` | integer | — |
| `title` | string | En `POST /tasks`: obligatorio, de 3 a 80 caracteres |
| `status` | string | `pending` o `done`. En `POST /tasks`: opcional, con `pending` por defecto |

Esquema del cuerpo de los errores: `No declarado`.

## Estándares y convenciones del código
No declarado

## Riesgos, supuestos y limitaciones
- Usuarios y tokens de prueba: sintéticos de laboratorio, por variables de entorno (`DEC-09`). Nombres: `API_TOKEN_USER_A`, `API_TOKEN_USER_B`, `API_TOKEN_INVALID` y `API_TOKEN_EXPIRED`. URL: `BASE_URL` (`DEC-21`).
- `https://api-prueba.local` está autorizado solo como entorno local o simulado de prueba, sin envío real (`DEC-15`).
- Prioridad: crear, consultar y eliminar en `Must`; errores en `Should` (`DEC-16`).
- `cycle.config.yaml` no contiene los bloques `pipeline`, `gates`, `execution` ni `artifacts`. Las etapas de esta corrida son las que pidió el usuario y los artefactos se escriben en `docs/qa-cycle/`.
- No se enviaron peticiones a `https://api-prueba.local`. Su disponibilidad queda `No declarado`. La suite corre contra el simulador local (`DEC-22`).
- La raíz contiene dos copias idénticas de la configuración: `gemini-code-1797971497831.yaml` y `gemini-code-1797971631834.yaml`. El ciclo usa solo `.agent/cycle.config.yaml`.
