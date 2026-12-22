# Backlog Refinado de Requisitos: Gestor de Tareas API (Prueba) / Tareas

## 1. Metadatos del Refinamiento
| Atributo | Detalle |
| :--- | :--- |
| **Proyecto / Producto** | Gestor de Tareas API (Prueba) |
| **Módulo / Épica** | Tareas (`/tasks`) |
| **Documentos Base de Entrada** | `informe-analisis.md` (salida de `qa-analisis`), Versión: No declarado. Decisiones: `registro-decisiones.md`. Alcance: `plan-pruebas.md` v1.2, borrador |
| **Fecha de Refinamiento** | 2026-12-22 |
| **Responsable (QA Product Analyst)** | No declarado |
| **Estado del Backlog** | `Refinado - Listo para Diseño (DoR Cumplido)` |

---

## 2. Matriz de Resolución de Gaps y Riesgos Previos
| ID Ref | Origen: `informe-analisis.md` (salida de `qa-analisis`) | Descripción del Gap o Riesgo | Resolución / Regla de Negocio Acordada | Impacto en Diseño |
| :---: | :---: | :--- | :--- | :--- |
| `RES-01` | `AMB-01`, `RIE-01` | Tarea inexistente en `GET /tasks/{id}`: `404` en `RN-02`, `400` en el contrato original | Prevalece `404`. Contrato corregido (`DEC-01`) | Habilita `US-02`, `CA-02` |
| `RES-02` | `GAP-01`, `RIE-02` | `DELETE /tasks/{id}` ausente del contrato | Operación agregada al contrato (`DEC-12`) | Habilita la validación de contrato de `US-03` |
| `RES-03` | `GAP-02` | `DELETE /tasks/{id}` sobre una tarea inexistente | Responde `404` (`DEC-02`) | Habilita `US-03`, `CA-02` |
| `RES-04` | `AMB-02`, `RIE-03` | Eliminación de una tarea ajena | Cuenta como modificación no autorizada y responde `403` (`DEC-07`) | Habilita `US-03`, `CA-03` |
| `RES-05` | `GAP-03` | Valor de `status` si no se envía | `pending`, declarado como `default` en el contrato (`DEC-13`) | Habilita `US-01`, `CA-05` |
| `RES-06` | `GAP-04` | Cuerpo de los errores y definición de traza interna | JSON sin stack traces, SQL, rutas internas ni datos de terceros. Campos exactos: `No declarado`, con tratamiento explícito (`DEC-05`) | Habilita `US-04`. Los campos no se comprueban por nombre |
| `RES-07` | `GAP-05` | `id` con formato inválido | Responde `400` en `GET /tasks/{id}` y en `DELETE /tasks/{id}` (`DEC-14`) | Habilita `US-02`, `CA-05` y `US-03`, `CA-05` |
| `RES-08` | `RIE-04` | Provisión de usuarios y tokens de prueba | Credenciales sintéticas por variables de entorno (`DEC-09`) | Habilita los datos de prueba de todas las historias |

---

## 3. Backlog de Historias de Usuario Refinadas

La prioridad MoSCoW sale de `DEC-16`. El beneficio de cada historia sale de la sección 1 del documento: «gestionar tareas por usuario autenticado».

### `[US-01]`: Crear una tarea
- **Prioridad MoSCoW:** `Must`
- **Valor de Negocio:** `Alto` (incide en seguridad: `RS-01`) | **Complejidad de Prueba:** `Media`
- **Dependencias:** Ninguna

#### Descripción canónica:
> **Como** usuario autenticado  
> **Quiero** crear una tarea con `title` y, de forma opcional, `status`  
> **Para** gestionar mis tareas  

#### Criterios de Aceptación (Acceptance Criteria):
1. **CA-01 (Happy Path):** fuente `RN-01` y contrato, `POST /tasks`, `201`.
   - **Dado** un token Bearer válido
   - **Cuando** envía `POST /tasks` con `title` de 3 a 80 caracteres y `status` `pending` o `done`
   - **Entonces** responde `201`, `application/json`, con `id` entero, `title` texto y `status` dentro del enum
2. **CA-02 (Validación de `title`):** fuente `RN-01` y contrato, `POST /tasks`, `400`.
   - **Dado** un token Bearer válido
   - **Cuando** envía `POST /tasks` sin `title`, o con un `title` de menos de 3 o más de 80 caracteres
   - **Entonces** responde `400`
3. **CA-03 (Validación de `status`):** fuente `RN-01` y contrato, `POST /tasks`, `400`.
   - **Dado** un token Bearer válido
   - **Cuando** envía un `status` distinto de `pending` y `done`
   - **Entonces** responde `400`
