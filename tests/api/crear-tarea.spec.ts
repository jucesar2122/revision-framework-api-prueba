import { tituloDeLongitud, tituloUnico, type Estado } from '../../src/fixtures/datos';
import { ACCESOS_NO_VALIDOS, expect, test } from '../../src/fixtures/test.fixture';
import { verificarCodigo, verificarTarea } from '../../src/fixtures/verificaciones';

test.describe('US-01 Crear una tarea', () => {
  for (const status of ['pending', 'done'] satisfies Estado[]) {
    test(`TC-001 - Crear una tarea con title y status válidos [${status}]`, { tag: ['@TC-001', '@api', '@smoke', '@positive', '@must'] }, async ({ usuarioA, tareas }) => {
      const title = tituloUnico();

      const respuesta = await usuarioA.crear({ title, status });
      tareas.registrar(respuesta);

      const tarea = verificarTarea(respuesta, 'POST /tasks', 201);
      expect(tarea.title).toBe(title);
      expect(tarea.status).toBe(status);
    });
  }

  for (const longitud of [3, 80]) {
    test(`TC-002 - Crear una tarea con title en los límites válidos [${longitud} caracteres]`, { tag: ['@TC-002', '@api', '@regression', '@positive', '@boundary', '@must'] }, async ({ usuarioA, tareas }) => {
      const title = tituloDeLongitud(longitud);

      const respuesta = await usuarioA.crear({ title, status: 'pending' });
      tareas.registrar(respuesta);

      const tarea = verificarTarea(respuesta, 'POST /tasks', 201);
      expect(tarea.title).toBe(title);
    });
  }

  test('TC-003 - Rechazar la creación sin title', { tag: ['@TC-003', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA, tareas }) => {
    const respuesta = await usuarioA.crear({ status: 'pending' });
    tareas.registrar(respuesta);

    verificarCodigo(respuesta, 400);
  });

  for (const longitud of [2, 81]) {
    test(`TC-004 - Rechazar un title fuera de los límites [${longitud} caracteres]`, { tag: ['@TC-004', '@api', '@regression', '@negative', '@boundary', '@must'] }, async ({ usuarioA, tareas }) => {
      const title = tituloDeLongitud(longitud);

      const respuesta = await usuarioA.crear({ title, status: 'pending' });
      tareas.registrar(respuesta);

      verificarCodigo(respuesta, 400);
    });
  }

  test('TC-005 - Rechazar un title que no es texto', { tag: ['@TC-005', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA, tareas }) => {
    const respuesta = await usuarioA.crear({ title: 12345, status: 'pending' });
    tareas.registrar(respuesta);

    verificarCodigo(respuesta, 400);
  });

  test('TC-006 - Rechazar un status fuera del enum', { tag: ['@TC-006', '@api', '@regression', '@negative', '@must'] }, async ({ usuarioA, tareas }) => {
    const title = tituloUnico();

    const respuesta = await usuarioA.crear({ title, status: 'archived' });
    tareas.registrar(respuesta);

    verificarCodigo(respuesta, 400);
  });

  test('TC-007 - Asignar pending cuando se omite status', { tag: ['@TC-007', '@api', '@regression', '@positive', '@must'] }, async ({ usuarioA, tareas }) => {
    const title = tituloUnico();

    const respuesta = await usuarioA.crear({ title });
    tareas.registrar(respuesta);

    const tarea = verificarTarea(respuesta, 'POST /tasks', 201);
    expect(tarea.status).toBe('pending');
  });

  for (const acceso of ACCESOS_NO_VALIDOS) {
    test(`TC-008 - Rechazar la creación sin un token válido [${acceso}]`, { tag: ['@TC-008', '@api', '@security', '@regression', '@negative', '@must'] }, async ({ clienteNoAutorizado, tareas }) => {
      const title = tituloUnico();

      const respuesta = await clienteNoAutorizado(acceso).crear({ title, status: 'pending' });
      tareas.registrar(respuesta);

      verificarCodigo(respuesta, 401);
    });
  }
});
