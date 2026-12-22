# Plan de Pruebas y Especificación de Pruebas: Gestor de Tareas API (Prueba) / Tareas

## 1. Metadatos y Control del Documento
| Atributo | Detalle |
| :--- | :--- |
| **Identificador del Documento** | `TP-GTAREAS-TASKS-V1.0` |
| **Nombre del Proyecto / Producto** | Gestor de Tareas API (Prueba) |
| **Módulo / Funcionalidad / Épica** | Tareas (`/tasks`) |
| **Bases de Prueba (Test Basis)** | `backlog-refinado.md`, `docs/documento-funcional.md`, `docs/openapi.yaml` (`openapi-3`, versión `1.0.0`), `registro-decisiones.md`. Documentación visual: `No declarado`; sin impacto, porque el alcance es solo API |
| **Informe de Gaps y Riesgos Previo** | `informe-analisis.md`. Compuerta: `QG-GTAREAS-TASKS-V1.3`, `PASS` |
| **Reglas transversales (`rules/AGENTS.md`)** | Cargadas |
| **Versión / Estado** | `APROBADO` |
| **Fecha de Diseño** | 2026-12-22 |
| **Autor (QA Engineer)** | Agente QA (qa-diseno) |

## 2. Alcance, Objetivos y Límites de la Prueba
### 2.1. Objetivo General de la Campaña
> Comprobar que crear, consultar y eliminar tareas cumple las reglas `RN-01` a `RN-03` y `RS-01` a `RS-03` y el contrato OpenAPI, sin exponer datos internos ni de otros usuarios en los errores.

### 2.2. Alcance Incluido (In-Scope)
- **Flujos Principales (Happy Paths):** crear, consultar y eliminar una tarea propia.
- **Flujos Alternativos y Excepciones:** tarea inexistente, tarea ajena, falta de token válido y `id` con formato inválido.
- **Validaciones de Integridad y Datos:** `title` obligatorio de 3 a 80 caracteres, enum y valor por defecto de `status`, esquema `Task`, y contenido de los errores.
- **Niveles / Componentes Cubiertos:** integración de API sobre `POST /tasks`, `GET /tasks/{id}` y `DELETE /tasks/{id}`, dentro de `authorized_scope`.

### 2.3. Exclusiones Explícitas (Out-of-Scope)
- **Funcionalidades / Flujos Excluidos:** edición de tareas e interfaz de usuario (`OOS-05`, `OOS-06`).
- **Tipos de Prueba Fuera de Alcance:** pentesting, fuerza bruta, denegación de servicio, rendimiento y carga (`OOS-01` a `OOS-04`).
- **Situaciones sin resultado declarado, sin caso diseñado:**
  - Provocar una respuesta `5xx`: ninguna fuente declara cómo ocurre. Si aparece durante cualquier caso, el caso falla y se le aplica el control de contenido de la sección 3.3.
  - `title` formado solo por espacios, o con código o SQL dentro de los límites de longitud: ninguna fuente fija su tratamiento.
  - Peticiones con dos errores a la vez, como un token vencido y un `id` inválido: ninguna fuente fija cuál se informa primero. Cada caso negativo contiene un solo error.
- **Secretos en el código (`SCP-08`):** es una revisión del código de pruebas, que todavía no existe. Queda como control de `qa-implementacion`, sin `TC-XXX`.

### 2.4. Criterios de Entrada y Criterios de Salida (Entry & Exit Criteria)
| Criterio | Condiciones Requeridas |
| :--- | :--- |
| **Criterios de Entrada** | 1. Bases de prueba revisadas.<br>2. Casos de prueba trazados y aprobados por una persona.<br>3. Entorno local o simulado disponible y Smoke Test superado. Estado actual: `No declarado`, sin envío real (`DEC-15`).<br>4. Credenciales sintéticas cargadas por variables de entorno (`DEC-09`). |
| **Criterios de Salida** | 1. 100% de casos `Must` en estado `Passed`.<br>2. Mínimo 95% de casos `Should` en estado `Passed`.<br>3. 0 defectos Bloqueantes o Críticos abiertos.<br>4. 100% de trazabilidad en RTM. |

## 3. Estrategia y Técnicas Formales de Diseño de Pruebas (ISTQB)
### 3.1. Pirámide y Niveles de Prueba
| Nivel de Prueba | Tipo de Prueba | Objeto de Prueba | Enfoque de Validación |
| :--- | :--- | :--- | :--- |
| Integración de API | Funcional y contrato | `POST /tasks`, `GET /tasks/{id}`, `DELETE /tasks/{id}` | Código, `content-type`, cuerpo, tipos, campos obligatorios y enum que declara el contrato |
| Integración de API | Controles básicos de seguridad | Las mismas operaciones | Token ausente, inválido o vencido; recurso ajeno; contenido de los errores |

### 3.2. Técnicas de Diseño de Caja Negra Aplicadas
| Elemento / Campo / Regla | Técnica Formal ISTQB | Clases de Equivalencia / Fronteras / Reglas Diseñadas |
| :--- | :--- | :--- |
| `title` | EP + BVA | **Válidas:** texto de 3 a 80 caracteres<br>**Fronteras:** 2, 3, 80 y 81<br>**Inválidas:** ausente, numérico |
| `status` | EP | **Válidas:** `pending`, `done`, omitido (`pending` por defecto)<br>**Inválidas:** `archived` |
| `id` | EP | **Válidas:** entero de una tarea existente<br>**Inválidas:** `abc`, `1.5` |
| Token Bearer | EP | **Válidas:** token vigente del Usuario A o del Usuario B<br>**Inválidas:** ausente, inválido, vencido |
| Acceso a la tarea (`RS-02`) | Decision Table | Token válido y tarea propia: `200` o `204`<br>Token válido y tarea ajena: `403` en consulta y eliminación |
| Ciclo de vida de la tarea | State Transition | Creada → eliminada: `204`<br>Eliminada → consultada o eliminada otra vez: `404` |
| Contenido de los errores (`RS-03`) | Error Guessing | Control de la sección 3.3 en `400`, `401`, `403` y `404` |