4. **CA-04 (Autenticación):** fuente `RS-01` y contrato, `401`.
   - **Dado** que falta el token, es inválido o está vencido
   - **Cuando** envía `POST /tasks`
   - **Entonces** responde `401`
5. **CA-05 (`status` omitido):** fuente `RN-01`, `DEC-13` y contrato, `default: pending`.
   - **Dado** un token Bearer válido
   - **Cuando** envía `POST /tasks` con un `title` válido y sin `status`
   - **Entonces** responde `201`, `application/json`, con `id` entero, `title` texto y `status` igual a `pending`

### `[US-02]`: Consultar una tarea por ID
- **Prioridad MoSCoW:** `Must`
- **Valor de Negocio:** `Alto` (incide en seguridad: `RS-01`, `RS-02`) | **Complejidad de Prueba:** `Media`
- **Dependencias:** `US-01`

#### Descripción canónica:
> **Como** usuario autenticado  
> **Quiero** consultar una tarea propia por su `id`  
> **Para** gestionar mis tareas  

#### Criterios de Aceptación (Acceptance Criteria):
1. **CA-01 (Happy Path):** fuente `RN-02` y contrato, `GET /tasks/{id}`, `200`.
   - **Dado** un token Bearer válido y una tarea propia
   - **Cuando** envía `GET /tasks/{id}`
   - **Entonces** responde `200`, `application/json`, con `id` entero, `title` texto y `status` dentro del enum
2. **CA-02 (Tarea inexistente):** fuente `RN-02`, `DEC-01` y contrato, `404`.
   - **Dado** un token Bearer válido y un `id` entero sin tarea asociada
   - **Cuando** envía `GET /tasks/{id}`
   - **Entonces** responde `404`
3. **CA-03 (Tarea ajena):** fuente `RS-02` y contrato, `403`.
   - **Dado** un token Bearer válido y una tarea de otro usuario
   - **Cuando** envía `GET /tasks/{id}`
   - **Entonces** responde `403`
4. **CA-04 (Autenticación):** fuente `RS-01` y contrato, `401`.
   - **Dado** que falta el token, es inválido o está vencido
   - **Cuando** envía `GET /tasks/{id}`
   - **Entonces** responde `401`
5. **CA-05 (Formato de `id`):** fuente `DEC-14` y contrato, `400`.
   - **Dado** un token Bearer válido
   - **Cuando** envía `GET /tasks/{id}` con un `id` que no es entero
   - **Entonces** responde `400`

### `[US-03]`: Eliminar una tarea propia
- **Prioridad MoSCoW:** `Must`
- **Valor de Negocio:** `Alto` (incide en seguridad: `RS-01`, `RS-02`) | **Complejidad de Prueba:** `Media`
- **Dependencias:** `US-01`

#### Descripción canónica:
> **Como** usuario autenticado  
> **Quiero** eliminar una tarea propia  
> **Para** gestionar mis tareas  

#### Criterios de Aceptación (Acceptance Criteria):
1. **CA-01 (Happy Path):** fuente `RN-03` y contrato, `DELETE /tasks/{id}`, `204`.
   - **Dado** un token Bearer válido y una tarea propia
   - **Cuando** envía `DELETE /tasks/{id}`
   - **Entonces** responde `204`. El contrato no declara cuerpo para esta respuesta
2. **CA-02 (Tarea inexistente):** fuente `DEC-02` y contrato, `404`.
   - **Dado** un token Bearer válido y un `id` entero sin tarea asociada
   - **Cuando** envía `DELETE /tasks/{id}`
   - **Entonces** responde `404`
3. **CA-03 (Tarea ajena):** fuente `RS-02`, `DEC-07` y contrato, `403`.
   - **Dado** un token Bearer válido y una tarea de otro usuario
   - **Cuando** envía `DELETE /tasks/{id}`
   - **Entonces** responde `403`
4. **CA-04 (Autenticación):** fuente `RS-01` y contrato, `401`.
   - **Dado** que falta el token, es inválido o está vencido
   - **Cuando** envía `DELETE /tasks/{id}`
   - **Entonces** responde `401`
5. **CA-05 (Formato de `id`):** fuente `DEC-14` y contrato, `400`.
   - **Dado** un token Bearer válido
   - **Cuando** envía `DELETE /tasks/{id}` con un `id` que no es entero
   - **Entonces** responde `400`

### `[US-04]`: Recibir errores sin datos internos
- **Prioridad MoSCoW:** `Should`
- **Valor de Negocio:** `Alto` (incide en seguridad: `RS-03`) | **Complejidad de Prueba:** `Media`
- **Dependencias:** `US-01`, `US-02`, `US-03`

