import { randomBytes, randomUUID } from 'node:crypto';

export type Estado = 'pending' | 'done';

export interface Tarea {
  id: number;
  title: string;
  status: Estado;
}

export function tituloUnico(): string {
  return `TEST_QA_${randomUUID()}_${Date.now()}`;
}

export function tituloDeLongitud(longitud: number): string {
  return randomBytes(longitud).toString('hex').slice(0, longitud);
}
