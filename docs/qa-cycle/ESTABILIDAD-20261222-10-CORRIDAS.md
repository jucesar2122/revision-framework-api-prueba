# Informe de Estabilidad: 10 corridas consecutivas (`ACT-02`)

> **Constancia:** corridas contra el **simulador local** en `http://localhost:4010`, no contra una API productiva ni contra la API real. No modifican el dictamen de `reporte-calidad-release.md`.

## 1. Resultado

| Indicador | Valor |
| :--- | :---: |
| **Casos con resultados distintos entre corridas** | 0 de 22 |
| **Flakiness medida** | **0%** |
| **Umbral (`flakiness_max`, `DEC-25`)** | < 2% |
| **Estado** | Cumple |
| **Resultados `PASSED`** | 450 de 450 variantes |
| **Duración por corrida** | 4.02 a 4.93 s, promedio 4.39 s |

El umbral de 2 % se mantiene. Deja de ser un valor sin medición: esta es la primera.

## 2. Corridas

| N.º | Inicio (UTC-3) | Duración (s) | Variantes `PASSED` |
| :---: | :---: | :---: | :---: |
| 1 | 18:56:24 | 4.29 | 45 de 45 |
| 2 | 18:56:30 | 4.02 | 45 de 45 |
| 3 | 18:56:37 | 4.93 | 45 de 45 |
| 4 | 18:56:44 | 4.79 | 45 de 45 |
| 5 | 18:56:51 | 4.34 | 45 de 45 |
| 6 | 18:56:57 | 4.29 | 45 de 45 |
| 7 | 18:57:03 | 4.49 | 45 de 45 |
| 8 | 18:57:10 | 4.20 | 45 de 45 |
| 9 | 18:57:16 | 4.39 | 45 de 45 |
| 10 | 18:57:23 | 4.18 | 45 de 45 |

## 3. Cómo se midió
- **Autorización:** Julio Delamar, 2026-12-22 (`DEC-29`).
- **Condiciones:** suite completa, 2 workers y 0 reintentos. Un solo proceso del simulador para las 10 corridas, sin cambios de código entre ellas.
- **Definición:** un caso es inestable si no da el mismo resultado en las 10 corridas. Flakiness = casos inestables ÷ 22.
- **Cierre:** 0 respuestas `5xx`, 0 tareas al terminar y simulador detenido.

## 4. Alcance de la medición
- **El simulador es un entorno muy estable:** local, en memoria y sin red externa. Una API real puede mostrar esperas o fallos que aquí no aparecen, y habrá que repetir la medición.
- **10 corridas no detectan una inestabilidad poco frecuente.** Un caso que falle 1 de cada 10 veces tiene un 35 % de probabilidad de pasar las 10.
- **Con 22 casos, el 2 % equivale a no admitir ninguno inestable:** un solo caso ya representa 4,5 %.

**Evidencias** en `docs/qa-cycle/evidencia/`: `EST-20261222-01` a `EST-20261222-10` (`-resultados.json` y `-consola.log`) y `EST-20261222-simulador.log`.