### 3.3. Control de contenido de los errores
Lo aplican `TC-010`, `TC-015` y `TC-019` a `TC-022`. El contrato no declara campos para los errores, así que el control revisa el cuerpo completo y ningún campo por nombre.

1. **Formato:** el cuerpo se puede leer como JSON. Un cuerpo vacío no cumple. Origen: `DEC-05`.
2. **Stack traces:** el cuerpo omite `Traceback (most recent call last)`, `Exception in thread` y líneas con forma `at paquete.Clase(archivo:línea)`.
3. **SQL:** el cuerpo omite `SQLSTATE` y sentencias `SELECT … FROM`, `INSERT INTO`, `UPDATE … SET` y `DELETE FROM`. También las detecta en minúsculas cuando el texto tiene forma de sentencia, para no confundirlas con frases normales en inglés (`DEC-28`).
4. **Rutas internas:** el cuerpo omite rutas de disco, como `C:\`, `/home/`, `/var/`, `/usr/`, `/opt/` y `/srv/`.
5. **Datos de terceros:** el cuerpo omite el `title` de la tarea de otro usuario. Origen: `RS-03`.

`DEC-05` fija las categorías de los puntos 2 a 4. Los patrones concretos los propuso el diseño y los confirmó Julio Delamar (`DEC-19`). Son genéricos, porque la tecnología del servicio es `No declarado`. Demuestran la ausencia de esos patrones y no de cualquier traza posible.

`content-type` de los errores: `No declarado` en el contrato, sin aserción.

## 4. Matriz de Trazabilidad de Requisitos y Cobertura (RTM)
| ID Caso | ID Req / CA | Título / Objetivo del Caso | Nivel | Técnica ISTQB | Tipo | Prioridad (MoSCoW) | Etiquetas | Automatizar (HITL) |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `TC-001` | `US-01 / CA-01` | Crear una tarea con `title` y `status` válidos | `Integración de API` | `EP` | `Positivo` | `Must` | `@api @smoke @positive` | `Sí` |
| `TC-002` | `US-01 / CA-01` | Crear una tarea con `title` en los límites válidos | `Integración de API` | `BVA` | `Positivo` | `Must` | `@api @regression @positive @boundary` | `Sí` |
| `TC-003` | `US-01 / CA-02` | Rechazar la creación sin `title` | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-004` | `US-01 / CA-02` | Rechazar un `title` fuera de los límites | `Integración de API` | `BVA` | `Negativo` | `Must` | `@api @regression @negative @boundary` | `Sí` |
| `TC-005` | `US-01 / CA-02` | Rechazar un `title` que no es texto | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-006` | `US-01 / CA-03` | Rechazar un `status` fuera del enum | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-007` | `US-01 / CA-05` | Asignar `pending` cuando se omite `status` | `Integración de API` | `EP` | `Positivo` | `Must` | `@api @regression @positive` | `Sí` |
| `TC-008` | `US-01 / CA-04` | Rechazar la creación sin un token válido | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @security @regression @negative` | `Sí` |
| `TC-009` | `US-02 / CA-01` | Consultar una tarea propia | `Integración de API` | `EP` | `Positivo` | `Must` | `@api @smoke @positive` | `Sí` |
| `TC-010` | `US-02 / CA-02` | Responder `404` al consultar una tarea inexistente | `Integración de API` | `State Transition` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-011` | `US-02 / CA-03` | Impedir la consulta de una tarea ajena | `Integración de API` | `Decision Table` | `Negativo` | `Must` | `@api @smoke @security @regression @negative` | `Sí` |
| `TC-012` | `US-02 / CA-04` | Rechazar la consulta sin un token válido | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @security @regression @negative` | `Sí` |
| `TC-013` | `US-02 / CA-05` | Rechazar la consulta con un `id` que no es entero | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-014` | `US-03 / CA-01` | Eliminar una tarea propia | `Integración de API` | `State Transition` | `Positivo` | `Must` | `@api @smoke @positive` | `Sí` |
| `TC-015` | `US-03 / CA-02` | Responder `404` al eliminar una tarea inexistente | `Integración de API` | `State Transition` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-016` | `US-03 / CA-03` | Impedir la eliminación de una tarea ajena | `Integración de API` | `Decision Table` | `Negativo` | `Must` | `@api @security @regression @negative` | `Sí` |
| `TC-017` | `US-03 / CA-04` | Rechazar la eliminación sin un token válido | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @security @regression @negative` | `Sí` |
| `TC-018` | `US-03 / CA-05` | Rechazar la eliminación con un `id` que no es entero | `Integración de API` | `EP` | `Negativo` | `Must` | `@api @regression @negative` | `Sí` |
| `TC-019` | `US-04 / CA-01, CA-02` | Revisar el contenido de los errores `400` | `Integración de API` | `Error Guessing` | `Negativo` | `Should` | `@api @security @regression @negative` | `Sí` |
| `TC-020` | `US-04 / CA-01, CA-02` | Revisar el contenido de los errores `401` | `Integración de API` | `Error Guessing` | `Negativo` | `Should` | `@api @security @regression @negative` | `Sí` |
| `TC-021` | `US-04 / CA-01, CA-02` | Revisar el contenido de los errores `403` | `Integración de API` | `Error Guessing` | `Negativo` | `Should` | `@api @security @regression @negative` | `Sí` |
| `TC-022` | `US-04 / CA-01, CA-02` | Revisar el contenido de los errores `404` | `Integración de API` | `Error Guessing` | `Negativo` | `Should` | `@api @security @regression @negative` | `Sí` |

`Automatizar (HITL)` pasó a `Sí` por la decisión de Julio Delamar (`DEC-18`, `DEC-21`).

### 4.1. Cobertura por historia
| Historia | Prioridad | Criterios | Casos |
| :---: | :---: | :---: | :--- |
| `US-01` | `Must` | 5 de 5 | `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008` |
| `US-02` | `Must` | 5 de 5 | `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013` |
| `US-03` | `Must` | 5 de 5 | `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018` |
| `US-04` | `Should` | 2 de 2 | `TC-019`, `TC-020`, `TC-021`, `TC-022` |

