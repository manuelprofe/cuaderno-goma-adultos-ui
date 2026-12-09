// Adaptador único de datos para el panel del estudiante y la familia (/familia).
// Llama por RPC a las funciones de la migración 024 con la misma sesión anónima del aparato
// que usa src/nube.ts. Si no hay nube, si el niño es invitado o si la función aún no existe
// en Supabase, devuelve los datos de respaldo de datosEjemplo.ts sin romper ninguna vista.
import { ahoraColombia, DIAS_ESCOLARES, esFaltaMigracion, type DatosMiDiaFamilia, type NovedadFamilia } from '../horarioEscolar';
import { hayNube, type TareaNino } from '../perfiles';
import { INVITADO, type Conducta } from '../progreso';
import { campo, ErrorCuenta, errorDe, pedir, renovarTokens, tokensDe, type Tokens } from '../supabase';
import {
  aceptarNormasChatEjemplo,
  agregarMensajeChatEjemplo,
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  crearMiDiaEjemplo,
  etiquetaMotor,
  marcarTareaHechaEjemplo,
  MOTIVOS_INASISTENCIA,
  obtenerAsistenciaEjemplo,
  obtenerChatGrupoEjemplo,
  obtenerNotasEjemplo,
  obtenerTareasEjemplo,
  registrarAvisoInasistenciaEjemplo,
  TEMAS_APRENDO_EJEMPLO,
  type CapituloVideoEjemplo,
  type ContenidoTareaJuego,
  type EstadoChatGrupo,
  type MensajeChatGrupo,
  type NotaPublicada,
  type RegistroAsistencia,
  type ResumenAsistencia,
  type TareaJuego,
  type TemaAprendo,
} from './datosEjemplo';

export {
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  crearMiDiaEjemplo,
  etiquetaMotor,
  MOTIVOS_INASISTENCIA,
  TEMAS_APRENDO_EJEMPLO,
  type CapituloVideoEjemplo,
  type ContenidoTareaJuego,
  type EstadoChatGrupo,
  type MensajeChatGrupo,
  type NotaPublicada,
  type RegistroAsistencia,
  type ResumenAsistencia,
  type TareaJuego,
  type TemaAprendo,
};

export function combinarTareasEstudiante(
  tareasReales: readonly TareaNino[],
  tareasAdaptador: readonly TareaJuego[],
): TareaJuego[] {
  if (!tareasReales.length) return [...tareasAdaptador];
  const idsReales = new Set(tareasReales.map((t) => t.id));
  const convertidas: TareaJuego[] = tareasReales.map((t, idx) => ({
    id: t.id,
    titulo: `Tarea de tu profe ${idx + 1}`,
    materia: t.cartilla.startsWith('matematicas')
      ? 'Matemáticas'
      : t.cartilla.startsWith('espanol')
        ? 'Español'
        : t.cartilla.startsWith('artistica')
          ? 'Artística'
          : 'Inglés',
    tema: t.mision.replace(/-/g, ' '),
    cartilla_id: t.cartilla,
    mision_id: t.mision,
    contenido: { motor: 'escucha', items: [t.mision] },
    hasta: t.hasta,
    hecha: t.hecha,
    hecha_en: null,
    descripcionNino: 'Toca el botón verde para abrir esta tarea de tu profe y practicar jugando.',
  }));
  const adicionales = tareasAdaptador.filter((t) => !idsReales.has(t.id));
  return [...convertidas, ...adicionales];
}

// ---------------------------------------------------------------- Preferencias locales de familia

export const CLAVE_DOBLE_TOQUE = 'cuaderno.familia.dobleToque';
const PREFIJO_ENTENDIDO = 'cuaderno.familia.entendido.';

export type ConductaCalcomania = Exclude<Conducta, 'anterior'>;
export type ConteoCalcomanias = Partial<Record<ConductaCalcomania, number>>;

export interface CalcomaniaNueva {
  conducta: ConductaCalcomania;
  cantidadNueva: number;
  total: number;
}

export const claveCalcomaniasVistas = (estudianteId: string) =>
  `cuaderno.nino.${estudianteId || INVITADO}.calcomaniasVistas`;

