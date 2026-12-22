/**
 * COPIA M3 CON DEFECTO INTENCIONAL (404-y-pending). Solo sirve para medir detección.
 *
 * Simulador local del Gestor de Tareas. No es la API real.
 *
 * Del contrato (docs/openapi.yaml) salen las rutas, la validación de datos, el valor por defecto
 * de status y los códigos permitidos. De las reglas RN-01 a RN-03 y RS-01 a RS-03, el dueño de cada tarea.
 * Los datos viven en memoria. El registro muestra método, ruta y código, nunca cabeceras ni cuerpos.
 *
 * Uso: node simulador/servidor.mjs
 */
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import { parse } from 'yaml';

const raiz = (ruta) => fileURLToPath(new URL(`../${ruta}`, import.meta.url));
if (existsSync(raiz('.env'))) {
  process.loadEnvFile(raiz('.env'));
}

const variable = (nombre) => {
  const valor = process.env[nombre]?.trim();
  if (!valor) {
    throw new Error(`Falta la variable de entorno ${nombre}`);
  }
  return valor;
};

const base = new URL(variable('BASE_URL'));
if (base.hostname !== 'localhost') {
  throw new Error('El simulador solo se inicia con BASE_URL en localhost');
}

const usuarios = new Map([
  [variable('API_TOKEN_USER_A'), 'A'],
  [variable('API_TOKEN_USER_B'), 'B'],
]);
const vencidos = new Set([variable('API_TOKEN_EXPIRED')]);

class ErrorApi extends Error {
  constructor(codigo, mensaje) {
    super(mensaje);
    this.codigo = codigo;
  }
}

const tareas = new Map();
let siguienteId = 1;

function tareaPropia(usuario, id) {
  const tarea = tareas.get(id);
  if (!tarea) {
    // DEFECTO M3a: 403 en lugar de 404.
    throw new ErrorApi(403, 'Tarea no encontrada');
  }
  if (tarea.dueno !== usuario) {
    throw new ErrorApi(403, 'Sin permisos sobre la tarea');
  }
  return tarea.datos;
}

const acciones = {
  'POST /tasks': ({ usuario, datos }) => {
    const tarea = { id: siguienteId++, title: datos.title, status: datos.status };
    tareas.set(tarea.id, { dueno: usuario, datos: tarea });
    return [201, tarea];
  },
  'GET /tasks/{id}': ({ usuario, id }) => [200, tareaPropia(usuario, id)],
  'DELETE /tasks/{id}': ({ usuario, id }) => {
    tareaPropia(usuario, id);
    tareas.delete(id);
    return [204];
  },
};

const contrato = parse(readFileSync(raiz('docs/openapi.yaml'), 'utf8'));
const ajv = new Ajv({ strict: false, useDefaults: true });
const operaciones = Object.entries(contrato.paths).flatMap(([ruta, metodos]) =>
  Object.entries(metodos).map(([metodo, definicion]) => {
    const nombre = `${metodo.toUpperCase()} ${ruta}`;
    if (!acciones[nombre]) {
      throw new Error(`El contrato declara ${nombre} y el simulador no la implementa`);
    }
    const esquema = definicion.requestBody?.content['application/json'].schema;
    return {
      metodo: metodo.toUpperCase(),
      patron: new RegExp(`^${ruta.replace(/\{\w+\}/g, '([^/]+)')}$`),
      ejecutar: acciones[nombre],
      protegida: Boolean(definicion.security),
      validarCuerpo: esquema && ajv.compile(esquema),
      codigos: new Set(Object.keys(definicion.responses).map(Number)),
    };
  }),
);

function autenticar(cabecera) {
  const credencial = /^Bearer (.+)$/.exec(cabecera ?? '')?.[1];
  if (!credencial) {
    throw new ErrorApi(401, 'Falta la credencial');
  }
  if (vencidos.has(credencial)) {
    throw new ErrorApi(401, 'Credencial vencida');
  }
  const usuario = usuarios.get(credencial);
  if (!usuario) {
    throw new ErrorApi(401, 'Credencial inválida');
  }
  return usuario;
}

async function leerDatos(peticion, validar) {
  const partes = [];
  for await (const parte of peticion) {
    partes.push(parte);
  }
  let datos;
  try {
    datos = JSON.parse(Buffer.concat(partes).toString('utf8'));
  } catch {
    throw new ErrorApi(400, 'Datos inválidos');
  }
  // DEFECTO M3b: status omitido queda en done.
  if (datos && typeof datos === 'object' && datos.status === undefined) {
    datos.status = 'done';
  }
  if (!validar(datos)) {
    throw new ErrorApi(400, 'Datos inválidos');
  }
  return datos;
}

async function atender(peticion, ruta) {
  const operacion = operaciones.find((o) => o.metodo === peticion.method && o.patron.test(ruta));
  if (!operacion) {
    throw new ErrorApi(404, 'Ruta no declarada en el contrato');
  }
  let resultado;
  try {
    const usuario = operacion.protegida ? autenticar(peticion.headers.authorization) : undefined;
    const parametro = operacion.patron.exec(ruta)[1];
    if (parametro !== undefined && !/^-?\d+$/.test(parametro)) {
      throw new ErrorApi(400, 'Formato de id inválido');
    }
    const datos = operacion.validarCuerpo && (await leerDatos(peticion, operacion.validarCuerpo));
    resultado = operacion.ejecutar({ usuario, id: Number(parametro), datos });
  } catch (error) {
    if (!(error instanceof ErrorApi)) {
      throw error;
    }
    // El contrato no declara campos para los errores: «mensaje» es una elección del simulador.
    resultado = [error.codigo, { mensaje: error.message }];
  }
  if (!operacion.codigos.has(resultado[0])) {
    throw new Error(`Código ${resultado[0]} fuera del contrato`);
  }
  return resultado;
}

const servidor = createServer(async (peticion, respuesta) => {
  const ruta = new URL(peticion.url, base).pathname;
  let codigo;
  let cuerpo;
  try {
    [codigo, cuerpo] = await atender(peticion, ruta);
  } catch (error) {
    codigo = error instanceof ErrorApi ? error.codigo : 500;
    cuerpo = { mensaje: error instanceof ErrorApi ? error.message : 'Error interno' };
  }
  respuesta.writeHead(codigo, cuerpo && { 'content-type': 'application/json; charset=utf-8' });
  respuesta.end(cuerpo && JSON.stringify(cuerpo));
  console.log(`${new Date().toISOString()} ${peticion.method} ${ruta} ${codigo} tareas=${tareas.size}`);
});

servidor.listen(Number(base.port || 80), 'localhost', () => {
  console.log(`COPIA M3 CON DEFECTO INTENCIONAL en ${base.origin}, contrato ${contrato.info.version}`);
});
