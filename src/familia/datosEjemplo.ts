// Datos de ejemplo y contratos TypeScript para el panel del estudiante y la familia.
// Sustituibles por las funciones RPC de la migración 024 cuando esté aplicada en Supabase
// (ver encargos/estudiante-plan.md §3). No depende de Supabase ni guarda datos personales reales.
import type { DatosMiDiaFamilia, MensajeBuzon } from '../horarioEscolar';
import type { Conducta } from '../progreso';

// ---------------------------------------------------------------- Contratos (migración 024)

export interface ContenidoTareaJuego {
  motor: string;
  items: string[];
}

export interface TareaJuego {
  id: string;
  titulo: string;
  materia: 'Matemáticas' | 'Español' | 'Inglés' | 'Artística';
  tema: string;
  cartilla_id: string;
  mision_id: string | null;
  contenido: ContenidoTareaJuego;
  hasta: string | null;
  hecha: boolean;
  hecha_en: string | null;
  /** Explicación breve en lenguaje cercano para decirle al niño en voz alta. */
  descripcionNino: string;
}

export interface RegistroAsistencia {
  fecha: string;
  estado: 'asistio' | 'falto' | 'excusa';
  nota: string | null;
}

export interface ResumenAsistencia {
  periodo: number;
  dias_asistidos: number;
  dias_faltados: number;
  aviso_hoy_enviado: boolean;
  registros: RegistroAsistencia[];
}

export interface NotaPublicada {
  id: string;
  materia: string;
  periodo: number;
  publicada: boolean;
  desempeno: 'Superior' | 'Alto' | 'Básico' | 'Bajo' | null;
  valoracion: number | null;
  comentario: string | null;
  publicada_en: string | null;
}

export interface MensajeChatGrupo {
  id: string;
  rol: 'docente' | 'familia';
  /** Solo nombre o "Familia de [apodo]" (Ley 1581 de 2012, nunca apellidos). */
  autor_visible: string;
  texto: string;
  creado: string;
}

export interface EstadoChatGrupo {
  modo_anuncios: boolean;
  mensajes: MensajeChatGrupo[];
}

export interface TemaAprendo {
  id: string;
  periodo: number;
  materia: string;
  tituloNino: string;
  resumenNino: string;
  practicado: boolean;
  misionId?: string;
}

export interface CapituloVideoEjemplo {
  id: string;
  numero: number;
  titulo: string;
  tema: string;
  materia: string;
  duracion: string;
}

// ---------------------------------------------------------------- Nombres amigables de motores

export const NOMBRE_MOTOR: Record<string, string> = {
  recta: 'Recta numérica',
  bloques: 'Bloques para contar',
  silabas: 'Armar palabras',
  memoria: 'Parejas y memoria',
  escucha: 'Escuchar y elegir',
};

export function etiquetaMotor(motor: string): string {
  return NOMBRE_MOTOR[motor] ?? 'Juego de práctica';
}

// ---------------------------------------------------------------- Datos de ejemplo

export const TAREAS_EJEMPLO: readonly TareaJuego[] = [
  {
    id: 'tarea-demo-1',
    titulo: 'Saltos en la recta numérica',
    materia: 'Matemáticas',
    tema: 'Sumas y restas hasta 10',
    cartilla_id: 'matematicas-1',
    mision_id: null,
    contenido: { motor: 'recta', items: ['3+4', '8-2', '5+3', '9-4'] },
    hasta: '2026-12-11',
    hecha: false,
    hecha_en: null,
    descripcionNino: 'Da saltos con tu pelota para resolver cuatro sumas y restas divertidas.',
  },
  {
    id: 'tarea-demo-2',
    titulo: 'Armamos palabras del salón',
    materia: 'Español',
    tema: 'Sílabas directas',
    cartilla_id: 'espanol-1',
    mision_id: null,
    contenido: { motor: 'silabas', items: ['ma-pa', 'me-sa', 'lu-pa', 'so-pa'] },
    hasta: '2026-12-12',
    hecha: false,
    hecha_en: null,
    descripcionNino: 'Escucha cada dibujo y junta sus sílabas en orden.',
  },
  {
    id: 'tarea-demo-3',
    titulo: 'Saludos y útiles en inglés',
    materia: 'Inglés',
    tema: 'Mi salón de clases',
    cartilla_id: 'ingles-3',
    mision_id: null,
    contenido: { motor: 'memoria', items: ['book', 'pencil', 'ruler', 'desk'] },
    hasta: '2026-12-09',
    hecha: true,
    hecha_en: '2026-12-08T16:15:00-05:00',
    descripcionNino: 'Encuentra las parejas de los útiles del salón y repítelos en voz alta.',
  },
  {
    id: 'tarea-demo-4',
    titulo: 'Contamos decenas con Cuadrito',
    materia: 'Matemáticas',
    tema: 'Conteo y agrupación',
    cartilla_id: 'matematicas-1',
    mision_id: null,
    contenido: { motor: 'bloques', items: ['10+2', '10+5', '10+8'] },
    hasta: '2026-12-06',
    hecha: true,
    hecha_en: '2026-12-05T15:40:00-05:00',
    descripcionNino: 'Forma grupos de diez para descubrir el número escondido.',
  },
];

