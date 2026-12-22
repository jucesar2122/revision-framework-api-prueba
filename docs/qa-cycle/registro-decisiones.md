# Registro de Decisiones: Gestor de Tareas API (Prueba)

- **Decide:** Julio Delamar. Rol en el proyecto: `No declarado`
- **Fecha:** 2026-12-22
- **Origen:** diez respuestas del usuario. La primera responde a las preguntas de `informe-analisis.md` y a `QG-07` de la compuerta V1.1. La segunda responde a `QG-01` a `QG-05` de la compuerta V1.2. La tercera autoriza el inicio del diseño. La cuarta aprueba el diseño con una condición. La quinta cumple esa condición e inicia la implementación. La sexta autoriza la ejecución contra un simulador. La séptima autoriza corridas contra copias con defectos intencionales. La octava declara severidad y `flakiness_max`, y autoriza la retrospectiva. La novena aprueba el plan y autoriza el mantenimiento. La décima autoriza la copia `M4` y las corridas de estabilidad

## Primera respuesta
La numeración de la respuesta difiere de la del informe. La correspondencia se hizo por tema.

| Decisión | N.º en la respuesta | Pregunta del informe | Hallazgo | Decisión registrada | Estado |
| :---: | :---: | :---: | :---: | :--- | :--- |
| `DEC-01` | P01 | `[P01]` | `AMB-01` | Prevalece el `404` de `RN-02` para una tarea inexistente. Se corrige `docs/openapi.yaml`. El `400` queda reservado para validación de formato, solo si el contrato la declara | **Resuelto.** Contrato corregido |
| `DEC-02` | P02 | `[P03]` | `GAP-02` | `DELETE /tasks/{id}` sobre una tarea inexistente responde `404`, por coherencia con `RN-02` | **Resuelto.** En el contrato por `DEC-12` |
| `DEC-03` | P02 | `[P02]` | `GAP-01` | La operación queda pendiente de documentar en OpenAPI antes de cerrar el caso | **Resuelto** por `DEC-12` |
| `DEC-04` | P03 | `[P04]` | `GAP-03` | `pending` es criterio funcional de arranque. Si el contrato no fija `default`, el valor sigue `No declarado` hasta la confirmación de producto | **Resuelto** por `DEC-13` |
| `DEC-05` | P04 | `[P05]` | `GAP-04` | Errores en JSON, sin stack traces, SQL, rutas internas ni datos de terceros. Campos exactos: `No declarado` mientras no figuren en el OpenAPI | **Resuelto** con tratamiento explícito |
| `DEC-06` | P05 | `[P06]` | `GAP-05` | `400` si se valida el formato de entrada. Si el contrato no lo especifica, queda pendiente de confirmar en el esquema | **Resuelto** por `DEC-14` |
| `DEC-07` | P06 | `[P03]` | `AMB-02` | Eliminar una tarea ajena cuenta como modificación no autorizada y responde `403`, según `RS-02` | **Resuelto.** En el contrato por `DEC-12` |
| `DEC-08` | P07 | `[P07]` | Fuentes | El documento funcional y sus reglas son la referencia de dominio, contrastadas con OpenAPI. Una discrepancia no resuelta pausa en `BLOCK` o `HOLD` según `qa-quality-gate` | **Resuelto.** Prioridad MoSCoW en `DEC-16` |
| `DEC-09` | `QG-07` | — | `RIE-04` | Usuarios y tokens sintéticos de laboratorio, cargados por variables de entorno, nunca en código ni en logs. Entorno productivo: `No declarado` | **Resuelto** |
| `DEC-10` | `QG-07` | — | `RSK-05` | Falta confirmar si `https://api-prueba.local` es el entorno de `authorized_scope`. Sin servidor levantado, la ejecución queda `No declarado` y sin envío real | **Resuelto** por `DEC-15` |
| `DEC-11` | `QG-07` | — | Configuración | Librería, `flakiness_max`, `pattern`, `pages_dir`, versión y calendario siguen `No declarado`, salvo que el proyecto los fije de forma explícita | **Resuelto** |

## Segunda respuesta

| Decisión | Hallazgo V1.2 | Origen | Decisión registrada | Estado |
| :---: | :---: | :---: | :--- | :--- |
| `DEC-12` | `QG-01` | `GAP-01` | `DELETE /tasks/{id}` se agrega al contrato con `204`, `401`, `403` y `404` | **Resuelto.** Contrato actualizado |
| `DEC-13` | `QG-02` | `GAP-03` | `pending` queda confirmado como valor por defecto de `status` en `POST /tasks` | **Resuelto.** `default: pending` en el contrato |
| `DEC-14` | `QG-03` | `GAP-05` | La API valida el formato de `id`: responde `400` en `GET /tasks/{id}` y también en `DELETE /tasks/{id}` | **Resuelto.** Contrato actualizado |
| `DEC-15` | `QG-04` | `RSK-05` | `https://api-prueba.local` está autorizado solo como entorno local o simulado de prueba, sin envío real | **Resuelto** |
| `DEC-16` | `QG-05` | `[P07]` | Crear, consultar y eliminar: `Must`. Errores: `Should`. Trazabilidad a `RN-01`–`RN-03` y `RS-01`–`RS-03` | **Resuelto** |

## Tercera respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-17` | Versión del contrato | `info.version` y `api.contract_version` se mantienen en `1.0.0` por ahora | **Resuelto** |

Esta respuesta también reafirma `DEC-05`: los casos de error no exigen campos por nombre, porque el contrato no los declara.