export function leerCalcomaniasVistas(estudianteId: string): ConteoCalcomanias | null {
  try {
    const crudo = localStorage.getItem(claveCalcomaniasVistas(estudianteId));
    if (!crudo) return null;
    const dato = JSON.parse(crudo) as unknown;
    return dato && typeof dato === 'object' && !Array.isArray(dato) ? (dato as ConteoCalcomanias) : null;
  } catch {
    return null;
  }
}

export function guardarCalcomaniasVistas(estudianteId: string, conteos: ConteoCalcomanias): void {
  try {
    localStorage.setItem(claveCalcomaniasVistas(estudianteId), JSON.stringify(conteos));
  } catch {
    /* sin almacenamiento local */
  }
}

export function detectarCalcomaniasNuevas(
  actuales: ConteoCalcomanias,
  vistas: ConteoCalcomanias | null,
  esEjemplo = false,
): CalcomaniaNueva[] {
  const entradas = Object.entries(actuales) as [ConductaCalcomania, number | undefined][];
  if (vistas === null) {
    const ganadas = entradas
      .filter(([, total]) => (total ?? 0) > 0)
      .map(([conducta, total]) => ({
        conducta,
        cantidadNueva: esEjemplo ? 1 : (total ?? 0),
        total: total ?? 0,
      }));
    if (!ganadas.length) return [];
    // En la vista de ejemplo destacamos una calcomanía en la primera visita; con avance real, todas las ganadas.
    if (esEjemplo) {
      const destacada = ganadas.find((g) => g.conducta === 'completar') ?? ganadas[0];
      return [destacada];
    }
    return ganadas;
  }
  const nuevas: CalcomaniaNueva[] = [];
  for (const [conducta, totalRaw] of entradas) {
    const total = totalRaw ?? 0;
    const vista = vistas[conducta] ?? 0;
    if (total > vista) {
      nuevas.push({ conducta, cantidadNueva: total - vista, total });
    }
  }
  return nuevas;
}

export function leerDobleToque(): boolean {
  try {
    return localStorage.getItem(CLAVE_DOBLE_TOQUE) === '1';
  } catch {
    return false;
  }
}

export function guardarDobleToque(activo: boolean): void {
  try {
    if (activo) localStorage.setItem(CLAVE_DOBLE_TOQUE, '1');
    else localStorage.removeItem(CLAVE_DOBLE_TOQUE);
  } catch {
    /* sin almacenamiento local */
  }
}

export function leerAnuncioEntendido(id: string): boolean {
  try {
    return localStorage.getItem(PREFIJO_ENTENDIDO + id) === '1';
  } catch {
    return false;
  }
}

export function marcarAnuncioEntendido(id: string): void {
  try {
    localStorage.setItem(PREFIJO_ENTENDIDO + id, '1');
  } catch {
    /* sin almacenamiento local */
  }
}

// ---------------------------------------------------------------- Sesión RPC del aparato (mismo mecanismo de src/nube.ts)

const LLAVE_APARATO = 'pc_aparato_v1';

function leerSesion(): Tokens | null {
  try {
    const s = JSON.parse(localStorage.getItem(LLAVE_APARATO) ?? 'null') as Tokens | null;
    return s && typeof s.access === 'string' && typeof s.refresh === 'string' ? s : null;
  } catch {
    return null;
  }
}

function guardarSesion(s: Tokens) {
  try {
    localStorage.setItem(LLAVE_APARATO, JSON.stringify({ access: s.access, refresh: s.refresh, vence: s.vence }));
  } catch {
    /* sin almacenamiento */
  }
}

let sesion = leerSesion();

async function tokenAparato(): Promise<string> {
  if (sesion && sesion.vence - Date.now() > 60_000) return sesion.access;
  if (sesion) {
    const r = await renovarTokens(sesion.refresh);
    if (r) {
      sesion = r.tokens;
      guardarSesion(sesion);
      return sesion.access;
    }
  }
  const r = await pedir('/auth/v1/signup', { cuerpo: { data: {} } });
  if (!r.ok) throw new ErrorCuenta('otro', campo(r.datos, 'msg') || `HTTP ${r.status}`);
  sesion = tokensDe(r.datos);
  guardarSesion(sesion);
  return sesion.access;
}