### 4.2. Cobertura por regla y resolución
| Regla o resolución | Hallazgo de origen | Casos |
| :---: | :---: | :--- |
| `RN-01` | — | `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007` |
| `RN-02` | — | `TC-009`, `TC-010`, `TC-013` |
| `RN-03` | — | `TC-014`, `TC-015`, `TC-018` |
| `RS-01` | — | `TC-008`, `TC-012`, `TC-017` |
| `RS-02` | — | `TC-011`, `TC-016` |
| `RS-03` | — | `TC-010`, `TC-015`, `TC-019`, `TC-020`, `TC-021`, `TC-022` |
| `RES-01` | `AMB-01`, `RIE-01` | `TC-010` |
| `RES-02` | `GAP-01`, `RIE-02` | `TC-014` |
| `RES-03` | `GAP-02` | `TC-015` |
| `RES-04` | `AMB-02`, `RIE-03` | `TC-016` |
| `RES-05` | `GAP-03` | `TC-007` |
| `RES-06` | `GAP-04` | `TC-010`, `TC-015`, `TC-019`, `TC-020`, `TC-021`, `TC-022` |
| `RES-07` | `GAP-05` | `TC-013`, `TC-018` |
| `RES-08` | `RIE-04` | Sin caso propio: provee los tokens que usan los demás casos (`DEC-09`) |

## 5. Especificación de Casos de Prueba
Reglas comunes:
- **Usuario A** y **Usuario B** son dos usuarios sintéticos distintos. Sus tokens, el inválido y el vencido se cargan desde `API_TOKEN_USER_A`, `API_TOKEN_USER_B`, `API_TOKEN_INVALID` y `API_TOKEN_EXPIRED` (`DEC-09`, `DEC-21`). La URL se lee de `BASE_URL`.
- Cada variante crea sus propios datos y no usa identificadores fijos.
- Si falla la preparación, como crear la tarea previa, el caso queda bloqueado y no cuenta como `Passed`.
- `application/json` se acepta con parámetros, como `charset`.
- Un campo adicional en `Task` no hace fallar el caso, porque el contrato no los prohíbe.

### 5.1. Formato Estándar Estructurado
#### `[TC-001]`: Crear una tarea con `title` y `status` válidos
- **Requisito:** `US-01 / CA-01`; `RN-01`. Prioridad `Must`
- **Objetivo:** Crear una tarea con `title` y `status` válidos
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title`: `TEST_QA_{uuid}_{timestamp}`; `status`: `pending` y `done` (dos variantes)
- **Mecanismo de Localización:** API: `POST /tasks` → `201`; punteros `/id`, `/title`, `/status`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y el cuerpo indicado
  2. Leer código, `content-type` y cuerpo
- **Resultado Esperado:**
  - Código `201`. Origen: `RN-01` y contrato
  - `content-type` `application/json`; cuerpo con `id` entero, `title` texto y `status` igual a `pending` o `done`, los tres presentes. Origen: contrato, respuesta `201` y esquema `Task`
  - `title` y `status` iguales a los enviados. Origen: `RN-01`, la tarea se crea con los datos enviados
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-002]`: Crear una tarea con `title` en los límites válidos
- **Requisito:** `US-01 / CA-01`; `RN-01`. Prioridad `Must`
- **Objetivo:** Crear una tarea con `title` en los límites válidos
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title` de 3 caracteres y de 80 caracteres (dos variantes), generados al azar; `status`: `pending`
- **Mecanismo de Localización:** API: `POST /tasks` → `201`; punteros `/id`, `/title`, `/status`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y el cuerpo indicado
  2. Leer código, `content-type` y cuerpo
- **Resultado Esperado:**
  - Código `201`. Origen: `RN-01` y contrato, `minLength: 3` y `maxLength: 80`
  - `content-type` `application/json`; cuerpo con `id` entero, `title` texto y `status` igual a `pending` o `done`, los tres presentes. Origen: contrato, respuesta `201` y esquema `Task`
  - `title` igual al enviado, sin recortes. Origen: `RN-01`
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-003]`: Rechazar la creación sin `title`
- **Requisito:** `US-01 / CA-02`; `RN-01`. Prioridad `Must`
- **Objetivo:** Rechazar la creación sin `title`
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** Cuerpo: `{"status": "pending"}`
- **Mecanismo de Localización:** API: `POST /tasks` → `400`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y el cuerpo sin `title`
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: contrato, `required: [title]` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-004]`: Rechazar un `title` fuera de los límites
- **Requisito:** `US-01 / CA-02`; `RN-01`. Prioridad `Must`
- **Objetivo:** Rechazar un `title` fuera de los límites
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title` de 2 caracteres y de 81 caracteres (dos variantes); `status`: `pending`
- **Mecanismo de Localización:** API: `POST /tasks` → `400`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y el cuerpo indicado
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: `RN-01` y contrato, `minLength: 3`, `maxLength: 80` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-005]`: Rechazar un `title` que no es texto
- **Requisito:** `US-01 / CA-02`; `RN-01`. Prioridad `Must`
- **Objetivo:** Rechazar un `title` que no es texto
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title`: el número `12345`, sin comillas; `status`: `pending`
- **Mecanismo de Localización:** API: `POST /tasks` → `400`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y `title` numérico
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: `RN-01` (texto) y contrato, `type: string` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-006]`: Rechazar un `status` fuera del enum
- **Requisito:** `US-01 / CA-03`; `RN-01`. Prioridad `Must`
- **Objetivo:** Rechazar un `status` fuera del enum
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title`: `TEST_QA_{uuid}_{timestamp}`; `status`: `archived`
- **Mecanismo de Localización:** API: `POST /tasks` → `400`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y `status` `archived`
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: `RN-01` y contrato, `enum: [pending, done]` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-007]`: Asignar `pending` cuando se omite `status`
- **Requisito:** `US-01 / CA-05`; `RN-01`, `RES-05`. Prioridad `Must`
- **Objetivo:** Asignar `pending` cuando se omite `status`
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `title`: `TEST_QA_{uuid}_{timestamp}`; sin `status`
- **Mecanismo de Localización:** API: `POST /tasks` → `201`; punteros `/id`, `/title`, `/status`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con el token del Usuario A y el cuerpo sin `status`
  2. Leer código, `content-type` y cuerpo
- **Resultado Esperado:**
  - Código `201`. Origen: `RN-01` y contrato
  - `content-type` `application/json`; cuerpo con `id` entero, `title` texto y `status` igual a `pending` o `done`, los tres presentes. Origen: contrato, respuesta `201` y esquema `Task`
  - `status` igual a `pending`. Origen: `DEC-13` y contrato, `default: pending`
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-008]`: Rechazar la creación sin un token válido
- **Requisito:** `US-01 / CA-04`; `RS-01`. Prioridad `Must`
- **Objetivo:** Rechazar la creación sin un token válido
- **Precondiciones:** Token inválido y token vencido disponibles
- **Datos de Prueba:** Tres variantes: sin encabezado `Authorization`, token inválido y token vencido. Cuerpo válido: `title`: `TEST_QA_{uuid}_{timestamp}` y `status` `pending`
- **Mecanismo de Localización:** API: `POST /tasks` → `401`
- **Pasos de Ejecución:**
  1. Enviar `POST /tasks` con la variante de autenticación y el cuerpo válido
  2. Leer el código