#### Descripción canónica:
> **Como** usuario autenticado  
> **Quiero** que los errores omitan trazas internas y datos de otros usuarios  
> **Para** gestionar mis tareas sin exponer información  

#### Criterios de Aceptación (Acceptance Criteria):
1. **CA-01 (Contenido del error):** fuente `RS-03` y `DEC-05`.
   - **Dado** una petición a `POST /tasks`, `GET /tasks/{id}` o `DELETE /tasks/{id}` que produce una respuesta `4xx` o `5xx`
   - **Cuando** se lee la respuesta
   - **Entonces** el cuerpo es JSON y omite stack traces, SQL, rutas internas y datos de terceros
2. **CA-02 (Estructura del error):** `GAP-04`, `DEC-05`.
   - Campos exactos: `No declarado` mientras no figuren en el OpenAPI. No se comprueban por nombre. El tratamiento está en `registro-decisiones.md`

---

## 4. Matriz de Priorización y Trazabilidad del Backlog
Orden aplicado: MoSCoW, valor de negocio e ID.

| ID Historia | Título Breve | Criterios Definidos | MoSCoW | Valor | Complejidad | DoR Status |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `US-01` | Crear | 5 (`CA-01` a `CA-05`) | `Must` | Alto | Media | Listo para Diseño |
| `US-02` | Consultar | 5 (`CA-01` a `CA-05`) | `Must` | Alto | Media | Listo para Diseño |
| `US-03` | Eliminar | 5 (`CA-01` a `CA-05`) | `Must` | Alto | Media | Listo para Diseño |
| `US-04` | Errores | 2 (`CA-01` a `CA-02`) | `Should` | Alto | Media | Listo para Diseño |

**Trazabilidad a las reglas (`DEC-16`):**

| Regla | Historia y criterios | Errores que `US-04` revisa |
| :---: | :--- | :--- |
| `RN-01` | `US-01`: `CA-01`, `CA-02`, `CA-03`, `CA-05` | `400` de `POST /tasks` |
| `RN-02` | `US-02`: `CA-01`, `CA-02`, `CA-05` | `400` y `404` de `GET /tasks/{id}` |
| `RN-03` | `US-03`: `CA-01`, `CA-02`, `CA-05` | `400` y `404` de `DELETE /tasks/{id}` |
| `RS-01` | `US-01`, `US-02` y `US-03`: `CA-04` | `401` de las tres operaciones |
| `RS-02` | `US-02` y `US-03`: `CA-03` | `403` de `GET /tasks/{id}` y `DELETE /tasks/{id}` |
| `RS-03` | `US-04`: `CA-01`, `CA-02` | Todos los anteriores y cualquier `5xx` que aparezca |

El código de cada rechazo se comprueba en `US-01` a `US-03`, con prioridad `Must`. `US-04` comprueba el contenido del error, con prioridad `Should`.

---

## 5. Checklist de Definition of Ready (DoR) para Pase a Diseño
- [x] Historia redactada en el formato canónico (Como / Quiero / Para).
- [x] Criterios de aceptación testeables y sin ambigüedades.
- [x] Gaps y riesgos del `informe-analisis.md` mitigados o resueltos: `RES-01` a `RES-08`.
- [x] No existen dependencias técnicas o de negocio bloqueantes sin resolver: `DEC-01` a `DEC-16` resueltas. La ejecución queda sin envío real (`DEC-15`).
- [x] Se identificaron los datos de prueba requeridos: usuarios y tokens sintéticos por variables de entorno (`DEC-09`).
- [x] Los criterios de API y seguridad citan el contrato o la regla de la que sale su resultado.
- [x] El backlog está ordenado por prioridad: `Must` (`US-01` a `US-03`) y `Should` (`US-04`).

---

## 6. Siguiente Paso en el Flujo
El backlog pasa a **`qa-quality-gate`**. Con dictamen `PASS`, lo consume **`qa-diseno`**.

### DoD Funcional (Definition of Done)
- [ ] Toda historia `US-XX` priorizada `Must` o `Should` cuenta con estrategia de pruebas y trazabilidad en la RTM de `qa-diseno`.
- [ ] Cada criterio `CA-NN` de cada historia tiene al menos una prueba diseñada que lo ejerza.
- [ ] Cada `RES-XX` de la sección 2 tiene un caso de prueba de borde o negativa asociado, o está justificadamente excluido con su motivo.
- [ ] No quedan decisiones `No declarado` ni preguntas bloqueantes abiertas antes de dar por terminada la etapa correspondiente.
- [ ] El `Estado del Backlog` de la sección 1 permanece sincronizado con el resultado real del checklist DoR de la sección 5.
