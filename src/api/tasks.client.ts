export interface RespuestaApi {
  estado: number;
  contentType: string | null;
  texto: string;
}

/**
 * Cliente de las operaciones de /tasks.
 *
 * Usa fetch de Node porque el cliente HTTP de Playwright escribe todas las cabeceras,
 * incluida Authorization, en el registro de sus errores, y DEC-09 prohíbe tokens en logs.
 */
export class TasksClient {
  /** Sin credencial, la petición sale sin el encabezado Authorization. */
  constructor(
    private readonly urlBase: string,
    private readonly credencial?: string,
  ) {}

  crear(datos: unknown): Promise<RespuestaApi> {
    return this.enviar('POST', '/tasks', datos);
  }

  consultar(id: number | string): Promise<RespuestaApi> {
    return this.enviar('GET', `/tasks/${encodeURIComponent(id)}`);
  }

  eliminar(id: number | string): Promise<RespuestaApi> {
    return this.enviar('DELETE', `/tasks/${encodeURIComponent(id)}`);
  }

  private async enviar(metodo: string, ruta: string, datos?: unknown): Promise<RespuestaApi> {
    const cabeceras: Record<string, string> = { Accept: 'application/json' };
    if (this.credencial !== undefined) {
      cabeceras.Authorization = `Bearer ${this.credencial}`;
    }
    if (datos !== undefined) {
      cabeceras['Content-Type'] = 'application/json';
    }

    const respuesta = await fetch(`${this.urlBase}${ruta}`, {
      method: metodo,
      headers: cabeceras,
      body: datos === undefined ? undefined : JSON.stringify(datos),
      // Una redirección se devuelve tal cual: el token no sale hacia otro host.
      redirect: 'manual',
    });

    return {
      estado: respuesta.status,
      contentType: respuesta.headers.get('content-type'),
      texto: await respuesta.text(),
    };
  }
}