async function rpc<T>(funcion: string, args: Record<string, unknown>): Promise<T> {
  const r = await pedir(`/rest/v1/rpc/${funcion}`, { cuerpo: args, token: await tokenAparato() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T;
}

function usarRespaldoPorError(e: unknown): boolean {
  if (esFaltaMigracion(e)) return true;
  if (e instanceof ErrorCuenta && e.falla === 'sin-config') return true;
  return false;
}

function esInvitadoOSinNube(estudianteId: string): boolean {
  return !hayNube || !estudianteId || estudianteId === INVITADO;
}

// ---------------------------------------------------------------- Rangos de periodo (Calendario A)

export function rangoFechasPeriodo(periodo: number, anio = Number(ahoraColombia().fechaIso.slice(0, 4)) || 2026): {
  desde: string;
  hasta: string;
} {
  switch (periodo) {
    case 1:
      return { desde: `${anio}-01-15`, hasta: `${anio}-04-10` };
    case 2:
      return { desde: `${anio}-04-11`, hasta: `${anio}-06-30` };
    case 3:
      return { desde: `${anio}-07-01`, hasta: `${anio}-09-30` };
    case 4:
    default:
      return { desde: `${anio}-10-01`, hasta: `${anio}-12-31` };
  }
}

// ---------------------------------------------------------------- Normalizadores de respuesta 024

function normalizarMateria(valor: unknown): TareaJuego['materia'] {
  const s = String(valor ?? '').toLowerCase();
  if (s.includes('mat')) return 'Matemáticas';
  if (s.includes('esp') || s.includes('leng')) return 'Español';
  if (s.includes('ing')) return 'Inglés';
  if (s.includes('art')) return 'Artística';
  return 'Matemáticas';
}

function normalizarEstadoAsistencia(valor: unknown): RegistroAsistencia['estado'] {
  const s = String(valor ?? '').toLowerCase();
  if (s === 'excusa' || s === 'aviso' || s === 'justificada') return 'excusa';
  if (s === 'falto' || s === 'ausente') return 'falto';
  return 'asistio';
}

function normalizarAsistencia(crudo: unknown, periodo: number, hoyIso: string): ResumenAsistencia {
  if (crudo && typeof crudo === 'object' && !Array.isArray(crudo)) {
    const obj = crudo as Record<string, unknown>;
    const registros = Array.isArray(obj.registros)
      ? (obj.registros as Record<string, unknown>[]).map((r) => ({
          fecha: String(r.fecha ?? ''),
          estado: normalizarEstadoAsistencia(r.estado),
          nota: r.nota ? String(r.nota) : null,
        }))
      : [];
    const asistidos =
      typeof obj.dias_asistidos === 'number'
        ? obj.dias_asistidos
        : registros.filter((r) => r.estado === 'asistio').length;
    const faltados =
      typeof obj.dias_faltados === 'number'
        ? obj.dias_faltados
        : registros.filter((r) => r.estado !== 'asistio').length;
    return {
      periodo: typeof obj.periodo === 'number' ? obj.periodo : periodo,
      dias_asistidos: asistidos,
      dias_faltados: faltados,
      aviso_hoy_enviado:
        typeof obj.aviso_hoy_enviado === 'boolean'
          ? obj.aviso_hoy_enviado
          : registros.some((r) => r.fecha === hoyIso && r.estado === 'excusa'),
      registros,
    };
  }
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  const registros: RegistroAsistencia[] = filas.map((r) => ({
    fecha: String(r.fecha ?? ''),
    estado: normalizarEstadoAsistencia(r.estado),
    nota: r.nota ? String(r.nota) : r.motivo ? String(r.motivo) : null,
  }));
  return {
    periodo,
    dias_asistidos: registros.filter((r) => r.estado === 'asistio').length,
    dias_faltados: registros.filter((r) => r.estado !== 'asistio').length,
    aviso_hoy_enviado: registros.some((r) => r.fecha === hoyIso && r.estado === 'excusa'),
    registros,
  };
}

function normalizarNotas(crudo: unknown, periodo?: number): NotaPublicada[] {
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  const lista: NotaPublicada[] = filas.map((f, idx) => {
    const publicada = Boolean(f.publicada ?? f.valoracion !== null);
    return {
      id: String(f.id ?? `nota-${idx}`),
      materia: String(f.materia ?? 'Materia'),
      periodo: typeof f.periodo === 'number' ? f.periodo : 1,
      publicada,
      desempeno: publicada && f.desempeno ? (String(f.desempeno) as NotaPublicada['desempeno']) : null,
      valoracion: publicada && typeof f.valoracion === 'number' ? f.valoracion : null,
      comentario: publicada && f.comentario ? String(f.comentario) : null,
      publicada_en: publicada && f.publicada_en ? String(f.publicada_en) : null,
    };
  });
  return periodo ? lista.filter((n) => n.periodo === periodo) : lista;
}

function normalizarTareas(crudo: unknown): TareaJuego[] {
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  return filas.map((f, idx) => {
    const cont = (f.contenido && typeof f.contenido === 'object' ? f.contenido : {}) as Record<string, unknown>;
    const motor = String(cont.motor ?? f.motor ?? 'recta');
    const items = Array.isArray(cont.items)
      ? cont.items.map(String)
      : Array.isArray(f.items)
        ? f.items.map(String)
        : [];
    return {
      id: String(f.id ?? `tarea-${idx}`),
      titulo: String(f.titulo ?? f.tema ?? `Tarea ${idx + 1}`),
      materia: normalizarMateria(f.materia ?? f.cartilla_id),
      tema: String(f.tema ?? ''),
      cartilla_id: String(f.cartilla_id ?? f.cartilla ?? ''),
      mision_id: f.mision_id ? String(f.mision_id) : null,
      contenido: { motor, items },
      hasta: f.hasta ? String(f.hasta) : null,
      hecha: Boolean(f.hecha),
      hecha_en: f.hecha_en ? String(f.hecha_en) : null,
      descripcionNino: String(
        f.descripcion ?? 'Toca el botón verde para abrir esta tarea de tu profe y practicar jugando.',
      ),
    };
  });
}

function normalizarMensajeChat(f: Record<string, unknown>, idx: number): MensajeChatGrupo {
  const rol: 'docente' | 'familia' = f.rol === 'docente' ? 'docente' : 'familia';
  const autor =
    rol === 'docente'
      ? 'El docente'
      : f.autor_visible === 'Ustedes' || f.es_propio === true
        ? 'Ustedes'
        : 'Una familia';
  return {
    id: String(f.id ?? `chat-${idx}`),
    rol,
    autor_visible: autor,
    texto: String(f.texto ?? f.mensaje ?? ''),
    creado: String(f.creado ?? new Date().toISOString()),
  };
}

function normalizarChat(crudo: unknown): EstadoChatGrupo {
  if (crudo && typeof crudo === 'object' && !Array.isArray(crudo)) {
    const obj = crudo as Record<string, unknown>;
    const msgs = Array.isArray(obj.mensajes)
      ? (obj.mensajes as Record<string, unknown>[]).map(normalizarMensajeChat)
      : [];
    return {
      modo_anuncios: Boolean(obj.modo_anuncios),
      normas_aceptadas: typeof obj.normas_aceptadas === 'boolean' ? obj.normas_aceptadas : undefined,
      mensajes: msgs,
    };
  }
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  return {
    modo_anuncios: false,
    mensajes: filas.map(normalizarMensajeChat),
  };
}

// ---------------------------------------------------------------- API pública del adaptador (migración 024)

export async function asistencia(
  estudianteId: string,
  desde?: string,
  hasta?: string,
  periodo = 1,
): Promise<ResumenAsistencia & { esEjemplo: boolean }> {
  const hoyIso = ahoraColombia().fechaIso;
  if (esInvitadoOSinNube(estudianteId)) {
    return { ...obtenerAsistenciaEjemplo(hoyIso, periodo), esEjemplo: true };
  }
  const rango = rangoFechasPeriodo(periodo);
  try {
    const datos = await rpc<unknown>('asistencia_familia', {
      p_estudiante: estudianteId,
      p_desde: desde ?? rango.desde,
      p_hasta: hasta ?? rango.hasta,
    });
    return { ...normalizarAsistencia(datos, periodo, hoyIso), esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { ...obtenerAsistenciaEjemplo(hoyIso, periodo), esEjemplo: true };
    }
    throw e;
  }
}

export async function avisarAusencia(
  estudianteId: string,
  fecha: string,
  motivo: string,
  nota = '',
  periodo = 1,
): Promise<ResumenAsistencia & { esEjemplo: boolean }> {
  const motivoFinal = nota.trim() ? `${motivo}: ${nota.trim()}` : motivo;
  if (esInvitadoOSinNube(estudianteId)) {
    return { ...registrarAvisoInasistenciaEjemplo(fecha, motivo, nota, periodo), esEjemplo: true };
  }
  try {
    await rpc<unknown>('avisar_ausencia', {
      p_estudiante: estudianteId,
      p_fecha: fecha,
      p_motivo: motivoFinal,
    });
    return await asistencia(estudianteId, undefined, undefined, periodo);
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { ...registrarAvisoInasistenciaEjemplo(fecha, motivo, nota, periodo), esEjemplo: true };
    }
    throw e;
  }
}

export async function notas(
  estudianteId: string,
  periodo = 1,
): Promise<{ notas: NotaPublicada[]; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    return { notas: obtenerNotasEjemplo(periodo), esEjemplo: true };
  }
  try {
    const datos = await rpc<unknown>('notas_familia', {
      p_estudiante: estudianteId,
    });
    return { notas: normalizarNotas(datos, periodo), esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { notas: obtenerNotasEjemplo(periodo), esEjemplo: true };
    }
    throw e;
  }
}

