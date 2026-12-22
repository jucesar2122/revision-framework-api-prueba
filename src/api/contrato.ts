import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import Ajv from 'ajv';
import { parse } from 'yaml';
import { configuracion, RAIZ } from '../fixtures/entorno';

export type Operacion = 'POST /tasks' | 'GET /tasks/{id}' | 'DELETE /tasks/{id}';

const ID_CONTRATO = 'contrato';
const ajv = new Ajv({ strict: false, allErrors: true });
ajv.addSchema(parse(readFileSync(resolve(RAIZ, configuracion.api.contract_path), 'utf8')), ID_CONTRATO);

/** Valida un cuerpo contra el esquema que el contrato declara para esa respuesta. Devuelve los incumplimientos. */
export function incumplimientosDelContrato(operacion: Operacion, codigo: number, cuerpo: unknown): string[] {
  const [metodo, ruta] = operacion.split(' ');
  const puntero = ['paths', ruta, metodo.toLowerCase(), 'responses', String(codigo), 'content', 'application/json', 'schema']
    .map((parte) => encodeURIComponent(parte.replace(/~/g, '~0').replace(/\//g, '~1')))
    .join('/');

  const validar = ajv.getSchema(`${ID_CONTRATO}#/${puntero}`);
  if (!validar) {
    throw new Error(`El contrato no declara un esquema para ${operacion} → ${codigo}`);
  }
  return validar(cuerpo) ? [] : (validar.errors ?? []).map((e) => `${e.instancePath || '/'} ${e.message}`);
}
