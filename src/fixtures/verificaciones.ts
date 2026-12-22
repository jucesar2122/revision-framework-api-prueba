import { expect } from '@playwright/test';
import { incumplimientosDelContrato, type Operacion } from '../api/contrato';
import type { RespuestaApi } from '../api/tasks.client';
import { hallazgosDelError } from './contenido-error';
import type { Tarea } from './datos';

/** Comprueba el código. Una respuesta 5xx falla siempre y, además, se revisa su contenido (RS-03). */
export function verificarCodigo(respuesta: RespuestaApi, esperado: number, titulosAjenos: readonly string[] = []): void {
  if (respuesta.estado >= 500) {
    expect.soft(hallazgosDelError(respuesta.texto, titulosAjenos), `Contenido de la respuesta ${respuesta.estado}`).toEqual([]);
  }
  expect(respuesta.estado, 'Código de estado').toBe(esperado);
}

/** Comprueba código, content-type y cuerpo contra el contrato, y devuelve la tarea recibida. */
export function verificarTarea(respuesta: RespuestaApi, operacion: Operacion, codigo: number): Tarea {
  verificarCodigo(respuesta, codigo);
  expect(respuesta.contentType, 'content-type').toMatch(/^application\/json\s*(;|$)/i);
  const cuerpo: unknown = JSON.parse(respuesta.texto);
  expect(incumplimientosDelContrato(operacion, codigo, cuerpo), 'Cuerpo según el contrato').toEqual([]);
  return cuerpo as Tarea;
}

/** Comprueba código y contenido de un error, sin exigir campos por nombre (DEC-05). */
export function verificarError(respuesta: RespuestaApi, codigo: number, titulosAjenos: readonly string[] = []): void {
  verificarCodigo(respuesta, codigo, titulosAjenos);
  expect(hallazgosDelError(respuesta.texto, titulosAjenos), 'Contenido del error').toEqual([]);
}