- **Resultado Esperado:**
  - Código `401`. Origen: `RS-01` y contrato
  - Cuerpo del error: se revisa en `TC-020`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-009]`: Consultar una tarea propia
- **Requisito:** `US-02 / CA-01`; `RN-02`. Prioridad `Must`
- **Objetivo:** Consultar una tarea propia
- **Precondiciones:** Token válido del Usuario A. Tarea creada por el Usuario A en este mismo caso
- **Datos de Prueba:** `title`: `TEST_QA_{uuid}_{timestamp}`; `status`: `done`; `id` devuelto al crear
- **Mecanismo de Localización:** API: `GET /tasks/{id}` → `200`; punteros `/id`, `/title`, `/status`
- **Pasos de Ejecución:**
  1. Enviar `GET /tasks/{id}` con el token del Usuario A
  2. Leer código, `content-type` y cuerpo
- **Resultado Esperado:**
  - Código `200`. Origen: `RN-02` y contrato
  - `content-type` `application/json`; cuerpo con `id` entero, `title` texto y `status` igual a `pending` o `done`, los tres presentes. Origen: contrato, respuesta `200` y esquema `Task`
  - `id`, `title` y `status` iguales a los de la tarea creada. Origen: `RN-02`, la consulta es de esa tarea
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-010]`: Responder `404` al consultar una tarea inexistente
- **Requisito:** `US-02 / CA-02`; `RN-02`, `RES-01`, `RS-03`. Prioridad `Must`
- **Objetivo:** Responder `404` al consultar una tarea inexistente
- **Precondiciones:** Token válido del Usuario A. Tarea creada y eliminada por el Usuario A en este mismo caso; su `id` ya no tiene tarea asociada
- **Datos de Prueba:** `id` entero de la tarea eliminada
- **Mecanismo de Localización:** API: `GET /tasks/{id}` → `404`
- **Pasos de Ejecución:**
  1. Enviar `GET /tasks/{id}` con el token del Usuario A
  2. Leer el código y el cuerpo
- **Resultado Esperado:**
  - Código `404`. Origen: `RN-02`, `DEC-01` y contrato
  - Cuerpo del error: cumple el control de contenido de la sección 3.3, sin exigir campos por nombre. Origen: `RS-03`, `DEC-05`, `DEC-28`
- **Postcondiciones / Limpieza:** Ninguna: la tarea ya está eliminada

#### `[TC-011]`: Impedir la consulta de una tarea ajena
- **Requisito:** `US-02 / CA-03`; `RS-02`. Prioridad `Must`
- **Objetivo:** Impedir la consulta de una tarea ajena
- **Precondiciones:** Tokens válidos del Usuario A y del Usuario B. Tarea creada por el Usuario A en este mismo caso
- **Datos de Prueba:** `id` de la tarea del Usuario A
- **Mecanismo de Localización:** API: `GET /tasks/{id}` → `403`
- **Pasos de Ejecución:**
  1. Enviar `GET /tasks/{id}` con el token del Usuario B
  2. Leer el código
- **Resultado Esperado:**
  - Código `403`. Origen: `RS-02` y contrato
  - Cuerpo del error: se revisa en `TC-021`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-012]`: Rechazar la consulta sin un token válido
- **Requisito:** `US-02 / CA-04`; `RS-01`. Prioridad `Must`
- **Objetivo:** Rechazar la consulta sin un token válido
- **Precondiciones:** Token válido del Usuario A. Tarea creada por el Usuario A en este mismo caso. Token inválido y token vencido disponibles
- **Datos de Prueba:** Tres variantes: sin encabezado `Authorization`, token inválido y token vencido. `id` de la tarea creada
- **Mecanismo de Localización:** API: `GET /tasks/{id}` → `401`
- **Pasos de Ejecución:**
  1. Enviar `GET /tasks/{id}` con la variante de autenticación
  2. Leer el código
- **Resultado Esperado:**
  - Código `401`. Origen: `RS-01` y contrato
  - Cuerpo del error: se revisa en `TC-020`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-013]`: Rechazar la consulta con un `id` que no es entero
- **Requisito:** `US-02 / CA-05`; `RN-02`, `RES-07`. Prioridad `Must`
- **Objetivo:** Rechazar la consulta con un `id` que no es entero
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `id`: `abc` y `1.5` (dos variantes)
- **Mecanismo de Localización:** API: `GET /tasks/{id}` → `400`
- **Pasos de Ejecución:**
  1. Enviar `GET /tasks/{id}` con el token del Usuario A y el `id` indicado
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: `DEC-14` y contrato, `id` de tipo `integer` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** Ninguna: el caso no crea datos