export const CALCOMANIAS_EJEMPLO: Partial<Record<Exclude<Conducta, 'anterior'>, number>> = {
  participar: 3,
  completar: 4,
  pronunciar: 2,
  colaborar: 2,
  mejorar: 1,
  autoevaluar: 3,
};

export const TEMAS_APRENDO_EJEMPLO: readonly TemaAprendo[] = [
  {
    id: 'p1-contar',
    periodo: 1,
    materia: 'Matemáticas',
    tituloNino: 'Contamos y comparamos cantidades',
    resumenNino: 'Usamos objetos del salón para saber dónde hay más y dónde hay menos.',
    practicado: true,
  },
  {
    id: 'p1-recta',
    periodo: 1,
    materia: 'Matemáticas',
    tituloNino: 'Sumamos y restamos dando saltos',
    resumenNino: 'Avanzamos y retrocedemos paso a paso en la recta numérica.',
    practicado: true,
  },
  {
    id: 'p1-palabras',
    periodo: 1,
    materia: 'Español',
    tituloNino: 'Leemos cuentos cortos y ordenamos qué pasó',
    resumenNino: 'Escuchamos historias con Renglón y contamos el inicio y el final.',
    practicado: true,
  },
  {
    id: 'p1-ingles',
    periodo: 1,
    materia: 'Inglés',
    tituloNino: 'Saludamos y nombramos útiles del salón',
    resumenNino: 'Practicamos con Postal cómo decir saludo, lápiz, cuaderno y regla.',
    practicado: false,
  },
  {
    id: 'p2-decenas',
    periodo: 2,
    materia: 'Matemáticas',
    tituloNino: 'Armamos grupos de diez',
    resumenNino: 'Descubrimos cómo diez unidades juntas forman una decena completa.',
    practicado: false,
  },
  {
    id: 'p2-oraciones',
    periodo: 2,
    materia: 'Español',
    tituloNino: 'Escribimos frases claras sobre nuestro día',
    resumenNino: 'Unimos palabras conocidas para contar qué hicimos en el colegio.',
    practicado: false,
  },
  {
    id: 'p3-figuras',
    periodo: 3,
    materia: 'Matemáticas',
    tituloNino: 'Reconocemos figuras y medidas del entorno',
    resumenNino: 'Medimos con pasos, palmas y reglas los objetos del salón.',
    practicado: false,
  },
  {
    id: 'p4-problemas',
    periodo: 4,
    materia: 'Matemáticas',
    tituloNino: 'Resolvemos retos cotidianos en equipo',
    resumenNino: 'Aplicamos todo lo aprendido en situaciones divertidas de la tienda escolar.',
    practicado: false,
  },
];

export const CAPITULOS_VIDEO_EJEMPLO: readonly CapituloVideoEjemplo[] = [
  {
    id: 'vid-1',
    numero: 1,
    titulo: 'Goma y el secreto de la recta numérica',
    tema: 'Sumas dando saltos',
    materia: 'Matemáticas',
    duracion: '3 min',
  },
  {
    id: 'vid-2',
    numero: 2,
    titulo: 'Renglón busca las sílabas perdidas',
    tema: 'Armar palabras',
    materia: 'Español',
    duracion: '4 min',
  },
  {
    id: 'vid-3',
    numero: 3,
    titulo: 'Postal llega con una carta al salón',
    tema: 'Útiles escolares en inglés',
    materia: 'Inglés',
    duracion: '3 min',
  },
];

