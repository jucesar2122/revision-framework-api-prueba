# Informe de Análisis Estático de Requerimientos: Gestor de Tareas API (Prueba)

> **Vigencia:** este análisis describe las fuentes antes de las decisiones del 2026-12-22. El contrato se corrigió después. Las resoluciones están en `registro-decisiones.md` y en la sección 2 de `backlog-refinado.md`.

## 1. Metadatos del Análisis

| Parámetro | Valor |
| :--- | :--- |
| **Módulo / Funcionalidad** | Tareas (`/tasks`) |
| **Documento Analizado** | `docs/documento-funcional.md` |
| **Versión del Documento** | No declarado |
| **Fecha de Análisis** | 2026-12-22 |
| **Analista QA** | Senior QA Requirements Analyst |
| **Archivo context.md** | Cargado |
| **Fuente Visual (Modo Lectura)** | `docs/openapi.yaml` (`openapi-3`, versión `1.0.0`). Sin peticiones a la API |
| **Estado Inicial** | En Revisión |

---

## 2. Resumen Ejecutivo y Veredicto

### 2.1. Métricas Cuantitativas

| Tipo de Hallazgo | Crítico / Alto | Medio | Bajo | Total |
| :--- | :---: | :---: | :---: | :---: |
| **Gaps Funcionales (Requisitos Ausentes)** | 0 | 5 | 0 | **5** |
| **Ambigüedades y Contradicciones** | — | — | — | **2** |
| **Riesgos Evaluados** | 4 | 0 | 0 | **4** |
| **Preguntas Abiertas para el PO** | — | — | — | **7** |

### 2.2. Veredicto Determinista de Calidad

> **Veredicto:** `REQUIERE ACLARACIÓN DEL NEGOCIO`  
> **Regla de Precedencia Aplicada:** Regla 2  
> **Justificación:** No hay gaps de severidad Alta ni riesgos de nivel Crítico. Hay 5 gaps de severidad Media, 2 ambigüedades, 4 riesgos de nivel Alto y 7 preguntas abiertas.

### 2.3. Contraste entre el documento y el contrato

| Regla | Documento funcional | Contrato | Resultado |
| :--- | :--- | :--- | :--- |
| `RN-01` crear | `201`; `title` de 3 a 80; `status` opcional | `201`; mismas restricciones | Coincide |
| `RN-02` consultar, existe | `200` | `200` | Coincide |
| `RN-02` consultar, no existe | `404` | `400` | **Se contradicen: `AMB-01`** |
| `RN-03` eliminar | `DELETE /tasks/{id}`, `204` | Operación ausente | **`GAP-01`** |
| `RS-01` sin token válido | `401` | `401` en `POST /tasks` y `GET /tasks/{id}` | Coincide en las dos operaciones |
| `RS-02` leer tarea ajena | `403` | `403` en `GET /tasks/{id}` | Coincide |
| `RS-03` errores sin datos internos | Regla declarada | Errores sin esquema de cuerpo | **`GAP-04`** |

---

## 3. Matriz de Gaps (Requisitos Ausentes o Incompletos)

| ID | Sección de Referencia | Requisito Esperado / Ausente | Severidad | Evidencia / Observación |
| :---: | :--- | :--- | :---: | :--- |
| `GAP-01` | `RN-03`; `docs/openapi.yaml`, `paths` | `DELETE /tasks/{id}` está en el documento y falta en el contrato | Media | `RN-03`: «El usuario puede eliminar una tarea propia mediante `DELETE /tasks/{id}`, recibiendo `204`». En `/tasks/{id}` el contrato declara solo `get`. Severidad Media: `RN-03` conserva método, ruta y código de éxito, así que el resultado principal tiene fuente |
| `GAP-02` | `RN-03` | Respuesta de `DELETE /tasks/{id}` cuando la tarea no existe | Media | `RN-02` fija el caso inexistente solo para `GET`. `RN-03` declara solo el `204`. Valor: `No declarado` |
| `GAP-03` | `RN-01` | Valor de `status` cuando no se envía al crear | Media | `RN-01`: «un `status` opcional». El contrato exige `status` en la respuesta `Task` y no declara un valor por defecto. Valor: `No declarado` |
| `GAP-04` | `RS-03`; respuestas de error del contrato | Cuerpo de las respuestas de error y respuestas `5xx` | Media | Las respuestas `400`, `401` y `403` tienen descripción y no tienen `content`. El contrato no declara respuestas `5xx`. Valor: `No declarado` |
| `GAP-05` | `RN-02`; `docs/openapi.yaml`, parámetro `id` | Respuesta de `GET /tasks/{id}` cuando `id` no es un entero | Media | El contrato declara `id` como `integer` y describe su `400` como «Tarea no encontrada». Ninguna fuente fija la respuesta ante un formato inválido. Valor: `No declarado` |

---

## 4. Matriz de Ambigüedades y Contradicciones

