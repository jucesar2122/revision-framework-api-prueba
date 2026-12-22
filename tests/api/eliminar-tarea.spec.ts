import { ACCESOS_NO_VALIDOS, test } from '../../src/fixtures/test.fixture';
import { verificarCodigo, verificarError } from '../../src/fixtures/verificaciones';

test.describe('US-03 Eliminar una tarea propia', () => {
  test('TC-014 - Eliminar una tarea propia', { tag: ['@TC-014', '@api', '@smoke', '@positive', '@must'] }, async ({ usuarioA, tareas }) => {
    const propia = await tareas.crear();

    const eliminacion = await usuarioA.eliminar(propia.id);
    verificarCodigo(eliminacion, 204);

    const consulta = await usuarioA.consultar(propia.id);
    verificarCodigo(consulta, 404);
  });

  test('TC-015 - Responder 404 al eliminar una tarea inexistente', { tag: ['@TC-015', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA, tareas }) => {
    const eliminada = await tareas.crearYEliminar();

    const respuesta = await usuarioA.eliminar(eliminada.id);

    verificarError(respuesta, 404);
  });

  test('TC-016 - Impedir la eliminación de una tarea ajena', { tag: ['@TC-016', '@api', '@security', '@regression', '@negative', '@must'] }, async ({ usuarioA, usuarioB, tareas }) => {
    const ajena = await tareas.crear();

    const eliminacion = await usuarioB.eliminar(ajena.id);
    verificarCodigo(eliminacion, 403, [ajena.title]);

    const consulta = await usuarioA.consultar(ajena.id);
    verificarCodigo(consulta, 200);
  });

  for (const acceso of ACCESOS_NO_VALIDOS) {
    test(`TC-017 - Rechazar la eliminación sin un token válido [${acceso}]`, { tag: ['@TC-017', '@api', '@security', '@regression', '@negative', '@must'] }, async ({ usuarioA, clienteNoAutorizado, tareas }) => {
      const creada = await tareas.crear();

      const eliminacion = await clienteNoAutorizado(acceso).eliminar(creada.id);
      verificarCodigo(eliminacion, 401, [creada.title]);

      const consulta = await usuarioA.consultar(creada.id);
      verificarCodigo(consulta, 200);
    });
  }

  for (const id of ['abc', '1.5']) {
    test(`TC-018 - Rechazar la eliminación con un id que no es entero [${id}]`, { tag: ['@TC-018', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA }) => {
      const respuesta = await usuarioA.eliminar(id);

      verificarCodigo(respuesta, 400);
    });
  }
});
