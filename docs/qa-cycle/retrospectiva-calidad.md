# Informe de Retrospectiva de Calidad: Gestor de Tareas API (Prueba) / Tareas

## 1. Metadatos de la Retrospectiva

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Ciclo / Sprint Evaluado** | Tareas (`/tasks`), contrato `1.0.0`. Sprint: `No declarado` |
| **Fecha de la Sesión** | 2026-12-22 |
| **Facilitador QA** | Senior QA Continuous Improvement Coach |
| **Participantes** | `No declarado`. Decisiones del ciclo: Julio Delamar |
| **Dictamen del Release Previo** | Aprobado (`GO`, Regla 3), solo sobre el simulador local |
| **Retrospectivas previas** | `No declarado` |

---

## 2. Análisis de Rendimiento del Ciclo (Métricas Clave)

| Indicador de Calidad | Valor Obtenido | Evaluación Cualitativa |
| :--- | :---: | :--- |
| **Defectos Detectados en Análisis (Shift-Left)** | 0 | Sin porcentaje: el reporte registra 0 defectos |
| **Defectos Detectados en Ejecución** | 0 | Sin porcentaje: el reporte registra 0 defectos |
| **Tasa de Flakiness Global** | 0% | Saludable (<2%), con una sola corrida sin reintentos |
| **Lead Time del Ciclo QA** | 0 días | Empezó y terminó el 2026-12-22. Duración prevista: `No declarado` |
| **Cumplimiento de Criterios de Salida** | 100% | Total: 5 de 5 criterios del reporte |

**Qué queda fuera de los contadores:**
- **7 hallazgos de especificación** del análisis: 5 vacíos y 2 ambigüedades. Se resolvieron con decisiones antes de escribir pruebas y el reporte no los cuenta como defectos.
- **3 defectos intencionales** de `MUTACION-20261222-DETECCION.md`. No entran en el KPI de release (`DEC-26`).

---

## 3. Dinámica Retrospectiva: Hallazgos Clave

### 3.1. Prácticas Exitosas (Keep Doing)
- **Compuerta antes del diseño.** Detuvo el ciclo tres veces (`BLOCK`, `BLOCK` y `HOLD`) hasta resolver las contradicciones. Una de ellas era el código para una tarea inexistente: `404` en el documento y `400` en el contrato (`AMB-01`).
- **Registro único de decisiones.** Cada resultado esperado se puede seguir hasta una regla o una decisión.
- **Mutación con predicción previa.** Los 12 fallos esperados se anotaron antes de correr y coincidieron con los obtenidos. También mostró el problema de la sección 4.
- **Tokens fuera de código y registros.** Se comprobó en cada corrida.

### 3.2. Puntos de Fricción y Desafíos (Stop / Improve)
- **Datos declarados tarde.** La severidad de los casos y `flakiness_max` se definieron durante el reporte, y obligaron a emitir el dictamen dos veces.
- **Sin entorno real.** Toda la evidencia viene de un simulador hecho a partir de las mismas fuentes que las pruebas.
- **Herramientas de la terminal.** Dos lanzamientos se detuvieron antes de probar porque faltaban `curl.exe` y `cmd`. Se resolvió con Node.

**Revisión de pruebas reparadas:** no hubo ninguna. `src/` y `tests/` no cambiaron desde la implementación, y la corrida tuvo 0 casos omitidos.

---

## 4. Análisis de Causa Raíz (RCA - 5 Whys)

El reporte tiene 0 defectos, así que la regla de selección no aporta ninguno. Se analiza una incidencia de proceso, por la observación de `DEC-24`.