#### `[TC-014]`: Eliminar una tarea propia
- **Requisito:** `US-03 / CA-01`; `RN-03`, `RES-02`. Prioridad `Must`
- **Objetivo:** Eliminar una tarea propia
- **Precondiciones:** Token válido del Usuario A. Tarea creada por el Usuario A en este mismo caso
- **Datos de Prueba:** `id` devuelto al crear
- **Mecanismo de Localización:** API: `DELETE /tasks/{id}` → `204`; comprobación con `GET /tasks/{id}` → `404`
- **Pasos de Ejecución:**
  1. Enviar `DELETE /tasks/{id}` con el token del Usuario A
  2. Leer el código
  3. Enviar `GET /tasks/{id}` con el token del Usuario A
- **Resultado Esperado:**
  - El paso 1 responde `204`. Origen: `RN-03` y contrato
  - El paso 3 responde `404`. Origen: `RN-02`, la tarea ya no existe
- **Postcondiciones / Limpieza:** Ninguna si la eliminación funciona. Si falla, se registra el `id` pendiente de limpieza

#### `[TC-015]`: Responder `404` al eliminar una tarea inexistente
- **Requisito:** `US-03 / CA-02`; `RN-03`, `RES-03`, `RS-03`. Prioridad `Must`
- **Objetivo:** Responder `404` al eliminar una tarea inexistente
- **Precondiciones:** Token válido del Usuario A. Tarea creada y eliminada por el Usuario A en este mismo caso; su `id` ya no tiene tarea asociada
- **Datos de Prueba:** `id` entero de la tarea eliminada
- **Mecanismo de Localización:** API: `DELETE /tasks/{id}` → `404`
- **Pasos de Ejecución:**
  1. Enviar `DELETE /tasks/{id}` con el token del Usuario A
  2. Leer el código y el cuerpo
- **Resultado Esperado:**
  - Código `404`. Origen: `DEC-02` y contrato
  - Cuerpo del error: cumple el control de contenido de la sección 3.3, sin exigir campos por nombre. Origen: `RS-03`, `DEC-05`, `DEC-28`
- **Postcondiciones / Limpieza:** Ninguna: la tarea ya está eliminada

#### `[TC-016]`: Impedir la eliminación de una tarea ajena
- **Requisito:** `US-03 / CA-03`; `RS-02`, `RES-04`. Prioridad `Must`
- **Objetivo:** Impedir la eliminación de una tarea ajena
- **Precondiciones:** Tokens válidos del Usuario A y del Usuario B. Tarea creada por el Usuario A en este mismo caso
- **Datos de Prueba:** `id` de la tarea del Usuario A
- **Mecanismo de Localización:** API: `DELETE /tasks/{id}` → `403`; comprobación con `GET /tasks/{id}` → `200`
- **Pasos de Ejecución:**
  1. Enviar `DELETE /tasks/{id}` con el token del Usuario B
  2. Leer el código
  3. Enviar `GET /tasks/{id}` con el token del Usuario A
- **Resultado Esperado:**
  - El paso 1 responde `403`. Origen: `RS-02`, `DEC-07` y contrato
  - El paso 3 responde `200`: la tarea se conserva. Origen: `RS-02` y `RN-02`
  - Cuerpo del error: se revisa en `TC-021`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-017]`: Rechazar la eliminación sin un token válido
- **Requisito:** `US-03 / CA-04`; `RS-01`. Prioridad `Must`
- **Objetivo:** Rechazar la eliminación sin un token válido
- **Precondiciones:** Token válido del Usuario A. Tarea creada por el Usuario A en este mismo caso. Token inválido y token vencido disponibles
- **Datos de Prueba:** Tres variantes: sin encabezado `Authorization`, token inválido y token vencido. `id` de la tarea creada
- **Mecanismo de Localización:** API: `DELETE /tasks/{id}` → `401`; comprobación con `GET /tasks/{id}` → `200`
- **Pasos de Ejecución:**
  1. Enviar `DELETE /tasks/{id}` con la variante de autenticación
  2. Leer el código
  3. Enviar `GET /tasks/{id}` con el token del Usuario A
- **Resultado Esperado:**
  - El paso 1 responde `401`. Origen: `RS-01` y contrato
  - El paso 3 responde `200`: la tarea se conserva. Origen: `RS-01` y `RN-02`
  - Cuerpo del error: se revisa en `TC-020`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-018]`: Rechazar la eliminación con un `id` que no es entero
- **Requisito:** `US-03 / CA-05`; `RN-03`, `RES-07`. Prioridad `Must`
- **Objetivo:** Rechazar la eliminación con un `id` que no es entero
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `id`: `abc` y `1.5` (dos variantes)
- **Mecanismo de Localización:** API: `DELETE /tasks/{id}` → `400`
- **Pasos de Ejecución:**
  1. Enviar `DELETE /tasks/{id}` con el token del Usuario A y el `id` indicado
  2. Leer el código
- **Resultado Esperado:**
  - Código `400`. Origen: `DEC-14` y contrato, `id` de tipo `integer` y respuesta `400`
  - Cuerpo del error: se revisa en `TC-019`. Este caso no exige campos por nombre (`DEC-05`)
- **Postcondiciones / Limpieza:** Ninguna: el caso no crea datos

#### `[TC-019]`: Revisar el contenido de los errores `400`
- **Requisito:** `US-04 / CA-01, CA-02`; `RS-03`, `RES-06`. Prioridad `Should`
- **Objetivo:** Revisar el contenido de los errores `400`
- **Precondiciones:** Token válido del Usuario A
- **Datos de Prueba:** `POST /tasks` sin `title`; `GET /tasks/{id}` y `DELETE /tasks/{id}` con `id` `abc` (tres variantes)
- **Mecanismo de Localización:** API: `POST /tasks`, `GET /tasks/{id}` y `DELETE /tasks/{id}` → `400`; puntero raíz del cuerpo
- **Pasos de Ejecución:**
  1. Enviar la petición de la variante con el token del Usuario A
  2. Leer el código y el cuerpo completo
