# Gestor de Tareas API: ciclo QA de prueba

Suite de pruebas de API en Playwright + TypeScript, con la documentación completa de su ciclo QA.

> **Todos los resultados son de un simulador local, no de una API real.** El simulador se escribió a partir del mismo contrato y las mismas reglas que las pruebas. Los resultados muestran que la suite funciona y detecta defectos, no cómo se comporta una API real. Probarla es la acción `ACT-05`, **pendiente** por falta de un entorno.

## Resultados (2026-12-22, simulador local)

| Medición | Resultado | Informe |
|---|---|---|
| Suite completa | 22 de 22 casos `PASSED` (45 variantes) | [Ejecución](docs/qa-cycle/EXEC-20261222-POST-MANTENIMIENTO.md) |
| Detección de defectos intencionales | 4 de 4 copias detectadas (`M1` a `M4`) | [Mutación](docs/qa-cycle/MUTACION-20261222-POST-MANTENIMIENTO.md) |
| Estabilidad, 10 corridas seguidas | 450 de 450 variantes `PASSED`, 0 % de flakiness | [Estabilidad](docs/qa-cycle/ESTABILIDAD-20261222-10-CORRIDAS.md) |
| Dictamen | `GO`, válido solo para el simulador | [Reporte de calidad](docs/qa-cycle/reporte-calidad-release.md) |

Los defectos intencionales no cuentan en el dictamen.

## Instalación

Requiere Node.js 22 o posterior. El ciclo se ejecutó con la versión 26. No hace falta instalar navegadores.

**1. Clonar e instalar**

```
git clone https://github.com/jucesar2122/revision-framework-api-prueba.git
cd revision-framework-api-prueba
npm ci
```

**2. Crear `.env` a partir de `.env.example`**

Este comando completa `BASE_URL` con el simulador y genera cuatro tokens sintéticos al azar. No los muestra en pantalla y se detiene si `.env` ya existe.

```
node -e "const fs=require('fs'),c=require('crypto');if(fs.existsSync('.env'))throw new Error('.env ya existe');fs.writeFileSync('.env',fs.readFileSync('.env.example','utf8').replace(/^BASE_URL=.*/m,'BASE_URL=http://localhost:4010').replace(/^(API_TOKEN_[A-Z_]+)=.*/gm,(_,n)=>n+'='+c.randomBytes(24).toString('hex')))"
```

`.env` está excluido de git. No lo subas ni pongas en él credenciales reales.

**3. Iniciar el simulador** y dejar esa terminal abierta

```
node simulador/servidor.mjs
```

**4. Correr la suite** en otra terminal

```
npm test
```

Para detener el simulador, usa `Ctrl+C`. Con `npx playwright test --grep "@smoke"` o `"@must"` corres solo una parte. Antes de una entrega conviene la suite completa, porque los filtros dejan defectos sin detectar.

## Probar la detección de defectos

Cada copia de `mutantes/` tiene un defecto intencional. **Aquí lo esperado es que la suite falle.**

| Copia | Defecto | Variantes que fallan |
|---|---|:---:|
| `M1-acceso-cruzado.mjs` | Permite ver y eliminar tareas de otro usuario | 4 de 45 |
| `M2-fuga-en-error.mjs` | El error `404` expone SQL y una traza | 4 de 45 |
| `M3-404-y-pending.mjs` | `403` en lugar de `404`, y `done` en lugar de `pending` | 6 de 45 |
| `M4-sql-en-minusculas.mjs` | El error `404` expone SQL en minúsculas | 4 de 45 |

Detén el simulador, inicia la copia y corre `npm test` en la otra terminal:

```
node mutantes/M1-acceso-cruzado.mjs
```

## Estructura

```
docs/
  documento-funcional.md   Reglas de negocio y de seguridad
  openapi.yaml             Contrato de la API, versión 1.0.0
  qa-cycle/                Documentos del ciclo QA
    evidencia/             Salidas originales de cada corrida
src/
  api/                     Cliente HTTP y validación contra el contrato
  fixtures/                Usuarios, datos, limpieza y verificaciones
tests/api/                 Los 22 casos, en 4 archivos
simulador/                 API simulada, en memoria y solo en localhost
mutantes/                  Copias del simulador con defectos intencionales
.agent/cycle.config.yaml   Configuración del ciclo
```

**Por dónde empezar en `docs/qa-cycle/`:**

| Documento | Contenido |
|---|---|
| [`state.md`](docs/qa-cycle/state.md) | Estado de cada etapa |
| [`registro-decisiones.md`](docs/qa-cycle/registro-decisiones.md) | Decisiones `DEC-01` a `DEC-29` y su origen |
| [`plan-pruebas.md`](docs/qa-cycle/plan-pruebas.md) | Plan aprobado, v1.3 |
| [`estrategia-pruebas.md`](docs/qa-cycle/estrategia-pruebas.md) | Diseño de los 22 casos |
| [`TRACE-MATRIX.md`](docs/qa-cycle/TRACE-MATRIX.md) | Trazabilidad entre reglas y casos |
| [`retrospectiva-calidad.md`](docs/qa-cycle/retrospectiva-calidad.md) | Causa raíz y acciones de mejora |
| [`mantenimiento-refactorizacion.md`](docs/qa-cycle/mantenimiento-refactorizacion.md) | Cambios hechos a la suite después de la retrospectiva |

## Relación con el framework

El ciclo siguió las etapas de un framework QA agnóstico, que vive en otro repositorio. **El framework no se modificó durante este ciclo:** se usó tal como estaba en la rama `feat/api-openapi-security`, commit `a799839`. Todo lo específico de este proyecto está aquí.

## Pendiente

- **`ACT-05`:** definir un entorno de la API real, autorizarlo y correr la suite completa contra él. La estabilidad también deberá medirse de nuevo.
