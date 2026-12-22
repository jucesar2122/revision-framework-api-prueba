# Informe de Mutación y Detección: MUTACION-20261222-POST-MANTENIMIENTO

> **Constancia:** corridas contra las **copias del simulador con defectos intencionales** (`M1` a `M4`), en `localhost`. `M1`, `M2` y `M3` son las mismas de `MUTACION-20261222-DETECCION.md`, sin cambios. `M4` se agregó después (`DEC-29`). Los fallos son esperados, no son defectos del producto y no entran en el KPI de release (`DEC-26`).

## 1. Resultado
La suite detectó los 4 defectos. Los fallos coincidieron con las predicciones guardadas antes de correr, en `MNT-20261222-prediccion.json` y `MNT-20261222-M4-prediccion.json`.

| Copia | Variantes que fallan, antes | Variantes que fallan, después | Casos que lo detectan ahora |
| :---: | :---: | :---: | :--- |
| `M1`, acceso cruzado | 4 de 45 | 4 de 45 | `TC-011`, `TC-016`, `TC-021` |
| `M2`, SQL y traza en el `404` | 2 de 45 | 4 de 45 | **`TC-010`, `TC-015`**, `TC-022` |
| `M3`, `404` y `pending` | 6 de 45 | 6 de 45 | `TC-007`, `TC-010`, `TC-014`, `TC-015`, `TC-022` |
| `M4`, SQL en minúsculas en el `404` | No existía | 4 de 45 | `TC-010`, `TC-015`, `TC-022` |

**`M4` y `ACT-04`:** la copia expone solo `select id, title, status from tareas where id = 1`, sin traza. El único hallazgo en los 4 fallos fue «contiene SQL». El detector anterior a `ACT-04`, con ese mismo mensaje, no encontraba nada.

## 2. Corridas filtradas

| Corrida | Servidor | Antes | Después |
| :--- | :--- | :--- | :--- |
| `@must` | Copia `M2` | No detectaba la fuga | **Detecta:** fallan `TC-010` y `TC-015` |
| `@smoke` | Copia `M1` | No detectaba el acceso cruzado | **Detecta:** falla `TC-011` |
| `@must` | Simulador sin defectos | — | 29 de 29 variantes `PASSED` |

El «antes» sale de las etiquetas de los casos que fallaron en la primera medición. No hubo corridas filtradas en ese momento.

## 3. Límites
- `M4` prueba una sentencia `select`. Las formas en minúsculas de `insert`, `update` y `delete` se comprobaron solo sobre la función, sin red.
- `@smoke` sigue sin detectar la fuga de `M2` ni el cambio de `pending` de `M3`. Tampoco incluye la eliminación de una tarea ajena (`TC-016`).
- Las copias, el simulador y las pruebas tienen el mismo autor.

**Evidencias** en `docs/qa-cycle/evidencia/`, con prefijo `MNT-20261222-`: `M1`, `M2`, `M3`, `M4`, `SIM-must`, `M2-must` y `M1-smoke`.
