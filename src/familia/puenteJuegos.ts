// Puente único entre la casa del estudiante (/familia), las tareas juego y los juegos.
// Hoy abre los juegos locales de App.tsx (o muestra "Muy pronto" en tareas 3D);
// cuando la plataforma publique el juego 3D (repo juegos-cuaderno-de-goma), basta con
// cambiar URL_JUEGO_3D a '/juego3d/'.
import { juegosAbiertos } from '../entrada/Quien';
import { cartillaDe } from '../perfiles';
import { INVITADO } from '../progreso';

/** Dirección del juego 3D. Cuando la plataforma lo publique será '/juego3d/'. */
export const URL_JUEGO_3D: string | null = null;

export interface NinoPuente {
  id: string;
  /** Grado numérico (0 = transición, 1..5 = primaria). Si se omite se deduce de la cartilla del grupo. */
  grado?: number | null;
  /** Cartilla activa del grupo o del niño, como respaldo para deducir el grado. */
  cartillaId?: string | null;
}

export interface TareaPuente {
  id: string;
  titulo?: string;
  materia?: string;
  cartillaId?: string | null;
  misionId?: string | null;
  motor?: string;
  items?: string[];
}

export type ResultadoPuente =
  | { tipo: 'juego-3d'; url: string }
  | { tipo: 'juego-local' }
  | { tipo: 'mision-local'; misionId: string }
  | { tipo: 'cerrado' }
  | { tipo: 'muy-pronto' };

export const TITULO_JUEGOS_CERRADOS = 'Los juegos se están terminando';

export const TEXTO_JUEGOS_CERRADOS =
  'Goma y sus amigos están pintando los mapas nuevos y armando los juegos de cada grado, y muy pronto los podrás jugar con tu profe en el colegio.';

export const puedeAbrirJuegos = (): boolean => juegosAbiertos();

function idNino(nino: NinoPuente | string): string {
  const crudo = typeof nino === 'string' ? nino : nino.id;
  return crudo || INVITADO;
}

/** Deduce el grado numérico (0 = transición, 1..5) desde el id o etiqueta de una cartilla. */
export function gradoDeCartilla(cartillaId?: string | null, gradoTexto?: string | number | null): number | null {
  if (typeof gradoTexto === 'number' && Number.isInteger(gradoTexto) && gradoTexto >= 0 && gradoTexto <= 5) {
    return gradoTexto;
  }
  if (cartillaId) {
    const m = /-(\d+)$/.exec(cartillaId.trim());
    if (m) {
      const n = Number(m[1]);
      if (n >= 0 && n <= 5) return n;
    }
  }
  if (typeof gradoTexto === 'string') {
    const limpio = gradoTexto.trim().toLowerCase();
    if (limpio.startsWith('t')) return 0;
    const d = /[0-5]/.exec(limpio);
    if (d) return Number(d[0]);
  }
  return null;
}

function gradoNino(nino: NinoPuente | string, cartillaFallback?: string | null): number | null {
  if (typeof nino !== 'string') {
    if (typeof nino.grado === 'number' && Number.isInteger(nino.grado) && nino.grado >= 0 && nino.grado <= 5) {
      return nino.grado;
    }
    const porProp = gradoDeCartilla(nino.cartillaId);
    if (porProp !== null) return porProp;
  }
  const id = idNino(nino);
  const deGrupo = id !== INVITADO ? gradoDeCartilla(cartillaDe(id)) : null;
  if (deGrupo !== null) return deGrupo;
  return gradoDeCartilla(cartillaFallback);
}

/** Construye la URL del juego 3D principal con solo el id interno del niño y su grado (nunca el apodo). */
export function urlJuegoPrincipal3D(nino: NinoPuente | string): string | null {
  if (!URL_JUEGO_3D) return null;
  const params = new URLSearchParams({ nino: idNino(nino) });
  const grado = gradoNino(nino);
  if (grado !== null) params.set('grado', String(grado));
  return `${URL_JUEGO_3D}?${params.toString()}`;
}