### 4.1. Incidencia Analizada: una corrida `@must` no detecta la fuga de datos en el error `404`
1. *¿Por qué ocurrió el fallo?* -> Solo `TC-022` detectó la fuga, y su etiqueta es `@should`.
2. *¿Por qué no se previno?* -> `TC-010` y `TC-015`, que sí son `@must`, revisan el código `404` y no el contenido.
3. *¿Por qué no se detectó antes?* -> La regresión completa incluye `TC-022`, así que el hueco solo aparece al filtrar. Se vio al analizar la mutación por etiqueta.
4. *¿Por qué faltó esa salvaguarda?* -> Las etiquetas salieron de la prioridad del backlog (`DEC-16`), y la severidad se declaró después (`DEC-24`).
5. *Causa Raíz Fundamental:* -> **El proceso asignó etiquetas de ejecución a partir de la prioridad del backlog, sin un paso que las contraste con la severidad del riesgo que cubre cada caso.**

---

## 5. Plan de Acción de Mejora Continua (SMART)

Roles y plazos son una propuesta, a confirmar por el equipo. El calendario del proyecto sigue `No declarado`, por eso los plazos son hitos.

| ID | Acción de Mejora (Específica) | Métrica / KPI de Éxito | Rol Responsable | Plazo Límite |
| :---: | :--- | :--- | :--- | :---: |
| `ACT-01` | Lograr que una corrida `@must` detecte la fuga de datos en errores. Dos caminos: sumar la revisión de contenido a `TC-010` y `TC-015`, o pasar US-04 a `Must` | La corrida `@must` contra la copia M2 falla en al menos 1 caso, y contra el simulador sin defectos pasa completa | QA; Product Owner si cambia la prioridad | Etapa 8 de este ciclo |
| `ACT-02` | Medir la flakiness con 10 corridas completas seguidas contra el simulador local, sin cambios entre ellas | 10 corridas registradas, porcentaje de casos con resultados distintos calculado, y el 2 % confirmado o ajustado con una decisión | QA | Antes del próximo reporte de calidad |
| `ACT-03` | Incluir un caso de acceso cruzado, `TC-011` o `TC-016`, en `@smoke` | La corrida `@smoke` contra la copia M1 falla en al menos 1 caso | QA | Etapa 8 de este ciclo |
| `ACT-04` | Ampliar los patrones de `DEC-19` para reconocer SQL en minúsculas | Una copia que expone SQL en minúsculas es detectada, y los 22 casos siguen `PASSED` contra el simulador | QA, con confirmación de quien decidió `DEC-19` | Etapa 8 de este ciclo |
| `ACT-05` | Definir un entorno de la API real y autorizar una corrida completa contra él | 22 casos con resultado y evidencia, en un informe que nombre ese entorno | Product Owner y QA | Antes de decidir la publicación de una API real |

### 5.1. Seguimiento al 2026-12-22, después de `qa-mantenimiento`

| ID | Estado | Detalle |
| :---: | :--- | :--- |
| `ACT-01` | Cerrada | `@must` contra `M2` falla en `TC-010` y `TC-015`; contra el simulador pasa completa |
| `ACT-02` | Cerrada | 10 corridas contra el simulador: 0 de 22 casos inestables, 0%. Se mantiene el umbral de 2 % |
| `ACT-03` | Cerrada | `@smoke` contra `M1` falla en `TC-011` |
| `ACT-04` | Cerrada | La copia `M4`, con SQL en minúsculas, es detectada por `TC-010`, `TC-015` y `TC-022`. Los 22 casos siguen `PASSED` contra el simulador |
| `ACT-05` | Pendiente externo: falta un entorno de la API real | Único pendiente del ciclo. Rol propuesto: Product Owner y QA |

---

## 6. Traspaso a Mantenimiento (Backlog de Refactorización)

- [x] TC-022 es el único caso que revisa el contenido del 404 y queda fuera de @must (ACT-01).
- [x] @smoke no incluye ningún caso de acceso cruzado (ACT-03).
- [x] Los patrones de SQL solo reconocen mayúsculas (ACT-04).
- [ ] El simulador y sus copias se mantienen a mano: un cambio en las reglas del contrato exige revisarlos.
- [ ] Las respuestas 5xx no tienen un caso propio, porque el contrato no las declara.

Esta etapa no aplicó ningún cambio de código. La Etapa 8, `qa-mantenimiento`, se autorizó después (`DEC-28`). Lo marcado se aplicó ahí.
