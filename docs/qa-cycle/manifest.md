# Manifiesto de Implementación de Automatización: Gestor de Tareas API (Prueba) / Tareas

## 1. Metadatos de la Implementación

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Módulo Automatizado** | Tareas (`/tasks`) |
| **Stack Tecnológico** | Playwright + TypeScript |
| **Origen del stack** | `entrada` (`DEC-21`) |
| **Fecha de Implementación** | 2026-12-22 |
| **Ingeniero QA Automation** | Senior QA Automation Architect |
| **Fuente de Diseño (RTM)** | `docs/qa-cycle/TRACE-MATRIX.md` |
| **Modo de Ejecución Objetivo** | Paralelo, 2 workers, sin reintentos y sin navegador |

---

## 2. Cobertura de Trazabilidad RTM (Casos Implementados)

| N pedidos | M entregados | X faltantes | Huérfanos |
| :---: | :---: | :---: | :---: |
| 22 | 22 | 0 | 0 |

`porcentaje_cobertura_rtm` = 100. N = M + X.

| Cierre | Valor |
| :--- | :--- |
| **Coincidencias del Paso 5** | 0 |
| **Datos de prueba obligatorios en No declarado** | 0 |
| **Listo para ejecución** | `true` |

El número entre paréntesis es la cantidad de variantes. Total: 45 pruebas para 22 casos.

| ID Caso | Nombre del Caso | Archivo de Prueba (Spec) | Page Objects / Clients Usados | Estado |
| :---: | :--- | :--- | :--- | :---: |
| `TC-001` | Crear una tarea con `title` y `status` válidos | `tests/api/crear-tarea.spec.ts` (2) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-002` | Crear una tarea con `title` en los límites válidos | `tests/api/crear-tarea.spec.ts` (2) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-003` | Rechazar la creación sin `title` | `tests/api/crear-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-004` | Rechazar un `title` fuera de los límites | `tests/api/crear-tarea.spec.ts` (2) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-005` | Rechazar un `title` que no es texto | `tests/api/crear-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-006` | Rechazar un `status` fuera del enum | `tests/api/crear-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-007` | Asignar `pending` cuando se omite `status` | `tests/api/crear-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-008` | Rechazar la creación sin un token válido | `tests/api/crear-tarea.spec.ts` (3) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-009` | Consultar una tarea propia | `tests/api/consultar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-010` | Responder `404` al consultar una tarea inexistente | `tests/api/consultar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-011` | Impedir la consulta de una tarea ajena | `tests/api/consultar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-012` | Rechazar la consulta sin un token válido | `tests/api/consultar-tarea.spec.ts` (3) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-013` | Rechazar la consulta con un `id` que no es entero | `tests/api/consultar-tarea.spec.ts` (2) | `TasksClient` | Implementado |
| `TC-014` | Eliminar una tarea propia | `tests/api/eliminar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-015` | Responder `404` al eliminar una tarea inexistente | `tests/api/eliminar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-016` | Impedir la eliminación de una tarea ajena | `tests/api/eliminar-tarea.spec.ts` (1) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-017` | Rechazar la eliminación sin un token válido | `tests/api/eliminar-tarea.spec.ts` (3) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-018` | Rechazar la eliminación con un `id` que no es entero | `tests/api/eliminar-tarea.spec.ts` (2) | `TasksClient` | Implementado |
| `TC-019` | Revisar el contenido de los errores `400` | `tests/api/contenido-errores.spec.ts` (3) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-020` | Revisar el contenido de los errores `401` | `tests/api/contenido-errores.spec.ts` (9) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-021` | Revisar el contenido de los errores `403` | `tests/api/contenido-errores.spec.ts` (2) | `TasksClient`, `GestorTareas` | Implementado |
| `TC-022` | Revisar el contenido de los errores `404` | `tests/api/contenido-errores.spec.ts` (2) | `TasksClient`, `GestorTareas` | Implementado |

IDs pedidos no entregados (X): ninguno.
IDs entregados que no están en la RTM (huérfanos): ninguno.

---

## 3. Inventario de Componentes y Archivos Creados

### 3.1. Clases de Abstracción (Page Objects / Clientes API)
- `src/api/tasks.client.ts`: operaciones de `/tasks`. Usa `fetch` de Node: el cliente HTTP de Playwright escribe la cabecera `Authorization` en el registro de sus errores, y `DEC-09` prohíbe tokens en logs.
- `src/api/contrato.ts`: valida los cuerpos contra los esquemas leídos de `docs/openapi.yaml`.

### 3.2. Suites de Pruebas (Test Specs)
- `tests/api/crear-tarea.spec.ts`: `TC-001` a `TC-008`.
- `tests/api/consultar-tarea.spec.ts`: `TC-009` a `TC-013`.
- `tests/api/eliminar-tarea.spec.ts`: `TC-014` a `TC-018`.
- `tests/api/contenido-errores.spec.ts`: `TC-019` a `TC-022`.

### 3.3. Fixtures y Soporte
- `src/fixtures/test.fixture.ts`: clientes por usuario y limpieza de tareas.
- `src/fixtures/tareas.ts`: preparación y limpieza de tareas. Una preparación fallida lanza un error que empieza por `BLOQUEADO`.
- `src/fixtures/entorno.ts`: variables de entorno. Rechaza un `BASE_URL` fuera del host autorizado o de la máquina local (`DEC-15`).
- `src/fixtures/datos.ts`: títulos únicos y de longitud exacta.
- `src/fixtures/contenido-error.ts`: control de contenido de la sección 3.3 del diseño.
- `src/fixtures/verificaciones.ts`: aserciones de código, contrato y error.

### 3.4. Configuración
- `package.json`, `package-lock.json`, `tsconfig.json`, `playwright.config.ts`, `.env.example` y `.gitignore` (excluye `.env`).
- Dependencias añadidas a Playwright y TypeScript: `yaml`, para leer el contrato y la configuración, y `ajv`, para validar los esquemas.

---

## 4. Validación Anti-Flakiness y Buenas Prácticas

- [x] Sin pausas estáticas.
- [x] Sin XPath absoluto ni clases dinámicas ofuscadas. No aplica: la suite no usa interfaz.
- [x] Sin credenciales ni URLs base en duro (`SCP-08`). Revisión sobre `src/`, `tests/` y los archivos de configuración. `package-lock.json` contiene solo URLs del registro de npm y queda fuera del conteo.
- [x] Selectores semánticos y resilientes. No aplica: la suite no usa interfaz.
- [x] Pruebas independientes y ejecutables en paralelo.
- [x] Datos parametrizados mediante variables de entorno y generadores sintéticos.
- [x] Sin `skip`, `fixme`, `fail` ni `only`.

**Ejecución:** la suite no se ejecutó (`DEC-21`). El estado de los casos en la API es `No declarado`.

**Actualización del 2026-12-22 (`qa-mantenimiento`, `DEC-28`):** cambiaron `contenido-error.ts`, `consultar-tarea.spec.ts` y `eliminar-tarea.spec.ts`. Siguen siendo 22 casos y 45 pruebas. Detalle en `mantenimiento-refactorizacion.md`.

**Comprobación adicional:** los módulos de `src/` se revisaron sin runner y sin red, con `fetch` simulado. No cuenta como ejecución de casos.