| ID | Sección | Cita Textual de la Especificación | Conflicto o Ambigüedad Detectada | Propuesta de Redacción Determinística |
| :---: | :--- | :--- | :--- | :--- |
| `AMB-01` | `RN-02`; `docs/openapi.yaml`, `GET /tasks/{id}` (línea 56) | Documento: "Si la tarea **no existe**, el sistema debe responder `404`." Contrato: "'400': description: Tarea no encontrada (CONTRADICCIÓN INTENCIONAL con RN-02)" | **Conflicto de oráculos.** Dos fuentes completas fijan códigos distintos para el mismo caso. Ninguna declara cuál prevalece. Prevalencia: `No declarado` | «Al consultar `GET /tasks/{id}` con un `id` inexistente, el sistema responde [código que confirme el PO]», con el mismo código en `RN-02` y en el contrato |
| `AMB-02` | `RS-02`; `RN-03` | "Un usuario no puede leer ni modificar tareas de otro usuario. En ese caso, responder `403`." | «Modificar» admite dos lecturas: incluye eliminar, o se limita a editar. `RN-03` habla de «una tarea propia» y no fija la respuesta para una ajena | «Un usuario no puede leer ni eliminar tareas de otro usuario; en ambos casos el sistema responde [código que confirme el PO]» |

---

## 5. Matriz de Riesgos (Probabilidad × Impacto)

| ID | Categoría | Descripción del Riesgo | Probabilidad | Impacto | Nivel | Estrategia de Mitigación |
| :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| `RIE-01` | Técnico | Un cliente hecho según el contrato y una prueba hecha según `RN-02` esperan códigos distintos ante una tarea inexistente (`AMB-01`) | Alta | Media | Alto | Registrar por escrito qué fuente prevalece y corregir la otra antes de diseñar |
| `RIE-02` | Técnico | La eliminación queda sin validación de contrato (`GAP-01`) | Alta | Media | Alto | Agregar la operación al contrato o retirar `RN-03` |
| `RIE-03` | Negocio | La eliminación de una tarea ajena queda sin una respuesta inequívoca (`AMB-02`) | Media | Alta | Alto | Definir en `RS-02` si incluye la eliminación y su respuesta |
| `RIE-04` | Automatización | `RS-01` exige token en todas las operaciones y `RS-02` necesita al menos dos usuarios. La provisión de usuarios y tokens es `No declarado` | Media | Alta | Alto | Declarar cómo se obtienen usuarios y tokens de prueba, mediante variables de entorno |

---

## 6. Preguntas Abiertas para el Product Owner

- **[P01] Tarea inexistente en la consulta:** ¿Qué código responde `GET /tasks/{id}` cuando la tarea no existe?
  - *Alternativas sugeridas:*
    - Opción A: prevalece `RN-02` (`404`) y se corrige el contrato.
    - Opción B: prevalece el contrato (`400`) y se corrige `RN-02`.
  - *Impacto en Pruebas:* bloquea el caso negativo de tarea inexistente.
- **[P02] Eliminación en el contrato:** ¿`DELETE /tasks/{id}` forma parte de esta versión?
  - *Alternativas sugeridas:*
    - Opción A: se agrega al contrato con el `204` de `RN-03`.
    - Opción B: se retira `RN-03` de esta versión.
  - *Impacto en Pruebas:* bloquea la validación de contrato de la eliminación.
- **[P03] Eliminación rechazada:** ¿Qué responde `DELETE /tasks/{id}` si la tarea no existe o pertenece a otro usuario?
  - *Alternativas sugeridas:*
    - Opción A: se extienden a `DELETE` las respuestas confirmadas para `GET`.
    - Opción B: el PO declara respuestas propias para `DELETE`.
  - *Impacto en Pruebas:* bloquea los casos negativos y de autorización de la eliminación.
- **[P04] `status` omitido:** ¿Qué valor toma `status` si no se envía al crear?
  - *Alternativas sugeridas:*
    - Opción A: se declara uno de los valores del enum como valor por defecto.
    - Opción B: `status` pasa a ser obligatorio.
  - *Impacto en Pruebas:* bloquea la verificación del cuerpo al crear sin `status`.
- **[P05] Cuerpo de los errores:** ¿Qué estructura tienen las respuestas de error y qué se considera traza interna?
  - *Alternativas sugeridas:*
    - Opción A: se declara un esquema de error en el contrato.
    - Opción B: se declara que los errores no llevan cuerpo.
  - *Impacto en Pruebas:* `RS-03` queda sin criterio exacto de verificación.
- **[P06] `id` con formato inválido:** ¿Qué responde `GET /tasks/{id}` si `id` no es un entero?
  - *Alternativas sugeridas:*
    - Opción A: se declara una respuesta específica en el contrato.
    - Opción B: se declara que recibe la misma respuesta que una tarea inexistente.
  - *Impacto en Pruebas:* bloquea el caso negativo de formato de `id`.
- **[P07] Prioridad:** ¿Qué prioridad tiene cada regla en esta versión?
  - *Alternativas sugeridas:*
    - Opción A: todas las reglas son obligatorias para la versión.
    - Opción B: el PO asigna una prioridad a cada regla.
  - *Impacto en Pruebas:* el backlog queda sin prioridad MoSCoW y el orden se decide por valor e ID.