- **Resultado Esperado:**
  - Código `400`. Origen: contrato
  - El cuerpo cumple el control de contenido de la sección 3.3. Origen: `RS-03` y `DEC-05`
  - Campos por nombre: `No declarado`, sin aserción (`DEC-05`)
- **Postcondiciones / Limpieza:** No se espera ninguna tarea creada. Si la respuesta trae un `id`, se elimina esa tarea

#### `[TC-020]`: Revisar el contenido de los errores `401`
- **Requisito:** `US-04 / CA-01, CA-02`; `RS-03`, `RES-06`. Prioridad `Should`
- **Objetivo:** Revisar el contenido de los errores `401`
- **Precondiciones:** Token válido del Usuario A. Tarea creada por el Usuario A en este mismo caso. Token inválido y token vencido disponibles
- **Datos de Prueba:** Tres operaciones por tres variantes de autenticación (nueve variantes): sin encabezado `Authorization`, token inválido y token vencido
- **Mecanismo de Localización:** API: `POST /tasks`, `GET /tasks/{id}` y `DELETE /tasks/{id}` → `401`; puntero raíz del cuerpo
- **Pasos de Ejecución:**
  1. Enviar la petición de la variante
  2. Leer el código y el cuerpo completo
- **Resultado Esperado:**
  - Código `401`. Origen: contrato
  - El cuerpo cumple el control de contenido de la sección 3.3. Origen: `RS-03` y `DEC-05`
  - Campos por nombre: `No declarado`, sin aserción (`DEC-05`)
  - El cuerpo omite el `title` de la tarea del Usuario A. Origen: `RS-03`
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-021]`: Revisar el contenido de los errores `403`
- **Requisito:** `US-04 / CA-01, CA-02`; `RS-03`, `RES-06`. Prioridad `Should`
- **Objetivo:** Revisar el contenido de los errores `403`
- **Precondiciones:** Tokens válidos del Usuario A y del Usuario B. Tarea creada por el Usuario A en este mismo caso
- **Datos de Prueba:** `GET /tasks/{id}` y `DELETE /tasks/{id}` sobre la tarea del Usuario A (dos variantes)
- **Mecanismo de Localización:** API: `GET /tasks/{id}` y `DELETE /tasks/{id}` → `403`; puntero raíz del cuerpo
- **Pasos de Ejecución:**
  1. Enviar la petición de la variante con el token del Usuario B
  2. Leer el código y el cuerpo completo
- **Resultado Esperado:**
  - Código `403`. Origen: contrato
  - El cuerpo cumple el control de contenido de la sección 3.3. Origen: `RS-03` y `DEC-05`
  - Campos por nombre: `No declarado`, sin aserción (`DEC-05`)
  - El cuerpo omite el `title` de la tarea del Usuario A. Origen: `RS-03`
- **Postcondiciones / Limpieza:** El Usuario A elimina la tarea creada con `DELETE /tasks/{id}`

#### `[TC-022]`: Revisar el contenido de los errores `404`
- **Requisito:** `US-04 / CA-01, CA-02`; `RS-03`, `RES-06`. Prioridad `Should`
- **Objetivo:** Revisar el contenido de los errores `404`
- **Precondiciones:** Token válido del Usuario A. Tarea creada y eliminada por el Usuario A en este mismo caso; su `id` ya no tiene tarea asociada
- **Datos de Prueba:** `GET /tasks/{id}` y `DELETE /tasks/{id}` sobre el `id` eliminado (dos variantes)
- **Mecanismo de Localización:** API: `GET /tasks/{id}` y `DELETE /tasks/{id}` → `404`; puntero raíz del cuerpo
- **Pasos de Ejecución:**
  1. Enviar la petición de la variante con el token del Usuario A
  2. Leer el código y el cuerpo completo
- **Resultado Esperado:**
  - Código `404`. Origen: contrato
  - El cuerpo cumple el control de contenido de la sección 3.3. Origen: `RS-03` y `DEC-05`
  - Campos por nombre: `No declarado`, sin aserción (`DEC-05`)
- **Postcondiciones / Limpieza:** Ninguna: la tarea ya está eliminada

### 5.2. Formato BDD (Gherkin)
«El control de contenido de errores» es el de la sección 3.3.

**`US-01`**

```gherkin
# language: es
@tareas @integracion_api
Característica: Crear una tarea
  Como usuario autenticado
  Quiero crear una tarea con title y, de forma opcional, status
  Para gestionar mis tareas

  Antecedentes:
    Dado que existen credenciales sintéticas cargadas por variables de entorno

  @api @smoke @positive @must
  Esquema del escenario: TC-001 - Crear una tarea con title y status válidos
    Dado un title único de prueba
    Cuando el Usuario A envía POST /tasks con ese title y status "<status>"
    Entonces la respuesta es 201 con content-type application/json
    Y el cuerpo tiene id entero, title texto y status dentro del enum
    Y title y status son iguales a los enviados

    Ejemplos:
      | status  |
      | pending |
      | done    |

  @api @regression @positive @boundary @must
  Esquema del escenario: TC-002 - Crear una tarea con title en los límites válidos
    Dado un title de <longitud> caracteres
    Cuando el Usuario A envía POST /tasks con ese title y status "pending"
    Entonces la respuesta es 201 con content-type application/json
    Y el cuerpo tiene id entero, title texto y status dentro del enum
    Y title es igual al enviado

    Ejemplos:
      | longitud |
      | 3        |
      | 80       |

  @api @regression @negative @must
  Escenario: TC-003 - Rechazar la creación sin title
    Dado un cuerpo con status "pending" y sin title
    Cuando el Usuario A envía POST /tasks con ese cuerpo
    Entonces la respuesta es 400

  @api @regression @negative @boundary @must
  Esquema del escenario: TC-004 - Rechazar un title fuera de los límites
    Dado un title de <longitud> caracteres
    Cuando el Usuario A envía POST /tasks con ese title y status "pending"
    Entonces la respuesta es 400

    Ejemplos:
      | longitud |
      | 2        |
      | 81       |

  @api @regression @negative @must
  Escenario: TC-005 - Rechazar un title que no es texto
    Dado un cuerpo con title numérico 12345 y status "pending"
    Cuando el Usuario A envía POST /tasks con ese cuerpo
    Entonces la respuesta es 400

  @api @regression @negative @must
  Escenario: TC-006 - Rechazar un status fuera del enum
    Dado un title único de prueba
    Cuando el Usuario A envía POST /tasks con ese title y status "archived"
    Entonces la respuesta es 400

  @api @regression @positive @must
  Escenario: TC-007 - Asignar pending cuando se omite status
    Dado un title único de prueba
    Cuando el Usuario A envía POST /tasks con ese title y sin status
    Entonces la respuesta es 201 con content-type application/json
    Y el cuerpo tiene id entero, title texto y status dentro del enum
    Y status es igual a "pending"

  @api @security @regression @negative @must
  Esquema del escenario: TC-008 - Rechazar la creación sin un token válido
    Dado un cuerpo válido con un title único de prueba y status "pending"
    Cuando se envía POST /tasks con el token <token>
    Entonces la respuesta es 401

    Ejemplos:
      | token    |
      | ausente  |
      | inválido |
      | vencido  |
