# Plan de Pruebas de QA: Gestor de Tareas API (Prueba) / Tareas

> **Estado: APROBADO**, v1.3, Julio Delamar, 2026-12-22 (`DEC-27`). Actualizado con `registro-decisiones.md`. Las decisiones `DEC-01` a `DEC-28` están resueltas. El dictamen vigente está en `dictamen-compuerta.md`.
## 1. Información General y Metadatos

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Módulo / Componente** | Tareas (`/tasks`) |
| **Versión del Plan** | v1.3. Cambia solo `flakiness_max` respecto de la v1.2 (`DEC-25`) |
| **Fecha de Emisión** | 2026-12-22 |
| **Autor / Rol** | Senior QA Test Lead |
| **Documento Fuente** | `docs/documento-funcional.md` (Versión: No declarado) |
| **Calendario / Hitos** | No declarado |
| **Recursos Asignados** | No declarado |

---

## 2. Alcance de las Pruebas (Scope)

La seguridad se limita a `authorized_scope` («Entorno local de prueba — endpoints /tasks»), autorizado por Julio Delamar. `https://api-prueba.local` se usa solo como entorno local o simulado, sin envío real (`DEC-15`).

### 2.1. Dentro de Alcance (In-Scope)
| ID | Módulo / Funcionalidad | Descripción del Alcance de Prueba | Documento Fuente (Cita / Sección) |
| :---: | :--- | :--- | :--- |
| `SCP-01` | Crear tarea | `POST /tasks`: respuestas y cuerpo contra el contrato | `RN-01`; `docs/openapi.yaml`, `POST /tasks` |
| `SCP-02` | Consultar tarea | `GET /tasks/{id}`: respuestas y cuerpo contra el contrato | `RN-02`; `docs/openapi.yaml`, `GET /tasks/{id}` |
| `SCP-03` | Eliminar tarea | `DELETE /tasks/{id}`: respuestas contra el contrato | `RN-03`; `docs/openapi.yaml`, `DELETE /tasks/{id}` |
| `SCP-04` | Autenticación | Acceso sin token y con token inválido o vencido | `RS-01`; respuestas `401` del contrato |
| `SCP-05` | Autorización | Acceso a tareas de otro usuario | `RS-02`; respuestas `403` de `GET /tasks/{id}` y `DELETE /tasks/{id}` |
| `SCP-06` | Exposición de datos | Respuestas de error sin trazas internas ni datos de otros usuarios | `RS-03` |
| `SCP-07` | Entrada malformada | Datos inválidos en `POST /tasks` y formato de `id` inválido en `GET /tasks/{id}` y `DELETE /tasks/{id}` | `docs/openapi.yaml`, respuestas `400` de las tres operaciones |
| `SCP-08` | Secretos en el código | Revisión del código de pruebas que se genere | `security.validation_required: true`; `rules/AGENTS.md` §6 |

### 2.2. Fuera de Alcance (Out-of-Scope)
| ID | Elemento Excluido | Justificación Técnica / Operativa |
| :---: | :--- | :--- |
| `OOS-01` | Pentesting | Excluido por `rules/AGENTS.md` §6 |
| `OOS-02` | Fuerza bruta | Excluido por `rules/AGENTS.md` §6 |
| `OOS-03` | Denegación de servicio | Excluido por `rules/AGENTS.md` §6 |
| `OOS-04` | Rendimiento y carga | Ningún requisito lo pide |
| `OOS-05` | Interfaz de usuario | El stack es `api-rest` y ninguna fuente describe pantallas |
| `OOS-06` | Edición de tareas | `RS-02` menciona «modificar», y ninguna fuente declara una operación de edición |

---

## 3. Matriz de Evaluación de Riesgos

| ID | Riesgo Identificado | Categoría | Probabilidad | Impacto | Nivel | Estrategia de Mitigación |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `RSK-01` | Resultado esperado contradictorio en `GET /tasks/{id}` (`AMB-01`) | Técnico | Baja | Medio | Bajo | Aplicada: `DEC-01` fija `404` y el contrato está corregido |
| `RSK-02` | Eliminación sin contrato (`GAP-01`) | Alcance | Baja | Medio | Bajo | Aplicada: la operación está en el contrato (`DEC-12`) |
| `RSK-03` | Eliminación de una tarea ajena sin respuesta inequívoca (`AMB-02`) | Negocio | Baja | Alto | Medio | Aplicada: `DEC-07` fija `403` y el contrato lo declara |
| `RSK-04` | Usuarios y tokens de prueba sin cargar en el entorno (`RIE-04`) | Operativo | Media | Alto | Alto | Cargar credenciales sintéticas por variables de entorno (`DEC-09`) |
| `RSK-05` | Disponibilidad del entorno local o simulado sin declarar | Operativo | Media | Alto | Alto | Mantener la ejecución `No declarado` y sin envío real (`DEC-15`) |

---

## 4. Estrategia y Enfoque de Pruebas

* **Niveles de Prueba:** Pruebas de Integración de API.
* **Tipos de Prueba Incluidos:** Pruebas funcionales, validación de contrato, controles básicos de seguridad y regresión.
* **Tipos de Prueba Excluidos:** Los de la sección 2.2.
* **Técnicas de Diseño:** Particiones de equivalencia, análisis de valores límite y pruebas basadas en especificación.

---

## 5. Criterios de Aceptación y Gobernanza del Proceso

> Los porcentajes y tiempos de esta sección son valores fijos de la plantilla y del esquema de `qa-planificacion`. La excepción es `flakiness_max`, declarado por el usuario en `DEC-25`.

### 5.1. Criterios de Entrada (Entry Criteria)
1. Ambiente de pruebas disponible y verificado mediante Smoke Test positivo.
2. Requisitos y especificaciones aprobados en estado Definition of Ready.
3. Datos de prueba necesarios accesibles o generadores activos.

### 5.2. Criterios de Suspensión y Reanudación
* **Suspensión:** Bloqueo de más del 30% del alcance In-Scope (ítems `SCP-*`; cómputo: ítems bloqueados ÷ `total_in_scope` > 0,30) por defecto crítico o caída/inestabilidad del entorno > 2 horas.
* **Reanudación:** Despliegue de corrección validado por Smoke Test.

### 5.3. Criterios de Salida (Exit Criteria / Definition of Done)
1. **100%** de pruebas de severidad Alta ejecutadas.
2. **>= 95%** de pruebas totales con resultado Satisfactorio (Pass).
3. **0** defectos abiertos clasificados como Críticos o Altos.
4. **100%** de riesgos Críticos con mitigación verificada.
5. **Flakiness máximo permitido:** 2%. Umbral inicial, sin medición empírica previa (`DEC-25`).

> Los umbrales de esta sección se miden en la etapa de Ejecución/Reporte (`qa-ejecucion` / `qa-reporte`); esta etapa solo los declara, no diseña ni ejecuta casos de prueba (guardrail 1).

---

## 6. Recursos, Ambientes y Entregables

| Elemento | Estado / Detalle |
| :--- | :--- |
| **Ambientes de Prueba** | `https://api-prueba.local`, solo local o simulado, sin envío real (`DEC-15`). Disponibilidad: No declarado |
| **Herramientas de Soporte** | Stack `api-rest`, con Playwright + TypeScript (`DEC-21`). Gestor de defectos y repositorio: No declarado |
| **Entregables de QA** | Plan de Pruebas, Casos de Prueba Diseñados, Reporte de Ejecución y Métricas |
| **Responsables / Asignaciones** | No declarado |
