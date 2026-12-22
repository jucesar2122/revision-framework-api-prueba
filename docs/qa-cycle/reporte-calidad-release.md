# Reporte Ejecutivo de Calidad de Release: Gestor de Tareas API (Prueba)

> **Alcance de la evidencia:** los resultados vienen de un **simulador local**, no de una API productiva ni de la API real. El dictamen califica esa corrida y no autoriza publicar una API real.

## 1. Metadatos del Reporte

| Atributo | Detalle |
| :--- | :--- |
| **Proyecto** | Gestor de Tareas API (Prueba) |
| **Versión / Build Evaluada** | `No declarado`. Contrato: `1.0.0` |
| **Fecha de Emisión** | 2026-12-22 |
| **Responsable de QA** | Senior QA Quality Intelligence Lead |
| **Corrida Técnica de Referencia** | `EXEC-20261222-REGRESSION` |
| **Ambiente Evaluado** | Simulador local en `http://localhost:4010` |
| **Aprobación humana del reporte** | `No declarado` |

---

## 2. Resumen Ejecutivo y Dictamen de Release

### 2.1. Dictamen Oficial de Calidad

> **VEREDICTO DE RELEASE:** `APROBADO PARA RELEASE (GO)`
> **Regla de Precedencia Aplicada:** 3
> **Justificación:** Regla 3: aprobación de 100% (mínimo 95%), 22 de 22 pruebas de severidad Alta ejecutadas, 0 defectos Críticos o Altos abiertos y flakiness de 0% (máximo 2%). La evidencia es de un simulador local: no autoriza el release de una API real.

Reemplaza el dictamen `APROBADO CON OBSERVACIONES` (Regla 2) emitido antes, el mismo día. Cambiaron dos datos declarados por el usuario, `DEC-24` y `DEC-25`. Los resultados de la corrida son los mismos.

### 2.2. Síntesis para Stakeholders
La suite cubre crear, consultar y eliminar tareas, además del contenido de los errores. Los 22 casos pasaron contra el simulador, sin defectos registrados.

El riesgo principal es que la API real no se probó. El simulador y las pruebas salen del mismo contrato, así que este resultado confirma que ambos coinciden, no que la API real se comporte igual. Como dato complementario, la suite detectó 3 defectos intencionales en copias del simulador (`MUTACION-20261222-DETECCION.md`). **Los defectos intencionales no entran en el KPI de release**: ni en la aprobación, ni en los defectos, ni en el dictamen (`DEC-26`).

Antes de publicar una API real hace falta una corrida contra ella, con autorización.

**Observaciones:**
- **Severidad y prioridad:** los 22 casos son de severidad Alta (`DEC-24`). `TC-019` a `TC-022` siguen como `Should` en el backlog.
- **Fuga de datos y `@must`:** `TC-022` es el único caso que detectó la fuga en el error `404`, y `@must` lo deja fuera. Una corrida filtrada así puede salir verde con la fuga presente.
- **Flakiness:** el 2 % es un umbral inicial sin medición empírica previa (`DEC-25`). El 0 % sale de una sola corrida sin reintentos, así que cumple el criterio y todavía no demuestra estabilidad. Medición posterior al dictamen: 0 % en 10 corridas contra el simulador (`ESTABILIDAD-20261222-10-CORRIDAS.md`).
- **Plan:** estaba en borrador al emitir este dictamen. Julio Delamar aprobó la v1.3 después, el 2026-12-22 (`DEC-27`).
- **Mantenimiento posterior:** desde `DEC-28`, `@must` detecta la fuga en el error `404`. El dictamen sigue basado en la corrida original; la suite endurecida también pasó completa (`EXEC-20261222-POST-MANTENIMIENTO.md`).

**Custodia:** el registro de ejecución no cita reglas de negocio; su trazabilidad está en `TRACE-MATRIX.md`. La corrida tuvo 0 casos omitidos. `listo_para_retro` está en `true`.

---

## 3. Cuadro de Mando de Calidad (Quality Scorecard)

| Métrica Evaluada | Meta Planificada | Resultado Obtenido | Estado |
| :--- | :---: | :---: | :---: |
| **Ejecución de Pruebas de Severidad Alta** | 100% | 100 (22 de 22, `DEC-24`) | Cumple |
| **Tasa Global de Aprobación (`pass_rate`)** | >= 95 | 100 | Cumple |
| **Defectos Críticos / Bloqueantes Abiertos** | 0 | 0 | Cumple |
| **Defectos de Severidad Alta Abiertos** | 0 | 0 | Cumple |
| **Tasa de Flakiness (`flakiness_rate`)** | < 2 | 0 | Cumple |

Este cuadro usa solo `EXEC-20261222-REGRESSION`. Las corridas de mutación quedan fuera.

### 3.1. Registro de umbrales

| Umbral | Valor efectivo | Origen | Registro |
| :--- | :---: | :---: | :--- |
| `pass_rate_min` | 95 | `plan` | Declarado en el Plan: 95 |
| `flakiness_max` | 2 | `plan` | Declarado en el Plan: 2 |

`pass_rate_min` es un valor fijo de la plantilla del plan. `flakiness_max` lo declaró el usuario.

### 3.2. Conciliación de casos

| N pedidos | M reflejados | X faltantes | Huérfanos |
| :---: | :---: | :---: | :---: |
| 22 | 22 | 0 | 0 |

- Pedidos: `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008`, `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013`, `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018`, `TC-019`, `TC-020`, `TC-021`, `TC-022`
- Reflejados: `TC-001`, `TC-002`, `TC-003`, `TC-004`, `TC-005`, `TC-006`, `TC-007`, `TC-008`, `TC-009`, `TC-010`, `TC-011`, `TC-012`, `TC-013`, `TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018`, `TC-019`, `TC-020`, `TC-021`, `TC-022`
- Faltantes: ninguno
- Huérfanos: ninguno

---

## 4. Clasificación y Estado de Defectos

Sin defectos en la corrida de referencia. Los 3 defectos intencionales de las copias no son defectos del producto y no se clasifican aquí.

---

## 5. Recomendaciones y Próximos Pasos

1. Correr la regresión completa antes de cada entrega, sin filtrar por `@must` ni `@smoke`, hasta resolver la observación sobre la fuga de datos.
2. Medir la flakiness con corridas repetidas y confirmar o ajustar el 2 %.
3. Definir la aprobación humana del plan.
4. Autorizar una corrida contra la API real cuando exista un entorno disponible.
5. Pasar a la Etapa 7, `qa-retro`, autorizada en `DEC-26`.
