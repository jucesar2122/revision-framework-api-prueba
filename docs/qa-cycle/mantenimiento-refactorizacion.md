# Bitácora de Mantenimiento y Refactorización: Gestor de Tareas API (Prueba) / Tareas

## 1. Metadatos del Mantenimiento

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Tipo de Mantenimiento** | Evolutivo |
| **Fecha de Ejecución** | 2026-12-22 |
| **Arquitecto de Mantenimiento** | Senior QA Automation Maintainability Architect |
| **Fuente de Requerimientos** | `retrospectiva-calidad.md`, `ACT-01`, `ACT-03` y `ACT-04`. Autorización: `DEC-28` y `DEC-29` |
| **Framework Evaluado** | Playwright + TypeScript |

---

## 2. Resumen de Optimizaciones y Resultados

| Área de Mejora | Cantidad / Valor Previo | Cantidad / Valor Posterior | Impacto Logrado |
| :--- | :---: | :---: | :--- |
| **Selectores Frágiles Refactorizados** | 0 | 0 | No aplica: la suite no usa interfaz |
| **Casos Flaky Mitigados** | 0 | 0 | Sin casos inestables en 10 corridas contra el simulador (`ACT-02`) |
| **Pruebas Podadas / Deprecadas** | — | 0 | Siguen los 22 casos y las 45 variantes |
| **Tiempo de Ejecución Estimado** | 4.1 s | 3.7 s | `No declarado`: una corrida de cada una no alcanza para afirmar un ahorro |
| **Casos `@must` que detectan la fuga de `M2`** | 0 | 2 | `TC-010` y `TC-015` |
| **Casos `@smoke` que detectan el acceso cruzado de `M1`** | 0 | 1 | `TC-011` |

---

## 3. Detalle de Refactorizaciones Realizadas

### 3.0. Cambios de código

| Acción | Archivo | Cambio |
| :---: | :--- | :--- |
| `ACT-01` | `tests/api/consultar-tarea.spec.ts`, `tests/api/eliminar-tarea.spec.ts` | `TC-010` y `TC-015` usan `verificarError` en lugar de `verificarCodigo`. Comprueba el mismo código y suma el contenido |
| `ACT-03` | `tests/api/consultar-tarea.spec.ts` | `TC-011` suma `@smoke` y conserva sus demás etiquetas. Se eligió porque solo consulta |
| `ACT-04` | `src/fixtures/contenido-error.ts` | 5 patrones de SQL que ignoran mayúsculas. Los anteriores siguen igual |

**Cómo decide `ACT-04`:** exige la forma de una sentencia. `select id from tasks` cuenta como SQL y `please select one from below` no. Puede marcar una frase en inglés muy parecida a SQL, como `select status from cart`. En ese caso conviene revisar el mensaje a mano.

**Dependencias:** sin cambios. **Contrato:** `1.0.0`, sin cambios.

### 3.1. Localizadores Estabilizados (Anti-Flakiness)
No aplica.

### 3.2. Poda de Pruebas y Consolidación (Test Pruning)
Ninguna.

### 3.3. Optimización de Estado y Autenticación
Sin cambios.

### 3.4. Pruebas Silenciadas (tickets `DEF-XX`)
Ninguna.

### 3.5. Acciones Abiertas
| Acción | Responsable | Estado |
| :--- | :--- | :--- |
| ACT-01: @must detecta la fuga de datos en el error 404 | QA | Cerrada |
| ACT-03: @smoke incluye el acceso cruzado de TC-011 | QA | Cerrada |
| ACT-04: detectar SQL en minúsculas, comprobado con la copia M4 | QA | Cerrada |
| ACT-02: medir la flakiness con 10 corridas completas seguidas; resultado 0% | QA | Cerrada |
| ACT-05: definir un entorno de la API real y autorizar una corrida contra él. Pendiente externo: no hay entorno | Product Owner y QA | Abierta |

---

## 4. Verificación de Preservación de Cobertura RTM

- [x] Cobertura de casos `Must` / Críticos preservada al 100%: 18 de 18, `PASSED` contra el simulador.
- [x] Cero aserciones relajadas o debilitadas. Se revisó el diff completo de `src/` y `tests/`: ninguna comprobación se quitó.
- [x] Suite verificada localmente y lista para el siguiente ciclo de pruebas — evidencia: `playwright test --reporter=list,json` → 45 de 45 variantes `PASSED`, log en `docs/qa-cycle/evidencia/MNT-20261222-SIM-consola.log`. Es un simulador local, no la API real.
- [x] `resumen-mantenimiento.json` validado contra `assets/mantenimiento-schema.json` con validador draft-07, sin errores.

**Detección:** `MUTACION-20261222-POST-MANTENIMIENTO.md`. **Comprobación de `ACT-04`:** 16 sentencias SQL detectadas y 11 frases normales sin falsos positivos, sobre la función y sin red. Después, la copia `M4` fue detectada por `TC-010`, `TC-015` y `TC-022`. **Estabilidad (`ACT-02`):** `ESTABILIDAD-20261222-10-CORRIDAS.md`.
