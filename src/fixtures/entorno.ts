import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';

export const RAIZ = resolve(__dirname, '../..');

export const configuracion: {
  project: { target_url: string };
  api: { contract_path: string };
} = parse(readFileSync(resolve(RAIZ, '.agent/cycle.config.yaml'), 'utf8'));

export type VariableToken = 'API_TOKEN_USER_A' | 'API_TOKEN_USER_B' | 'API_TOKEN_INVALID' | 'API_TOKEN_EXPIRED';

function obligatoria(nombre: VariableToken | 'BASE_URL'): string {
  const valor = process.env[nombre]?.trim();
  if (!valor) {
    throw new Error(`BLOQUEADO: falta la variable de entorno ${nombre}`);
  }
  return valor;
}

export function leerToken(nombre: VariableToken): string {
  return obligatoria(nombre);
}

/** URL base sin barra final. Solo admite el entorno autorizado del proyecto o la máquina local (DEC-15). */
export function leerUrlBase(): string {
  const url = new URL(obligatoria('BASE_URL'));
  const autorizados = [new URL(configuracion.project.target_url).hostname, 'localhost', '127.0.0.1', '[::1]'];
  if (!autorizados.includes(url.hostname)) {
    throw new Error(`BLOQUEADO: el host ${url.hostname} está fuera del entorno autorizado (DEC-15)`);
  }
  return url.href.replace(/\/+$/, '');
}