export const ASISTENCIA_EJEMPLO: ResumenAsistencia = {
  periodo: 1,
  dias_asistidos: 18,
  dias_faltados: 2,
  aviso_hoy_enviado: false,
  registros: [
    { fecha: '2026-12-09', estado: 'asistio', nota: null },
    { fecha: '2026-12-08', estado: 'asistio', nota: null },
    { fecha: '2026-12-07', estado: 'asistio', nota: null },
    { fecha: '2026-12-04', estado: 'excusa', nota: 'Cita médica reportada por la familia.' },
    { fecha: '2026-12-03', estado: 'asistio', nota: null },
    { fecha: '2026-12-02', estado: 'asistio', nota: null },
    { fecha: '2026-12-01', estado: 'falto', nota: 'Sin reporte previo.' },
  ],
};

export const MOTIVOS_INASISTENCIA: readonly string[] = [
  'Cita médica',
  'Malestar en casa',
  'Calamidad familiar',
  'Otro motivo',
];

export const NOTAS_EJEMPLO: readonly NotaPublicada[] = [
  {
    id: 'nota-mate',
    materia: 'Matemáticas',
    periodo: 1,
    publicada: true,
    desempeno: 'Superior',
    valoracion: 4.7,
    comentario: 'Resuelve sumas y restas apoyándose en la recta numérica y explica cómo llegó al resultado.',
    publicada_en: '2026-12-05T14:30:00-05:00',
  },
  {
    id: 'nota-espa',
    materia: 'Español',
    periodo: 1,
    publicada: true,
    desempeno: 'Alto',
    valoracion: 4.3,
    comentario: 'Escucha con atención los cuentos del grupo y ordena con claridad lo que sucede al inicio y al final.',
    publicada_en: '2026-12-05T14:30:00-05:00',
  },
  {
    id: 'nota-ingl',
    materia: 'Inglés',
    periodo: 1,
    publicada: true,
    desempeno: 'Alto',
    valoracion: 4.4,
    comentario: 'Reconoce y pronuncia con entusiasmo el vocabulario de saludos y útiles del salón.',
    publicada_en: '2026-12-06T10:15:00-05:00',
  },
  {
    id: 'nota-arti',
    materia: 'Artística',
    periodo: 1,
    publicada: false,
    desempeno: null,
    valoracion: null,
    comentario: null,
    publicada_en: null,
  },
];

export const CHAT_GRUPO_EJEMPLO: EstadoChatGrupo = {
  modo_anuncios: false,
  mensajes: [
    {
      id: 'chat-1',
      rol: 'docente',
      autor_visible: 'Profe Camila · Grupo 1.° A',
      texto: 'Buenas tardes, familias. Recuerden que mañana miércoles es día de sudadera de educación física y conviene traer termo con agua.',
      creado: '2026-12-08T13:20:00-05:00',
    },
    {
      id: 'chat-2',
      rol: 'familia',
      autor_visible: 'Familia de Sofía',
      texto: 'Muchas gracias por el recordatorio, profe. ¿También deben llevar la cartilla de matemáticas?',
      creado: '2026-12-08T14:05:00-05:00',
    },
    {
      id: 'chat-3',
      rol: 'docente',
      autor_visible: 'Profe Camila · Grupo 1.° A',
      texto: 'Sí, por favor, porque haremos el taller de saltos en la recta numérica durante la primera hora.',
      creado: '2026-12-08T14:18:00-05:00',
    },
  ],
};

