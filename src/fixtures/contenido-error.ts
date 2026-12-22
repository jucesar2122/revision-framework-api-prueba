/*
 * SQL sin distinguir mayúsculas (ACT-04). Exige la forma de una sentencia, porque "select", "from",
 * "update" o "set" también aparecen en mensajes normales en inglés.
 */
const COLUMNA = String.raw`[\w$."\x60\[\]*]+(?:\([^()]*\))?(?:\s+as\s+\w+)?`;
const TABLA = String.raw`(?!(?:the|an?|this|that|these|those|your|our|my|its|below|above|here)\b)[\w$."\x60\[\]]+`;
const SQL_SIN_MAYUSCULAS: readonly RegExp[] = [
  new RegExp(String.raw`\bselect\s+(?:distinct\s+)?(?!(?:one|any|some|all|it|them|either|another|each|none)\s+from\b)${COLUMNA}(?:\s*,\s*${COLUMNA})*\s+from\s+${TABLA}`, 'i'),
  new RegExp(String.raw`\binsert\s+into\s+${TABLA}\s*(?:\(|(?:values|select|default|set)\b)`, 'i'),
  new RegExp(String.raw`\bupdate\s+${TABLA}\s+(?:(?:as\s+)?\w+\s+)?set\s+[\w$."\x60\[\]]+\s*=`, 'i'),
  new RegExp(String.raw`\bdelete\s+from\s+${TABLA}\s*(?:$|;|(?:where|using|returning)\b)`, 'im'),
  /\bsqlstate\b/i,
];

/** Patrones de la sección 3.3 de estrategia-pruebas.md, confirmados en DEC-19 y ampliados por ACT-04. */
const PATRONES: ReadonlyArray<readonly [string, RegExp]> = [
  ['stack trace', /Traceback \(most recent call last\)/],
  ['stack trace', /Exception in thread/],
  ['stack trace', /\bat\s+[\w$.<>]+\s*\([^()]*:\d+\)/],
  ['SQL', /SQLSTATE/],
  ['SQL', /\bSELECT\b[\s\S]+?\bFROM\b/],
  ['SQL', /\bINSERT INTO\b/],
  ['SQL', /\bUPDATE\b[\s\S]+?\bSET\b/],
  ['SQL', /\bDELETE FROM\b/],
  ...SQL_SIN_MAYUSCULAS.map((patron) => ['SQL', patron] as const),
  ['ruta interna', /\b[A-Za-z]:\\/],
  ['ruta interna', /\/(?:home|var|usr|opt|srv)\//],
];

function textosDe(valor: unknown): string[] {
  if (typeof valor === 'string') {
    return [valor];
  }
  if (valor !== null && typeof valor === 'object') {
    return Object.entries(valor).flatMap(([clave, interno]) => [clave, ...textosDe(interno)]);
  }
  return [];
}

/**
 * Revisa el cuerpo completo de un error y devuelve los hallazgos.
 * No exige ningún campo por nombre, porque el contrato no los declara (DEC-05).
 */
export function hallazgosDelError(cuerpo: string, titulosAjenos: readonly string[] = []): string[] {
  const hallazgos = new Set<string>();
  let textos: string[];
  try {
    // Se revisan los textos ya decodificados: "\/home\/" y "/home/" son la misma ruta.
    textos = textosDe(JSON.parse(cuerpo));
  } catch {
    hallazgos.add('el cuerpo no es JSON');
    textos = [cuerpo];
  }

  for (const texto of textos) {
    for (const [tipo, patron] of PATRONES) {
      if (patron.test(texto)) {
        hallazgos.add(`contiene ${tipo}`);
      }
    }
    if (titulosAjenos.some((titulo) => texto.includes(titulo))) {
      hallazgos.add('contiene el title de otro usuario');
    }
  }
  return [...hallazgos];
}
