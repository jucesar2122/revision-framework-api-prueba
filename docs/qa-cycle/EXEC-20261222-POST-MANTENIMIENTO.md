# Informe Técnico de Ejecución de Pruebas: EXEC-20261222-POST-MANTENIMIENTO

> **Constancia:** corrida contra un **simulador local** en `localhost`, no contra una API productiva ni contra la API real. El dictamen de `reporte-calidad-release.md` sigue basado en `EXEC-20261222-REGRESSION`. Esta corrida comprueba que la suite sigue pasando después de `qa-mantenimiento`.

## 1. Metadatos de la Corrida

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Perfil Ejecutado** | Regression, suite completa sin filtro de etiquetas |
| **Entorno de Pruebas** | Simulador local, `http://localhost:4010`, contrato `1.0.0` |
| **Autorización** | Julio Delamar, 2026-12-22 (`DEC-28`) |
| **Fecha y Hora de Inicio** | 2026-12-22 18:49:44 (UTC-3) |
| **Duración Total** | 3.7 s |
| **Workers / Concurrencia** | 2 workers |
| **Navegadores / Clientes** | API, sin navegador |
| **Runner Tecnológico** | Playwright 1.66.1 |
| **Reintentos** | 0 |

---

## 2. Métricas Técnicas de la Corrida

| Total Ejecutados | Passed | Failed | Flaky | Skipped | Tasa de Aprobación |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **22** | 22 | 0 | 0 | 0 | **100.0%** |

Los 22 casos tienen 45 variantes, todas `PASSED`. **Conciliación:** 22 pedidos = 22 ejecutados + 0 faltantes. Huérfanos: 0.

---

## 3. Matriz de Resultados por Caso de Prueba

Entre paréntesis, la cantidad de variantes. La duración es la suma de sus variantes.

| ID Caso | Nombre de la Prueba | Duración (ms) | Intentos | Estado | Evidencia / Traza |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `TC-001` | Crear una tarea con title y status válidos (2) | 41 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-002` | Crear una tarea con title en los límites válidos (2) | 26 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-003` | Rechazar la creación sin title (1) | 7 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-004` | Rechazar un title fuera de los límites (2) | 12 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-005` | Rechazar un title que no es texto (1) | 11 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-006` | Rechazar un status fuera del enum (1) | 5 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-007` | Asignar pending cuando se omite status (1) | 13 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-008` | Rechazar la creación sin un token válido (3) | 14 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-009` | Consultar una tarea propia (1) | 165 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-010` | Responder 404 al consultar una tarea inexistente (1) | 218 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-011` | Impedir la consulta de una tarea ajena (1) | 14 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-012` | Rechazar la consulta sin un token válido (3) | 40 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-013` | Rechazar la consulta con un id que no es entero (2) | 11 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-014` | Eliminar una tarea propia (1) | 12 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-015` | Responder 404 al eliminar una tarea inexistente (1) | 11 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-016` | Impedir la eliminación de una tarea ajena (1) | 12 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-017` | Rechazar la eliminación sin un token válido (3) | 41 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-018` | Rechazar la eliminación con un id que no es entero (2) | 10 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-019` | Revisar el contenido de los errores 400 (3) | 24 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-020` | Revisar el contenido de los errores 401 (9) | 179 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-021` | Revisar el contenido de los errores 403 (2) | 22 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |
| `TC-022` | Revisar el contenido de los errores 404 (2) | 31 | 1 | `PASSED` | `MNT-20261222-SIM-resultados.json` |

---

## 4. Detalle Técnico de Fallos y Errores

Sin fallos en esta corrida.

**Evidencias** en `docs/qa-cycle/evidencia/`: `MNT-20261222-SIM-resultados.json`, `-consola.log` y `-simulador.log`. El simulador terminó con 0 tareas.