/** Construye la URL del juego 3D para una tarea (nino, grado y tarea; los ítems nunca viajan en la URL). */
export function urlTareaJuego3D(tarea: TareaPuente, nino: NinoPuente | string): string | null {
  if (!URL_JUEGO_3D) return null;
  const params = new URLSearchParams({ nino: idNino(nino) });
  const grado = gradoNino(nino, tarea.cartillaId);
  if (grado !== null) params.set('grado', String(grado));
  params.set('tarea', tarea.id);
  return `${URL_JUEGO_3D}?${params.toString()}`;
}

/**
 * Abre el juego principal del niño:
 * - Si los juegos están cerrados (JUEGOS_PUBLICOS = false y sin ?vista-previa=1), avisa con Goma.
 * - Si URL_JUEGO_3D existe, navega a `${URL_JUEGO_3D}?nino=<id>`.
 * - Si no, delega al juego local actual (`onJuegoLocal` de App.tsx).
 */
export function abrirJuegoPrincipal(
  nino: NinoPuente | string,
  opciones?: {
    onJuegoLocal?: () => void;
    onCerrado?: () => void;
  },
): ResultadoPuente {
  if (!puedeAbrirJuegos()) {
    opciones?.onCerrado?.();
    return { tipo: 'cerrado' };
  }
  const url = urlJuegoPrincipal3D(nino);
  if (url) {
    location.assign(url);
    return { tipo: 'juego-3d', url };
  }
  opciones?.onJuegoLocal?.();
  return { tipo: 'juego-local' };
}

/**
 * Abre una tarea juego:
 * - Si trae `misionId`, abre la misión local como hoy (respetando juegosAbiertos).
 * - Si trae `motor` e `items` y existe `URL_JUEGO_3D`, navega a `${URL_JUEGO_3D}?nino=<id>&tarea=<id-tarea>`.
 * - Si todavía no existe el juego 3D, abre la vista amable "Muy pronto" con voz de Goma.
 */
export function abrirTareaJuego(
  tarea: TareaPuente,
  nino: NinoPuente | string,
  opciones?: {
    onMisionLocal?: (misionId: string, tareaId: string) => void;
    onMuyPronto?: (tarea: TareaPuente) => void;
    onCerrado?: () => void;
  },
): ResultadoPuente {
  if (tarea.misionId) {
    if (!puedeAbrirJuegos()) {
      opciones?.onCerrado?.();
      return { tipo: 'cerrado' };
    }
    opciones?.onMisionLocal?.(tarea.misionId, tarea.id);
    return { tipo: 'mision-local', misionId: tarea.misionId };
  }

  const esTarea3D = Boolean(tarea.motor && Array.isArray(tarea.items));
  if (esTarea3D && URL_JUEGO_3D) {
    if (!puedeAbrirJuegos()) {
      opciones?.onCerrado?.();
      return { tipo: 'cerrado' };
    }
    const url = urlTareaJuego3D(tarea, nino);
    if (url) {
      location.assign(url);
      return { tipo: 'juego-3d', url };
    }
  }

  opciones?.onMuyPronto?.(tarea);
  return { tipo: 'muy-pronto' };
}

/** Ruta de regreso a la casa del niño celebrando una tarea recién completada. */
export function rutaRegresoTareaHecha(tareaId: string): string {
  const params = new URLSearchParams({ 'tarea-hecha': tareaId });
  return `/familia?${params.toString()}`;
}

/** Lee `?tarea-hecha=<id>` de la URL actual y limpia el parámetro sin recargar la página. */
export function leerYLimpiarTareaHecha(): string | null {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('tarea-hecha')?.trim();
    if (!id) return null;
    params.delete('tarea-hecha');
    const restante = params.toString();
    const nuevaUrl = `${location.pathname}${restante ? `?${restante}` : ''}${location.hash}`;
    history.replaceState(history.state, '', nuevaUrl);
    return id;
  } catch {
    return null;
  }
}
