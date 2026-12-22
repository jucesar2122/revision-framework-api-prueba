import { ACCESOS_NO_VALIDOS, expect, test } from '../../src/fixtures/test.fixture';
import { verificarCodigo, verificarError, verificarTarea } from '../../src/fixtures/verificaciones';

test.describe('US-02 Consultar una tarea por ID', () => {
  test('TC-009 - Consultar una tarea propia', { tag: ['@TC-009', '@api', '@smoke', '@positive', '@must'] }, async ({ usuarioA, tareas }) => {
    const creada = await tareas.crear('done');

    const respuesta = await usuarioA.consultar(creada.id);

    const tarea = verificarTarea(respuesta, 'GET /tasks/{id}', 200);
    expect(tarea.id).toBe(creada.id);
    expect(tarea.title).toBe(creada.title);
    expect(tarea.status).toBe(creada.status);
  });

  test('TC-010 - Responder 404 al consultar una tarea inexistente', { tag: ['@TC-010', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA, tareas }) => {
    const eliminada = await tareas.crearYEliminar();

    const respuesta = await usuarioA.consultar(eliminada.id);

    verificarError(respuesta, 404);
  });

  test('TC-011 - Impedir la consulta de una tarea ajena', { tag: ['@TC-011', '@api', '@smoke', '@security', '@regression', '@negative', '@must'] }, async ({ usuarioB, tareas }) => {
    const ajena = await tareas.crear();

    const respuesta = await usuarioB.consultar(ajena.id);

    verificarCodigo(respuesta, 403, [ajena.title]);
  });

  for (const acceso of ACCESOS_NO_VALIDOS) {
    test(`TC-012 - Rechazar la consulta sin un token válido [${acceso}]`, { tag: ['@TC-012', '@api', '@security', '@regression', '@negative', '@must'] }, async ({ clienteNoAutorizado, tareas }) => {
      const creada = await tareas.crear();

      const respuesta = await clienteNoAutorizado(acceso).consultar(creada.id);

      verificarCodigo(respuesta, 401, [creada.title]);
    });
  }

  for (const id of ['abc', '1.5']) {
    test(`TC-013 - Rechazar la consulta con un id que no es entero [${id}]`, { tag: ['@TC-013', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA }) => {
      const respuesta = await usuarioA.consultar(id);

      verificarCodigo(respuesta, 400);
    });
  }
});
