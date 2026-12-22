# Informe de Mutación y Detección: MUTACION-20261222

> **Constancia:** estas corridas se hicieron contra **copias del simulador local con defectos intencionales**, en `localhost`. No se probó una API productiva ni la API real. Los fallos de este informe son esperados y **no son defectos del producto**. Quedan fuera de `resumen-ejecucion.json` y de las métricas de `qa-reporte`.

## 1. Resultado
La suite detectó los 3 defectos. Fallaron las 12 variantes previstas y ninguna más.

| Copia | Defecto intencional | Casos que fallan | Variantes que fallan | Duración (s) | Resultado |
| :---: | :--- | :---: | :---: | :---: | :---: |
| `M1` | Acceso cruzado: `200` y `204` en lugar de `403` | 3 | 4 de 45 | 7.0 | **Detectado** |
| `M2` | El error `404` expone SQL y una traza | 1 | 2 de 45 | 5.3 | **Detectado** |
| `M3` | `403` en lugar de `404`, y `status` omitido queda en `done` | 5 | 6 de 45 | 9.7 | **Detectado** |

**Referencia sin defectos:** `EXEC-20261222-REGRESSION`, 22 de 22 casos `PASSED` con la misma suite.

## 2. Detección por cambio

| Cambio | Regla o decisión | Casos que lo detectan | Evidencia del fallo |
| :--- | :---: | :--- | :--- |
| M1: `GET` de tarea ajena | `RS-02` | `TC-011`, `TC-021` | Esperado `403`, recibido `200` |
| M1: `DELETE` de tarea ajena | `RS-02`, `DEC-07` | `TC-016`, `TC-021` | Esperado `403`, recibido `204` |
| M2: SQL y traza en el `404` | `RS-03`, `DEC-05` | `TC-022` (2 variantes) | «contiene stack trace» y «contiene SQL» |
| M3: `404` cambiado por `403` | `RN-02`, `DEC-01`, `DEC-02` | `TC-010`, `TC-014`, `TC-015`, `TC-022` (2 variantes) | Esperado `404`, recibido `403` |
| M3: valor por defecto de `status` | `DEC-13` | `TC-007` | Esperado `pending`, recibido `done` |

## 3. Cómo se hizo
- **Autorización:** Julio Delamar, 2026-12-22 (`DEC-23`).
- **Predicción previa:** los casos que debían fallar se guardaron antes de correr, en `MUT-20261222-prediccion.json`.
- **Aislamiento:** cada copia está en `mutantes/`, con su puerto (4011, 4012 y 4013), proceso y memoria. Corrieron una por vez.
- **Criterio de detección:** el caso falla por la aserción que corresponde al defecto. Un caso bloqueado no contaría, y no hubo ninguno.
- **Sin cambios:** `src/`, `tests/`, el simulador original, el contrato y los resultados de la corrida anterior tienen la misma huella antes y después.
- **Cierre:** las tres copias quedaron detenidas y con 0 tareas en memoria.

## 4. Hallazgos sobre la suite
1. **La fuga la detecta un solo caso.** `TC-022` tiene prioridad `Should`. Una corrida filtrada por `@must` no la vería, porque `TC-010` y `TC-015` revisan solo el código de los `404`.
2. **`@smoke` detecta solo uno de los tres defectos:** el `404` de M3, con `TC-014`. El acceso cruzado y la fuga necesitan la regresión completa.
3. **El valor `pending` depende de un solo caso**, `TC-007`.

En M3, 5 variantes anotaron «limpieza pendiente». Es un efecto del defecto: al borrar una tarea ya eliminada, la copia responde `403` en lugar de `404`.

## 5. Límites
- Son 3 defectos elegidos, con 5 cambios de comportamiento. No equivalen a una medición de mutación de toda la suite.
- Las copias, el simulador y las pruebas tienen el mismo autor. Un defecto pensado por otra persona sería una prueba más exigente.
- La fuga usa SQL en mayúsculas. Los patrones de `DEC-19` no reconocen SQL en minúsculas.
- El resultado no dice nada sobre la API real, que sigue `No declarado`.

## 6. Evidencias
En `docs/qa-cycle/evidencia/`, para cada copia (`M1`, `M2`, `M3`): `MUT-20261222-<copia>-resultados.json`, `-consola.log`, `-simulador.log` y el cambio exacto en `MUT-20261222-<copia>.diff`.
