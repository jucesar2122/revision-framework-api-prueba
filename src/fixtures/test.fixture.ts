import { test as base } from '@playwright/test';
import { TasksClient } from '../api/tasks.client';
import { leerToken, leerUrlBase } from './entorno';
import { GestorTareas } from './tareas';

export const ACCESOS_NO_VALIDOS = ['sin encabezado Authorization', 'credencial inválida', 'credencial vencida'] as const;
export type AccesoNoValido = (typeof ACCESOS_NO_VALIDOS)[number];

interface Fixtures {
  usuarioA: TasksClient;
  usuarioB: TasksClient;
  /** Cliente con un acceso que la API debe rechazar. */
  clienteNoAutorizado: (acceso: AccesoNoValido) => TasksClient;
  /** Tareas del Usuario A, con limpieza al terminar el caso. */
  tareas: GestorTareas;
}

export const test = base.extend<Fixtures>({
  usuarioA: async ({}, use) => {
    await use(new TasksClient(leerUrlBase(), leerToken('API_TOKEN_USER_A')));
  },

  usuarioB: async ({}, use) => {
    await use(new TasksClient(leerUrlBase(), leerToken('API_TOKEN_USER_B')));
  },

  clienteNoAutorizado: async ({}, use) => {
    await use((acceso) => {
      switch (acceso) {
        case 'sin encabezado Authorization':
          return new TasksClient(leerUrlBase());
        case 'credencial inválida':
          return new TasksClient(leerUrlBase(), leerToken('API_TOKEN_INVALID'));
        case 'credencial vencida':
          return new TasksClient(leerUrlBase(), leerToken('API_TOKEN_EXPIRED'));
      }
    });
  },

  tareas: async ({ usuarioA }, use, testInfo) => {
    const gestor = new GestorTareas(usuarioA);
    await use(gestor);
    for (const description of await gestor.limpiar()) {
      testInfo.annotations.push({ type: 'limpieza pendiente', description });
    }
  },
});

export { expect } from '@playwright/test';