## Cuarta respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-18` | Revisión del diseño | «APROBADO, Julio Delamar, 2026-12-22». Alcanza a `estrategia-pruebas.md`, `TRACE-MATRIX.md` y los 22 casos | **Resuelto** |
| `DEC-19` | Puntos 1, 2 y 3 del diseño | Se confirman los patrones de la sección 3.3, que un error con cuerpo vacío no cumple, y que `title` y `status` de la respuesta son iguales a los enviados | **Resuelto** |
| `DEC-20` | Condición de la aprobación | `listo_para_implementacion` sigue en `false` hasta declarar el lenguaje o librería de pruebas y los nombres de las variables de entorno de los tokens | **Resuelto** por `DEC-21` |

## Quinta respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-21` | Condición de `DEC-20` | Playwright + TypeScript. Tokens en `API_TOKEN_USER_A`, `API_TOKEN_USER_B`, `API_TOKEN_INVALID` y `API_TOKEN_EXPIRED`. URL en `BASE_URL`. Se inicia `qa-implementacion` sin ejecutar pruebas | **Resuelto** |

`project.stack` sigue en `api-rest`: describe el tipo de proyecto y la compuerta lo exige para la API. Playwright + TypeScript es la herramienta de pruebas declarada en esta respuesta.

## Sexta respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-22` | Autorización de `qa-ejecucion` | Ejecutar la suite completa solo contra un simulador en `localhost`, basado en `docs/openapi.yaml`, con tokens sintéticos en `.env`. El informe deja constancia de que no es una API productiva | **Resuelto** |

`DEC-15` sigue vigente para `https://api-prueba.local`: sin envío real.

## Séptima respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-23` | Medición de detección | Correr la suite contra copias aisladas del simulador en `localhost` con 3 defectos intencionales, sin modificar `src/`, `tests/` ni el framework. El resultado va en un informe separado. Al terminar se detienen las copias y se prepara `qa-reporte` | **Resuelto** |

## Octava respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-24` | Severidad de los casos | Los 22 casos, `TC-001` a `TC-022`, son de severidad Alta. `TC-019` a `TC-022` siguen como `Should` en el backlog. La fuga de datos debe revisarse frente a los filtros `@must` | **Resuelto** |
| `DEC-25` | `flakiness_max` | 2 %, como umbral inicial sin medición empírica previa. Reemplaza el `No declarado` de `DEC-11` para este dato | **Resuelto** |
| `DEC-26` | Cierre de `qa-reporte` | Recalcular el dictamen. Los defectos intencionales no entran en el KPI de release. Se autoriza `qa-retro`, sin modificar `src/`, `tests/` ni el framework | **Resuelto** |

## Novena respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-27` | Aprobación del plan | «APROBADO el plan v1.3 (Julio Delamar, 2026-12-22)» | **Resuelto** |
| `DEC-28` | Autorización de `qa-mantenimiento` | Solo en este proyecto: aplicar `ACT-01` con la revisión de contenido en `TC-010` y `TC-015`, `ACT-03` y `ACT-04` sobre `src/` y `tests/`, sin modificar el framework. Volver a correr la suite contra el simulador y las copias `M1`, `M2` y `M3`. `ACT-02` y `ACT-05` quedan pendientes | **Resuelto** |

## Décima respuesta

| Decisión | Origen | Decisión registrada | Estado |
| :---: | :---: | :--- | :--- |
| `DEC-29` | Cierre de `ACT-02` y `ACT-04` | Crear la copia `M4` con SQL en minúsculas y hacer 10 corridas consecutivas contra el simulador en `localhost`, sin tocar el framework. `M4` se detiene al terminar. `ACT-05` queda como único pendiente externo, por falta de un entorno de la API real | **Resuelto** |

## Tratamiento de los datos que siguen `No declarado`
Las columnas «Dato» y «Manejo» salen de las decisiones y reglas citadas. La columna «Verificación» la propone el analista.

| Dato | Manejo | Fuente | Verificación |
| :--- | :--- | :---: | :--- |
| Campos exactos del cuerpo de los errores | No se comprueban por nombre mientras no figuren en el OpenAPI | `DEC-05` | El cuerpo es JSON y omite stack traces, SQL, rutas internas y datos de terceros |
| Respuestas `5xx` | El contrato no las declara. `RS-03` aplica a cualquiera que aparezca | `RS-03`, `DEC-05` | La misma comprobación de contenido, si una respuesta `5xx` aparece |
| Disponibilidad de la API real y ejecución contra ella | Sin envío real. Solo se ejecuta contra el simulador local | `DEC-15`, `DEC-22` | `state.md` y el informe `EXEC` nombran el simulador como entorno |
| Credenciales del entorno productivo | Fuera de la prueba local, que usa credenciales sintéticas | `DEC-09` | Revisión de secretos en el código de pruebas (`SCP-08`) |
| `pattern`, `pages_dir`, versión y calendario | Siguen `No declarado` hasta que el proyecto los fije | `DEC-11` | Revisión de `.agent/cycle.config.yaml` y del plan antes de `qa-implementacion` |

## Cambios aplicados al contrato
En `docs/openapi.yaml`:

1. `GET /tasks/{id}`: la respuesta «Tarea no encontrada» pasó de `400` a `404` (`DEC-01`).
2. `GET /tasks/{id}`: se agregó `400`, «Formato de id inválido» (`DEC-14`).
3. `DELETE /tasks/{id}`: operación nueva con `204`, `400`, `401`, `403` y `404`, y seguridad `bearerAuth` según `RS-01` (`DEC-12`, `DEC-14`).
4. `POST /tasks`: `default: pending` en `status` (`DEC-13`).

`info.version` sigue en `1.0.0`, igual que `api.contract_version` (`DEC-17`).