export function crearMiDiaEjemplo(cartillaId: string): DatosMiDiaFamilia {
  const mensajesEjemplo: MensajeBuzon[] = [
    {
      id: 'msg-demo-1',
      mensaje: 'Profe, ayer practicamos la lectura en casa y le encantó el cuento de Renglón.',
      estado: 'respondido',
      fuera_horario: false,
      respuesta_automatica: null,
      respuesta: 'Qué alegría saberlo, porque hoy participó con mucha seguridad cuando recordamos la historia en clase.',
      creado: '2026-12-07T11:15:00-05:00',
      respondido_en: '2026-12-07T12:10:00-05:00',
    },
  ];
  return {
    fecha: '2026-12-09',
    dia_semana: 3,
    grupo: '1.° A',
    cartilla_id: cartillaId,
    calendario: [
      { dia_semana: 1, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
      { dia_semana: 2, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
      { dia_semana: 3, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'educacion-fisica' },
      { dia_semana: 4, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
      { dia_semana: 5, hora_entrada: '07:00', hora_salida: '11:30', uniforme: 'gala' },
    ],
    hoy: { dia_semana: 3, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'educacion-fisica' },
    temas: [
      {
        cartilla_id: cartillaId,
        tema_id: 'sumas-y-restas-en-la-recta',
        clase1: '2026-12-09',
        clase2: null,
        estado: 'en-curso',
      },
      {
        cartilla_id: cartillaId,
        tema_id: 'silabas-y-palabras-del-salon',
        clase1: null,
        clase2: '2026-12-09',
        estado: 'en-curso',
      },
    ],
    novedades: [
      {
        id: 'nov-demo-1',
        texto: 'El viernes la salida será a las 11:30 a. m. porque tendremos la muestra de cuadernos en el patio.',
        es_cambio: true,
        fecha: '2026-12-09',
        creada: '2026-12-09T07:30:00-05:00',
        leida: false,
        leida_en: null,
      },
      {
        id: 'nov-demo-2',
        texto: 'Durante esta semana reforzaremos sumas cortas con juegos de la cartilla y material concreto.',
        es_cambio: false,
        fecha: '2026-12-08',
        creada: '2026-12-08T08:00:00-05:00',
        leida: true,
        leida_en: '2026-12-08T10:15:00-05:00',
      },
    ],
    mensajes: mensajesEjemplo,
  };
}

// ---------------------------------------------------------------- Estado local de ejemplo

const CLAVE_DEMO = 'pc_familia_demo_v1';

interface EstadoDemoGuardado {
  asistenciaAvisoHoy?: { fecha: string; motivo: string; nota: string };
  mensajesChatExtra?: MensajeChatGrupo[];
  tareasHechasDemo?: string[];
}

function leerDemo(): EstadoDemoGuardado {
  try {
    const crudo = localStorage.getItem(CLAVE_DEMO);
    return crudo ? (JSON.parse(crudo) as EstadoDemoGuardado) : {};
  } catch {
    return {};
  }
}

function guardarDemo(datos: EstadoDemoGuardado) {
  try {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify(datos));
  } catch {
    // Sin almacenamiento: los cambios duran mientras siga abierta la pestaña.
  }
}

export function obtenerTareasEjemplo(): TareaJuego[] {
  const hechas = new Set(leerDemo().tareasHechasDemo ?? []);
  return TAREAS_EJEMPLO.map((t) =>
    hechas.has(t.id) ? { ...t, hecha: true, hecha_en: t.hecha_en ?? new Date().toISOString() } : t,
  );
}

export function obtenerAsistenciaEjemplo(fechaHoyIso: string): ResumenAsistencia {
  const demo = leerDemo();
  const aviso = demo.asistenciaAvisoHoy?.fecha === fechaHoyIso ? demo.asistenciaAvisoHoy : null;
  if (!aviso) return ASISTENCIA_EJEMPLO;
  const sinHoy = ASISTENCIA_EJEMPLO.registros.filter((r) => r.fecha !== fechaHoyIso);
  return {
    ...ASISTENCIA_EJEMPLO,
    dias_faltados: ASISTENCIA_EJEMPLO.dias_faltados + 1,
    aviso_hoy_enviado: true,
    registros: [
      {
        fecha: fechaHoyIso,
        estado: 'excusa',
        nota: aviso.nota ? `${aviso.motivo}: ${aviso.nota}` : aviso.motivo,
      },
      ...sinHoy,
    ],
  };
}

export function registrarAvisoInasistenciaEjemplo(fechaHoyIso: string, motivo: string, nota: string): ResumenAsistencia {
  const demo = leerDemo();
  guardarDemo({ ...demo, asistenciaAvisoHoy: { fecha: fechaHoyIso, motivo, nota } });
  return obtenerAsistenciaEjemplo(fechaHoyIso);
}

export function obtenerChatGrupoEjemplo(): EstadoChatGrupo {
  const extra = leerDemo().mensajesChatExtra ?? [];
  return {
    ...CHAT_GRUPO_EJEMPLO,
    mensajes: [...CHAT_GRUPO_EJEMPLO.mensajes, ...extra],
  };
}

export function agregarMensajeChatEjemplo(apodo: string, texto: string): EstadoChatGrupo {
  const demo = leerDemo();
  const nuevo: MensajeChatGrupo = {
    id: `chat-local-${Date.now()}`,
    rol: 'familia',
    autor_visible: apodo && apodo !== 'Sin tarjeta' ? `Familia de ${apodo}` : 'Familia invitada',
    texto,
    creado: new Date().toISOString(),
  };
  guardarDemo({ ...demo, mensajesChatExtra: [...(demo.mensajesChatExtra ?? []), nuevo] });
  return obtenerChatGrupoEjemplo();
}