export async function tareasJuego(
  estudianteId: string,
): Promise<{ tareas: TareaJuego[]; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    return { tareas: obtenerTareasEjemplo(), esEjemplo: true };
  }
  try {
    const datos = await rpc<unknown>('mis_tareas_juego', {
      p_estudiante: estudianteId,
    });
    return { tareas: normalizarTareas(datos), esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { tareas: obtenerTareasEjemplo(), esEjemplo: true };
    }
    throw e;
  }
}

export async function guardarResultadoTarea(
  estudianteId: string,
  tareaId: string,
  aciertos: number,
  total: number,
): Promise<{ ok: boolean; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    marcarTareaHechaEjemplo(tareaId);
    return { ok: true, esEjemplo: true };
  }
  try {
    await rpc<unknown>('guardar_resultado_tarea', {
      p_estudiante: estudianteId,
      p_tarea: tareaId,
      p_aciertos: aciertos,
      p_total: total,
    });
    return { ok: true, esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      marcarTareaHechaEjemplo(tareaId);
      return { ok: true, esEjemplo: true };
    }
    throw e;
  }
}

export async function chat(
  estudianteId: string,
  antes: string | null = null,
): Promise<EstadoChatGrupo & { esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    return { ...obtenerChatGrupoEjemplo(), esEjemplo: true };
  }
  try {
    const datos = await rpc<unknown>('chat_familia', {
      p_estudiante: estudianteId,
      p_antes: antes,
    });
    return { ...normalizarChat(datos), esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { ...obtenerChatGrupoEjemplo(), esEjemplo: true };
    }
    throw e;
  }
}

