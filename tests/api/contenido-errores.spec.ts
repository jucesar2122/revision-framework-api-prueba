import type { TasksClient } from '../../src/api/tasks.client';
import { tituloUnico } from '../../src/fixtures/datos';
import { ACCESOS_NO_VALIDOS, test } from '../../src/fixtures/test.fixture';
import { verificarError } from '../../src/fixtures/verificaciones';

const SOBRE_UNA_TAREA = {
  'GET /tasks/{id}': (cliente: TasksClient, id: number | string) => cliente.consultar(id),
  'DELETE /tasks/{id}': (cliente: TasksClient, id: number | string) => cliente.eliminar(id),
};

const CON_DATOS_INVALIDOS = {
  'POST /tasks sin title': (cliente: TasksClient) => cliente.crear({ status: 'pending' }),
  'GET /tasks/{id} con id abc': (cliente: TasksClient) => cliente.consultar('abc'),
  'DELETE /tasks/{id} con id abc': (cliente: TasksClient) => cliente.eliminar('abc'),
};

const TODAS = {
  'POST /tasks': (cliente: TasksClient) => cliente.crear({ title: tituloUnico(), status: 'pending' }),
  ...SOBRE_UNA_TAREA,
};

test.describe('US-04 Recibir errores sin datos internos', () => {
  for (const [peticion, enviar] of Object.entries(CON_DATOS_INVALIDOS)) {
    test(`TC-019 - Revisar el contenido de los errores 400 [${peticion}]`, { tag: ['@TC-019', '@api', '@security', '@regression', '@negative', '@should'] }, async ({ usuarioA, tareas }) => {
      const respuesta = await enviar(usuarioA);
      tareas.registrar(respuesta);

      verificarError(respuesta, 400);
    });
  }

  for (const [operacion, enviar] of Object.entries(TODAS)) {
    for (const acceso of ACCESOS_NO_VALIDOS) {
      test(`TC-020 - Revisar el contenido de los errores 401 [${operacion}, ${acceso}]`, { tag: ['@TC-020', '@api', '@security', '@regression', '@negative', '@should'] }, async ({ clienteNoAutorizado, tareas }) => {
        const ajena = await tareas.crear();

        const respuesta = await enviar(clienteNoAutorizado(acceso), ajena.id);
        tareas.registrar(respuesta);

        verificarError(respuesta, 401, [ajena.title]);
      });
    }
  }

  for (const [operacion, enviar] of Object.entries(SOBRE_UNA_TAREA)) {
    test(`TC-021 - Revisar el contenido de los errores 403 [${operacion}]`, { tag: ['@TC-021', '@api', '@security', '@regression', '@negative', '@should'] }, async ({ usuarioB, tareas }) => {
      const ajena = await tareas.crear();

      const respuesta = await enviar(usuarioB, ajena.id);

      verificarError(respuesta, 403, [ajena.title]);
    });
  }

  for (const [operacion, enviar] of Object.entries(SOBRE_UNA_TAREA)) {
    test(`TC-022 - Revisar el contenido de los errores 404 [${operacion}]`, { tag: ['@TC-022', '@api', '@security', '@regression', '@negative', '@should'] }, async ({ usuarioA, tareas }) => {
      const eliminada = await tareas.crearYEliminar();

      const respuesta = await enviar(usuarioA, eliminada.id);

      verificarError(respuesta, 404);
    });
  }
});