```

**`US-02`**

```gherkin
# language: es
@tareas @integracion_api
Característica: Consultar una tarea por ID
  Como usuario autenticado
  Quiero consultar una tarea propia por su id
  Para gestionar mis tareas

  Antecedentes:
    Dado que existen credenciales sintéticas cargadas por variables de entorno

  @api @smoke @positive @must
  Escenario: TC-009 - Consultar una tarea propia
    Dado una tarea creada por el Usuario A con status "done"
    Cuando el Usuario A envía GET /tasks/{id}
    Entonces la respuesta es 200 con content-type application/json
    Y el cuerpo tiene id entero, title texto y status dentro del enum
    Y id, title y status son iguales a los de la tarea creada

  @api @regression @negative @must
  Escenario: TC-010 - Responder 404 al consultar una tarea inexistente
    Dado una tarea creada y eliminada por el Usuario A
    Cuando el Usuario A envía GET /tasks/{id}
    Entonces la respuesta es 404
    Y el cuerpo cumple el control de contenido de errores

  @api @smoke @security @regression @negative @must
  Escenario: TC-011 - Impedir la consulta de una tarea ajena
    Dado una tarea creada por el Usuario A
    Cuando el Usuario B envía GET /tasks/{id}
    Entonces la respuesta es 403

  @api @security @regression @negative @must
  Esquema del escenario: TC-012 - Rechazar la consulta sin un token válido
    Dado una tarea creada por el Usuario A
    Cuando se envía GET /tasks/{id} con el token <token>
    Entonces la respuesta es 401

    Ejemplos:
      | token    |
      | ausente  |
      | inválido |
      | vencido  |

  @api @regression @negative @must
  Esquema del escenario: TC-013 - Rechazar la consulta con un id que no es entero
    Cuando el Usuario A envía GET /tasks/{id} con el id "<id>"
    Entonces la respuesta es 400

    Ejemplos:
      | id  |
      | abc |
      | 1.5 |
```

**`US-03`**

```gherkin
# language: es
@tareas @integracion_api
Característica: Eliminar una tarea propia
  Como usuario autenticado
  Quiero eliminar una tarea propia
  Para gestionar mis tareas

  Antecedentes:
    Dado que existen credenciales sintéticas cargadas por variables de entorno

  @api @smoke @positive @must
  Escenario: TC-014 - Eliminar una tarea propia
    Dado una tarea creada por el Usuario A
    Cuando el Usuario A envía DELETE /tasks/{id}
    Entonces la respuesta es 204
    Y una consulta posterior del Usuario A a GET /tasks/{id} responde 404

  @api @regression @negative @must
  Escenario: TC-015 - Responder 404 al eliminar una tarea inexistente
    Dado una tarea creada y eliminada por el Usuario A
    Cuando el Usuario A envía DELETE /tasks/{id}
    Entonces la respuesta es 404
    Y el cuerpo cumple el control de contenido de errores

  @api @security @regression @negative @must
  Escenario: TC-016 - Impedir la eliminación de una tarea ajena
    Dado una tarea creada por el Usuario A
    Cuando el Usuario B envía DELETE /tasks/{id}
    Entonces la respuesta es 403
    Y una consulta posterior del Usuario A a GET /tasks/{id} responde 200

  @api @security @regression @negative @must
  Esquema del escenario: TC-017 - Rechazar la eliminación sin un token válido
    Dado una tarea creada por el Usuario A
    Cuando se envía DELETE /tasks/{id} con el token <token>
    Entonces la respuesta es 401
    Y una consulta posterior del Usuario A a GET /tasks/{id} responde 200

    Ejemplos:
      | token    |
      | ausente  |
      | inválido |
      | vencido  |

  @api @regression @negative @must
  Esquema del escenario: TC-018 - Rechazar la eliminación con un id que no es entero
    Cuando el Usuario A envía DELETE /tasks/{id} con el id "<id>"
    Entonces la respuesta es 400

    Ejemplos:
      | id  |
      | abc |
      | 1.5 |