export async function aceptarNormasChat(
  estudianteId: string,
): Promise<{ ok: boolean; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    aceptarNormasChatEjemplo();
    return { ok: true, esEjemplo: true };
  }
  try {
    await rpc<unknown>('chat_aceptar_normas', {
      p_estudiante: estudianteId,
    });
    aceptarNormasChatEjemplo();
    return { ok: true, esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      aceptarNormasChatEjemplo();
      return { ok: true, esEjemplo: true };
    }
    throw e;
  }
}

export async function enviarChat(
  estudianteId: string,
  mensaje: string,
): Promise<{ estado: EstadoChatGrupo; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    return { estado: agregarMensajeChatEjemplo('', mensaje), esEjemplo: true };
  }
  try {
    await rpc<unknown>('chat_enviar_familia', {
      p_estudiante: estudianteId,
      p_mensaje: mensaje,
    });
    const actualizado = await chat(estudianteId, null);
    return { estado: actualizado, esEjemplo: actualizado.esEjemplo };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { estado: agregarMensajeChatEjemplo('', mensaje), esEjemplo: true };
    }
    throw e;
  }
}

// ---------------------------------------------------------------- Mi día y Mi semana para la familia

export async function miDia(
  estudianteId: string,
  cartillaId: string,
): Promise<{ datos: DatosMiDiaFamilia; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    return { datos: crearMiDiaEjemplo(cartillaId), esEjemplo: true };
  }
  try {
    const nube = await import('../nube');
    const res = await nube.miDiaFamilia(estudianteId);
    if (res === null) {
      return { datos: crearMiDiaEjemplo(cartillaId), esEjemplo: true };
    }
    return { datos: res, esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      return { datos: crearMiDiaEjemplo(cartillaId), esEjemplo: true };
    }
    throw e;
  }
}

