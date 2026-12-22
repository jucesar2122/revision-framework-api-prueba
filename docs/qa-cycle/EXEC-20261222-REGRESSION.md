# Informe Técnico de Ejecución de Pruebas: EXEC-20261222-REGRESSION

> **Constancia:** esta ejecución se hizo contra un **simulador local** (`simulador/servidor.mjs`, en `localhost`) y **no contra una API productiva ni contra la API real**. El simulador se escribió a partir del mismo contrato y las mismas reglas que los casos. Los resultados muestran que la suite funciona y coincide con esas fuentes. El comportamiento de la API real sigue `No declarado`.

## 1. Metadatos de la Corrida

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Perfil Ejecutado** | Regression, suite completa sin filtro de etiquetas |
| **Entorno de Pruebas** | Simulador local, `http://localhost:4010`, contrato `1.0.0` |
| **Autorización** | Julio Delamar, 2026-12-22, solo contra el simulador local (`DEC-22`) |
| **Fecha y Hora de Inicio** | 2026-12-22 18:32:23 (UTC-3) |
| **Duración Total** | 4.1 s |
| **Workers / Concurrencia** | 2 workers |
| **Navegadores / Clientes** | API, sin navegador |
| **Runner Tecnológico** | Playwright 1.66.1 |
| **Reintentos** | 0 |

`project.target_url` es `https://api-prueba.local`. Para esta corrida `BASE_URL` apuntó al simulador por la autorización de `DEC-22`. No se envió ninguna petición a `https://api-prueba.local`.

---

## 2. Métricas Técnicas de la Corrida

| Total Ejecutados | Passed | Failed | Flaky | Skipped | Tasa de Aprobación |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **22** | 22 | 0 | 0 | 0 | **100.0%** |

Las métricas cuentan casos. Los 22 casos tienen 45 variantes: 45 `PASSED` y 0 `FAILED`. Un caso toma el peor estado de sus variantes.

**Conciliación:** 22 pedidos = 22 ejecutados + 0 faltantes. Huérfanos: 0.

---

## 3. Matriz de Resultados por Caso de Prueba

Entre paréntesis, la cantidad de variantes. La duración es la suma de sus variantes.

| ID Caso | Nombre de la Prueba | Duración (ms) | Intentos | Estado | Evidencia / Traza |
| :---: | :--- | :---: | :---: | :---: | :--- |
| `TC-001` | Crear una tarea con title y status válidos (2) | 45 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-002` | Crear una tarea con title en los límites válidos (2) | 22 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-003` | Rechazar la creación sin title (1) | 6 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-004` | Rechazar un title fuera de los límites (2) | 11 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-005` | Rechazar un title que no es texto (1) | 4 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-006` | Rechazar un status fuera del enum (1) | 4 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-007` | Asignar pending cuando se omite status (1) | 74 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-008` | Rechazar la creación sin un token válido (3) | 13 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-009` | Consultar una tarea propia (1) | 136 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-010` | Responder 404 al consultar una tarea inexistente (1) | 124 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-011` | Impedir la consulta de una tarea ajena (1) | 21 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-012` | Rechazar la consulta sin un token válido (3) | 60 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-013` | Rechazar la consulta con un id que no es entero (2) | 20 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-014` | Eliminar una tarea propia (1) | 14 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-015` | Responder 404 al eliminar una tarea inexistente (1) | 12 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-016` | Impedir la eliminación de una tarea ajena (1) | 13 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-017` | Rechazar la eliminación sin un token válido (3) | 49 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-018` | Rechazar la eliminación con un id que no es entero (2) | 8 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-019` | Revisar el contenido de los errores 400 (3) | 30 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-020` | Revisar el contenido de los errores 401 (9) | 100 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-021` | Revisar el contenido de los errores 403 (2) | 22 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |
| `TC-022` | Revisar el contenido de los errores 404 (2) | 26 | 1 | `PASSED` | `EXEC-20261222-resultados.json` |

---

## 4. Detalle Técnico de Fallos y Errores

Sin fallos en esta corrida.

**Incidencias previas a la corrida:** dos intentos de lanzamiento se detuvieron antes de ejecutar pruebas, porque la terminal no encontró `curl.exe` ni `cmd`. Se usó Node en su lugar. No se modificaron `src/` ni `tests/`.

---

## 5. Evidencias

En `docs/qa-cycle/evidencia/`:
- `EXEC-20261222-resultados.json`: salida del runner.
- `EXEC-20261222-consola.log`: consola del runner.
- `EXEC-20261222-simulador.log`: 110 peticiones recibidas, incluida la comprobación previa. Registra método, ruta y código, sin cabeceras ni cuerpos. Terminó con 0 tareas en memoria: la limpieza fue completa.

Los cuatro tokens son sintéticos y viven en `.env`, excluido de git. Se comprobó que no aparecen en las evidencias, el código ni los informes.

Traza de Playwright: no se generó. La suite no usa navegador y sus peticiones salen por `fetch`, que la traza no registra.

## 6. Límites de esta evidencia
- El simulador y los casos comparten fuentes, así que un error de interpretación común a ambos no se detectaría.
- El simulador reconoce los tokens inválido y vencido por su valor. No comprueba firma ni fecha de vencimiento.
- El contenido de los errores (`TC-019` a `TC-022`) es el del simulador. La API real puede devolver otro.
- La corrida no mide si la suite detecta defectos, porque no se introdujo ninguno.
