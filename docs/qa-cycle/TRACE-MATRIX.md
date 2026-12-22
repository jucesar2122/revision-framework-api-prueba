# Matriz de Trazabilidad (RTM): Gestor de Tareas API (Prueba) / Tareas

- **Diseño:** `estrategia-pruebas.md`, `TP-GTAREAS-TASKS-V1.0`
- **Fecha:** 2026-12-22
- **Contenido aprobado por:** Julio Delamar, 2026-12-22 (`DEC-18`)
- **Decisión:** `APROBADO`. Condición de `DEC-20` cumplida por `DEC-21`
- **Total de casos:** 22

## Casos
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

## Cobertura por historia
| Historia | Prioridad | Criterios | Casos |
| :---: | :---: | :---: | :--- |
| `US-01` | `Must` | 5 de 5 | `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008` |
| `US-02` | `Must` | 5 de 5 | `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013` |
| `US-03` | `Must` | 5 de 5 | `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018` |
| `US-04` | `Should` | 2 de 2 | `TC-019`, `TC-020`, `TC-021`, `TC-022` |

## Cobertura por regla y resolución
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