export interface DiaSemanaBase {
  diaSemana: number;
  nombre: string;
  corto: string;
  fechaIso: string;
  fechaCorta: string;
  esHoy: boolean;
  esFuturo: boolean;
}

export interface DiaSemanaFamilia extends DiaSemanaBase {
  asistencia: RegistroAsistencia | null;
  tareasHechas: TareaJuego[];
  tareasPendientes: TareaJuego[];
  novedades: NovedadFamilia[];
}

export interface ResumenSemanaFamilia {
  hoyIso: string;
  rangoTexto: string;
  dias: DiaSemanaFamilia[];
  totalAsistidos: number;
  totalFaltados: number;
  totalTareasHechas: number;
  totalNovedades: number;
  esEjemplo: boolean;
}

function sumarDiasIso(iso: string, delta: number): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  const f = new Date(Date.UTC(a || 2026, (m || 1) - 1, (d || 1) + delta, 12));
  const yy = f.getUTCFullYear();
  const mm = String(f.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(f.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function fechaCortaSemana(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!a || !m || !d) return iso;
  const f = new Date(Date.UTC(a, m - 1, d, 12));
  return new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    day: 'numeric',
    month: 'short',
  }).format(f);
}

/** Devuelve lunes a viernes de la semana actual en Colombia. */
export function diasSemanaActual(hoyIso = ahoraColombia().fechaIso): DiaSemanaBase[] {
  const [a, m, d] = hoyIso.slice(0, 10).split('-').map(Number);
  const f = new Date(Date.UTC(a || 2026, (m || 1) - 1, d || 1, 12));
  const dow = f.getUTCDay(); // 0 = dom, 1 = lun .. 6 = sáb
  const diaIso = dow === 0 ? 7 : dow;
  const lunesIso = sumarDiasIso(hoyIso, -(diaIso - 1));

  return DIAS_ESCOLARES.map((item, idx) => {
    const fechaIso = sumarDiasIso(lunesIso, idx);
    return {
      diaSemana: item.dia,
      nombre: item.nombre,
      corto: item.corto,
      fechaIso,
      fechaCorta: fechaCortaSemana(fechaIso),
      esHoy: fechaIso === hoyIso,
      esFuturo: fechaIso > hoyIso,
    };
  });
}

function rangoSemanaTexto(dias: readonly DiaSemanaBase[]): string {
  if (!dias.length) return '';
  const primero = dias[0];
  const ultimo = dias[dias.length - 1];
  return `Del ${primero.nombre.toLowerCase()} ${primero.fechaCorta} al ${ultimo.nombre.toLowerCase()} ${ultimo.fechaCorta}`;
}

/** Reancla una fecha ISO de ejemplo (semana de 2026-12-07) a la semana visible si hoy es otra semana. */
function adaptarFechaEjemploASemana(fechaIso: string | null | undefined, lunesIso: string): string | null {
  if (!fechaIso) return null;
  const soloFecha = fechaIso.slice(0, 10);
  const baseLunes = Date.UTC(2026, 11, 7, 12); // 2026-12-07 (lunes)
  const [a, m, d] = soloFecha.split('-').map(Number);
  if (!a || !m || !d) return null;
  const actual = Date.UTC(a, m - 1, d, 12);
  const diffDias = Math.round((actual - baseLunes) / 86_400_000);
  if (diffDias < 0 || diffDias > 4) return soloFecha;
  return sumarDiasIso(lunesIso, diffDias);
}