```

**`US-04`**

```gherkin
# language: es
@tareas @integracion_api
Característica: Recibir errores sin datos internos
  Como usuario autenticado
  Quiero que los errores omitan trazas internas y datos de otros usuarios
  Para gestionar mis tareas sin exponer información

  Antecedentes:
    Dado que existen credenciales sintéticas cargadas por variables de entorno

  @api @security @regression @negative @should
  Esquema del escenario: TC-019 - Revisar el contenido de los errores 400
    Cuando el Usuario A envía <peticion>
    Entonces la respuesta es 400
    Y el cuerpo cumple el control de contenido de errores

    Ejemplos:
      | peticion                          |
      | POST /tasks sin title             |
      | GET /tasks/{id} con el id "abc"    |
      | DELETE /tasks/{id} con el id "abc" |

  @api @security @regression @negative @should
  Esquema del escenario: TC-020 - Revisar el contenido de los errores 401
    Dado una tarea creada por el Usuario A
    Cuando se envía <operacion> con el token <token>
    Entonces la respuesta es 401
    Y el cuerpo cumple el control de contenido de errores
    Y el cuerpo omite el title de la tarea del Usuario A

    Ejemplos:
      | operacion          | token    |
      | POST /tasks        | ausente  |
      | POST /tasks        | inválido |
      | POST /tasks        | vencido  |
      | GET /tasks/{id}    | ausente  |
      | GET /tasks/{id}    | inválido |
      | GET /tasks/{id}    | vencido  |
      | DELETE /tasks/{id} | ausente  |
      | DELETE /tasks/{id} | inválido |
      | DELETE /tasks/{id} | vencido  |

  @api @security @regression @negative @should
  Esquema del escenario: TC-021 - Revisar el contenido de los errores 403
    Dado una tarea creada por el Usuario A
    Cuando el Usuario B envía <operacion>
    Entonces la respuesta es 403
    Y el cuerpo cumple el control de contenido de errores
    Y el cuerpo omite el title de la tarea del Usuario A

    Ejemplos:
      | operacion          |
      | GET /tasks/{id}    |
      | DELETE /tasks/{id} |

  @api @security @regression @negative @should
  Esquema del escenario: TC-022 - Revisar el contenido de los errores 404
    Dado una tarea creada y eliminada por el Usuario A
    Cuando el Usuario A envía <operacion>
    Entonces la respuesta es 404
    Y el cuerpo cumple el control de contenido de errores

    Ejemplos:
      | operacion          |
      | GET /tasks/{id}    |
      | DELETE /tasks/{id} |
```

## 6. Gestión de Datos de Prueba (TDM) y Criterios de Suspensión/Reanudación
### 6.1. Estrategia de Datos de Prueba
| Categoría de Dato | Propósito | Provisión | Ciclo de Vida / Limpieza |
| :--- | :--- | :--- | :--- |
| **Estáticos / Maestros** | Usuario A, Usuario B, token inválido y token vencido | Sintéticos de laboratorio, por variables de entorno. Nunca en código ni en logs (`DEC-09`) | Solo lectura |
| **Transaccionales Dinámicos** | Tareas de cada caso | Sintético: `TEST_QA_{uuid}_{timestamp}`, menos de 80 caracteres | `DELETE /tasks/{id}` con el token del dueño al terminar |
| **Límite / Malformados** | `title` de 2, 3, 80 y 81 caracteres o numérico; `status` `archived`; `id` `abc` y `1.5` | Generados en cada caso | Las variantes de 3 y 80 se eliminan. Las demás no deben crear tareas |

El contrato no tiene una operación para listar tareas. Por eso, un rechazo de `POST /tasks` se comprueba por su código y no se puede confirmar por esta vía que no se guardó nada.

La limpieza y los casos de tarea inexistente dependen de `DELETE /tasks/{id}`. Si `TC-014` falla, `TC-010`, `TC-015` y `TC-022` quedan bloqueados.

### 6.2. Suspensión y Reanudación
- **Suspensión:** caída de entorno (disponibilidad < 95%), defecto bloqueante en componente crítico (> 30% casos bloqueados), corrupción de datos o versión desplegada desalineada.
- **Reanudación:** confirmación formal de la corrección, Smoke Test aprobado (`TC-001`, `TC-009`, `TC-011` y `TC-014`) y datos de prueba restablecidos.

## 7. Criterios de Calidad, Métricas y Registro de Aprobaciones (Sign-Off)
| Dimensión de Calidad | Umbral Requerido |
| :--- | :--- |
| **Cobertura de Requisitos (RTM)** | 100% de criterios de aceptación cubiertos |
| **Éxito Casos `Must`** | 100% `PASSED` |
| **Éxito Casos `Should`** | >= 95% `PASSED` |
| **Defectos Críticos / Bloqueantes** | 0 abiertos |
| **Estabilidad (Flakiness)** | < 2%, umbral inicial sin medición empírica previa (`DEC-25`) |

### Gate Humano de Aprobación (Human in the Loop)
**Presentado por:** Agente QA (qa-diseno) el 2026-12-22. Este dato no es una decisión del gate.

**Estado del diseño:** `APROBADO`

| Rol que decide | Nombre | Decisión | Fecha |
| :--- | :--- | :--- | :--- |
| **QA Lead / Product Owner** | Julio Delamar | `APROBADO` | 2026-12-22 |

**Alcance de la aprobación:** estrategia, RTM y los 22 casos (`DEC-18`). La condición de `DEC-20` se cumplió con `DEC-21`: Playwright + TypeScript y los nombres de las variables de entorno.

**Cambios posteriores a la aprobación (`DEC-28`):** `TC-010` y `TC-015` revisan también el contenido del error, `TC-011` suma `@smoke` y el control de SQL reconoce minúsculas. El umbral de flakiness viene de `DEC-25`.

**Casos referenciados:** `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008`, `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013`, `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018`, `TC-019`, `TC-020`, `TC-021`, `TC-022`

**Escenarios aprobados para automatizar (HITL):** `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008`, `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013`, `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018`, `TC-019`, `TC-020`, `TC-021`, `TC-022`

**Localizaciones no declaradas:** ninguna

**Reglas transversales en el Sign-Off:** Cargadas

**Puntos confirmados por Julio Delamar (`DEC-19`):**
1. Los patrones del control de contenido (sección 3.3, puntos 2 a 4).
2. Un error con cuerpo vacío no cumple, porque `DEC-05` pide errores en JSON.
3. `title` y `status` de la respuesta deben ser iguales a los enviados (`TC-001`, `TC-002`, `TC-009`). El contrato declara los tipos; la igualdad se deduce de `RN-01` y `RN-02`.

> **Etapa cerrada:** decisión `APROBADO` con aprobador y fecha. `qa-implementacion` está habilitada, sin ejecutar pruebas (`DEC-21`).
