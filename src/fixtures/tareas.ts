import type { RespuestaApi, TasksClient } from '../api/tasks.client';
import { tituloUnico, type Estado, type Tarea } from './datos';

/** Prepara las tareas de un caso y las elimina al terminar. */
export class GestorTareas {
  private readonly ids = new Set<number>();

  constructor(private readonly dueno: TasksClient) {}

  /** Crea una tarea del Usuario A. Si la preparación falla, el caso queda bloqueado. */
  async crear(status: Estado = 'pending'): Promise<Tarea> {
    const title = tituloUnico();
    const respuesta = await this.dueno.crear({ title, status });
    const id = this.registrar(respuesta);
    if (respuesta.estado !== 201 || id === undefined) {
      throw new Error(`BLOQUEADO: la preparación con POST /tasks respondió ${respuesta.estado}`);
    }
    return { id, title, status };
  }

  /** Devuelve una tarea que existió y ya fue eliminada. Evita usar identificadores fijos. */
  async crearYEliminar(): Promise<Tarea> {
    const tarea = await this.crear();
    const { estado } = await this.dueno.eliminar(tarea.id);
    if (estado !== 204) {
      throw new Error(`BLOQUEADO: la preparación con DELETE /tasks/{id} respondió ${estado}`);
    }
    return tarea;
  }

  /** Anota para limpieza el id que traiga una respuesta, también si la creación no se esperaba. */
  registrar(respuesta: RespuestaApi): number | undefined {
    let id: unknown;
    try {
      id = JSON.parse(respuesta.texto)?.id;
    } catch {
      return undefined;
    }
    if (typeof id !== 'number' || !Number.isInteger(id)) {
      return undefined;
    }
    this.ids.add(id);
    return id;
  }

  /** Elimina lo creado y devuelve lo que no se pudo limpiar. 404 significa que la tarea ya no existe. */
  async limpiar(): Promise<string[]> {
    const pendientes: string[] = [];
    for (const id of this.ids) {
      try {
        const { estado } = await this.dueno.eliminar(id);
        if (estado !== 204 && estado !== 404) {
          pendientes.push(`id ${id}: DELETE respondió ${estado}`);
        }
      } catch {
        pendientes.push(`id ${id}: DELETE sin respuesta`);
      }
    }
    return pendientes;
  }
}