export async function miSemana(
  estudianteId: string,
  cartillaId: string,
  tareasReales: readonly TareaNino[] = [],
): Promise<ResumenSemanaFamilia> {
  const hoyIso = ahoraColombia().fechaIso;
  const baseDias = diasSemanaActual(hoyIso);
  const lunesIso = baseDias[0]?.fechaIso ?? hoyIso;
  const viernesIso = baseDias[baseDias.length - 1]?.fechaIso ?? hoyIso;

  const [resAsist, resTareas, resMiDia] = await Promise.all([
    asistencia(estudianteId, lunesIso, viernesIso, 1),
    tareasJuego(estudianteId),
    miDia(estudianteId, cartillaId),
  ]);

  const tareas = combinarTareasEstudiante(tareasReales, resTareas.tareas);
  const fechasSemana = new Set(baseDias.map((d) => d.fechaIso));
  const esEjemplo = resAsist.esEjemplo || resTareas.esEjemplo || resMiDia.esEjemplo;

  const hayCoincidenciaAsist = resAsist.registros.some((r) => fechasSemana.has(r.fecha.slice(0, 10)));
  const registrosSemana =
    resAsist.esEjemplo && !hayCoincidenciaAsist
      ? resAsist.registros.map((r) => ({
          ...r,
          fecha: adaptarFechaEjemploASemana(r.fecha, lunesIso) ?? r.fecha,
        }))
      : resAsist.registros;

  const hayCoincidenciaNov = resMiDia.datos.novedades.some((n) => fechasSemana.has(n.fecha.slice(0, 10)));
  const novedadesSemana =
    resMiDia.esEjemplo && !hayCoincidenciaNov
      ? resMiDia.datos.novedades.map((n) => ({
          ...n,
          fecha: adaptarFechaEjemploASemana(n.fecha, lunesIso) ?? n.fecha,
        }))
      : resMiDia.datos.novedades;

  const hayCoincidenciaTareas = tareas.some(
    (t) =>
      (t.hecha_en && fechasSemana.has(t.hecha_en.slice(0, 10))) ||
      (t.hasta && fechasSemana.has(t.hasta.slice(0, 10))),
  );
  const tareasAjustadas =
    resTareas.esEjemplo && !hayCoincidenciaTareas
      ? tareas.map((t) => ({
          ...t,
          hasta: adaptarFechaEjemploASemana(t.hasta, lunesIso),
          hecha_en: t.hecha_en ? adaptarFechaEjemploASemana(t.hecha_en, lunesIso) : null,
        }))
      : tareas;

  const dias: DiaSemanaFamilia[] = baseDias.map((dia) => {
    const reg = registrosSemana.find((r) => r.fecha.slice(0, 10) === dia.fechaIso) ?? null;
    const tareasHechas = tareasAjustadas.filter(
      (t) =>
        t.hecha &&
        (t.hecha_en?.slice(0, 10) === dia.fechaIso || (!t.hecha_en && t.hasta?.slice(0, 10) === dia.fechaIso)),
    );
    const tareasPendientes = tareasAjustadas.filter(
      (t) => !t.hecha && t.hasta?.slice(0, 10) === dia.fechaIso,
    );
    const novedades = novedadesSemana.filter((n) => n.fecha.slice(0, 10) === dia.fechaIso);
    return {
      ...dia,
      asistencia: reg,
      tareasHechas,
      tareasPendientes,
      novedades,
    };
  });

  return {
    hoyIso,
    rangoTexto: rangoSemanaTexto(baseDias),
    dias,
    totalAsistidos: dias.filter((d) => d.asistencia?.estado === 'asistio').length,
    totalFaltados: dias.filter((d) => d.asistencia && d.asistencia.estado !== 'asistio').length,
    totalTareasHechas: dias.reduce((acc, d) => acc + d.tareasHechas.length, 0),
    totalNovedades: dias.reduce((acc, d) => acc + d.novedades.length, 0),
    esEjemplo,
  };
}
