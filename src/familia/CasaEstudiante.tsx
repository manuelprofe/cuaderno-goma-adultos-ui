// Entrada unificada del estudiante y la familia: la casa del niño.
// Aspecto infantil (Andika en títulos y textos, colores alegres sobre crema, tarjetas grandes
// tipo miniatura de video que dicen su nombre en voz alta al tocarlas y pelota rebotando sin
// accesorios). Abajo vive la puerta sostenida "Para la familia" hacia la zona sobria de adultos.
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Basketball,
  BookOpen,
  CalendarDots,
  ClipboardText,
  FilmStrip,
  GameController,
  LockSimple,
  Medal,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react';
import { activarAudio, callar, decir, fijarSilencio, sonar, sonarBum, useSilencio } from '../audio';
import { BotonSostenido } from '../BotonSostenido';
import { olvidarMundo } from '../estadoMundo';
import { Pelota } from '../Pelota';
import { infoPelota, pelotaDe } from '../pelotas';
import { invitadoUsado, tareasDe, usePerfiles } from '../perfiles';
import { hayRespaldoInvitado, INVITADO, perfilActivo, useActivo, useProgreso, usarPerfil } from '../progreso';
import type { Cartilla, Territorio } from '../tipos';
import {
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  crearMiDiaEjemplo,
  obtenerTareasEjemplo,
  type TareaJuego,
} from './datosEjemplo';

const VistaTareas = lazy(() => import('./VistaTareas').then((m) => ({ default: m.VistaTareas })));
const VistaLogros = lazy(() => import('./VistaLogros').then((m) => ({ default: m.VistaLogros })));
const VistaLoQueAprendo = lazy(() =>
  import('./VistaLoQueAprendo').then((m) => ({ default: m.VistaLoQueAprendo })),
);
const VistaMiDiaBuzon = lazy(() =>
  import('./VistaMiDiaBuzon').then((m) => ({ default: m.VistaMiDiaBuzon })),
);

type SeccionNino = 'inicio' | 'tareas' | 'logros' | 'mi-dia' | 'aprendo' | 'videos';

const MS_PUERTA_FAMILIA = 2200;

export interface PropsCasaEstudiante {
  cartilla: Cartilla;
  territorio: Territorio;
  onVolver: () => void;
  onJugar: () => void;
  onAbrirTarea: (tarea: { id: string; motor: string; items: string[]; misionId?: string }) => void;
  onAbrirFamilia: () => void;
}

export function CasaEstudiante({
  cartilla,
  territorio,
  onVolver,
  onJugar,
  onAbrirTarea,
  onAbrirFamilia,
}: PropsCasaEstudiante) {
  const progreso = useProgreso();
  const activo = useActivo();
  const perfiles = usePerfiles();
  const silenciado = useSilencio();
  const [seccion, setSeccion] = useState<SeccionNino>('inicio');
  const [pistaFamilia, setPistaFamilia] = useState(false);
  const [rebote, setRebote] = useState(0);

  const idioma = cartilla.idiomaHistoria || 'es-CO';
  useEffect(() => callar, [seccion]);

  const ninos = useMemo(
    () => [
      ...perfiles.map((p) => ({ id: p.id, apodo: p.apodo })),
      ...(invitadoUsado() || !perfiles.length || hayRespaldoInvitado()
        ? [{ id: INVITADO, apodo: 'Sin tarjeta' }]
        : []),
    ],
    [perfiles],
  );

  const ninoActual = ninos.find((n) => n.id === activo) ?? ninos[0];
  const apodo = ninoActual && ninoActual.id !== INVITADO ? ninoActual.apodo : '';
  const disenoPelota = pelotaDe(progreso.pelota);

  const tareasReales = activo === INVITADO ? [] : tareasDe(activo);
  const pendientesCount = useMemo(() => {
    const demoPendientes = obtenerTareasEjemplo().filter((t) => !t.hecha).length;
    return tareasReales.length ? tareasReales.length + demoPendientes : demoPendientes;
  }, [tareasReales]);

  const totalCalcomanias = useMemo(() => {
    if (progreso.registro.length > 0) return progreso.estrellas;
    return Object.values(CALCOMANIAS_EJEMPLO).reduce((acc, n) => acc + (n ?? 0), 0);
  }, [progreso.estrellas, progreso.registro.length]);

  const datosMiDiaEjemplo = useMemo(() => crearMiDiaEjemplo(cartilla.id), [cartilla.id]);

  const cambiarNino = (id: string) => {
    activarAudio();
    sonar('toque');
    if (id === perfilActivo()) return;
    usarPerfil(id);
    olvidarMundo();
    const nombre = ninos.find((n) => n.id === id)?.apodo ?? '';
    decir(nombre && id !== INVITADO ? `Hola, ${nombre}.` : 'Modo sin tarjeta.', idioma);
  };

  const abrirSeccion = (destino: SeccionNino, nombreVoz: string, efecto: 'toque' | 'estrella' = 'toque') => {
    activarAudio();
    sonar(efecto);
    decir(nombreVoz, idioma);
    setSeccion(destino);
  };

  const volverInicio = () => {
    activarAudio();
    callar();
    sonar('toque');
    if (seccion !== 'inicio') {
      setSeccion('inicio');
      decir('Mi casa', idioma);
    } else {
      onVolver();
    }
  };

  const alternarSonido = () => {
    const nuevo = !silenciado;
    fijarSilencio(nuevo);
    if (!nuevo) {
      activarAudio();
      sonar('acierto');
      decir('Sonido encendido.', idioma);
    }
  };

  const saludarConPelota = () => {
    activarAudio();
    sonarBum();
    setRebote((n) => n + 1);
    const saludo = apodo
      ? `¡Hola, ${apodo}! Soy tu pelota de ${infoPelota(disenoPelota).nombre}. Toca una tarjeta para empezar.`
      : `¡Hola! Soy tu pelota de ${infoPelota(disenoPelota).nombre}. Toca una tarjeta para empezar.`;
    decir(saludo, idioma);
  };

  const lanzarTarea = (tarea: TareaJuego) => {
    onAbrirTarea({
      id: tarea.id,
      motor: tarea.contenido.motor,
      items: tarea.contenido.items,
      misionId: tarea.mision_id ?? undefined,
    });
  };

  const tituloBarra =
    seccion === 'inicio'
      ? apodo
        ? `Casa de ${apodo}`
        : 'Mi casa'
      : seccion === 'tareas'
        ? 'Tareas'
        : seccion === 'logros'
          ? 'Mis logros'
          : seccion === 'mi-dia'
            ? 'Mi día'
            : seccion === 'aprendo'
              ? 'Lo que aprendo'
              : 'Videos';

  return (
    <div className="casa">
      <header className="casa__barra">
        <div className="casa__barra-int">
          <button
            type="button"
            className="casa__btn-icono"
            onClick={volverInicio}
            aria-label={seccion === 'inicio' ? 'Volver al inicio' : 'Volver a mi casa'}
          >
            <ArrowLeft size={24} weight="duotone" aria-hidden="true" />
            <span>{seccion === 'inicio' ? 'Inicio' : 'Casa'}</span>
          </button>

          <h1 className="casa__quien-titulo">{tituloBarra}</h1>

          <div className="casa__acciones-barra">
            <button
              type="button"
              className={`casa__btn-icono${silenciado ? ' casa__btn-icono--silencio' : ' casa__btn-icono--voz'}`}
              aria-pressed={silenciado}
              aria-label={silenciado ? 'Activar sonido' : 'Silenciar sonido'}
              onClick={alternarSonido}
            >
              {silenciado ? (
                <SpeakerSlash size={24} weight="duotone" aria-hidden="true" />
              ) : (
                <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="casa__cuerpo">
        {seccion === 'inicio' && (
          <>
            {/* Saludo con la pelota del niño (sin accesorios) rebotando arriba */}
            <section className="casa__saludo" aria-label="Saludo de bienvenida">
              <button
                type="button"
                className="casa__pelota-btn"
                aria-label="Toca tu pelota para escuchar su saludo"
                onClick={saludarConPelota}
              >
                <span className="casa__pelota-respaldo" aria-hidden="true">
                  <Basketball size={52} weight="duotone" />
                </span>
                <Pelota
                  key={`${disenoPelota}-${rebote}`}
                  diseno={disenoPelota}
                  tam={74}
                  rebotando
                  sonido={false}
                  mostrarEstela={false}
                />
              </button>
              <div className="casa__saludo-txt">
                <h2 className="casa__saludo-titulo">{apodo ? `¡Hola, ${apodo}!` : '¡Hola!'}</h2>
                <p className="casa__saludo-sub">Toca tu pelota o elige una tarjeta para escucharla.</p>
                {ninos.length > 1 && (
                  <div className="casa__perfiles" role="group" aria-label="Cambiar de niño">
                    {ninos.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        className="casa__perfil-chip"
                        aria-pressed={n.id === activo}
                        onClick={() => cambiarNino(n.id)}
                      >
                        {n.apodo}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Cuadrícula de 6 tarjetas del niño */}
            <section className="casa__rejilla" aria-label="Tarjetas del estudiante">
              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--jugar"
                onClick={() => {
                  activarAudio();
                  sonar('fiesta');
                  decir('Jugar', idioma);
                  onJugar();
                }}
              >
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <GameController size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Jugar</span>
              </button>

              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--tareas"
                onClick={() => abrirSeccion('tareas', 'Tareas')}
              >
                {pendientesCount > 0 && (
                  <span className="casa__tarjeta-sello" aria-label={`${pendientesCount} pendientes`}>
                    {pendientesCount}
                  </span>
                )}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <ClipboardText size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Tareas</span>
              </button>

              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--logros"
                onClick={() => abrirSeccion('logros', 'Mis logros', 'estrella')}
              >
                <span className="casa__tarjeta-sello" aria-label={`${totalCalcomanias} calcomanías`}>
                  {totalCalcomanias}
                </span>
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <Medal size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Mis logros</span>
              </button>

              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--midia"
                onClick={() => abrirSeccion('mi-dia', 'Mi día')}
              >
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <CalendarDots size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Mi día</span>
              </button>

              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--aprendo"
                onClick={() => abrirSeccion('aprendo', 'Lo que aprendo')}
              >
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <BookOpen size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Lo que aprendo</span>
              </button>

              <button
                type="button"
                className="casa__tarjeta casa__tarjeta--videos"
                onClick={() =>
                  abrirSeccion(
                    'videos',
                    'Videos. Muy pronto podrás ver aquí los capítulos de Goma y sus amigos.',
                  )
                }
              >
                <span className="casa__tarjeta-sello">Muy pronto</span>
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <FilmStrip size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Videos</span>
              </button>
            </section>

            {/* Tarjeta sostenida "Para la familia" (zona de adultos) */}
            <section className="casa__familia-caja" aria-label="Acceso para adultos">
              <BotonSostenido
                ms={MS_PUERTA_FAMILIA}
                className="casa__puerta-familia"
                onListo={() => {
                  activarAudio();
                  sonar('acierto');
                  setPistaFamilia(false);
                  onAbrirFamilia();
                }}
                onCorto={() => {
                  activarAudio();
                  sonar('toque');
                  setPistaFamilia(true);
                }}
              >
                <span className="casa__puerta-familia-izq">
                  <span className="casa__puerta-familia-ico" aria-hidden="true">
                    <LockSimple size={24} weight="duotone" />
                  </span>
                  <span>
                    <span className="casa__puerta-familia-titulo">Para la familia</span>
                    <span className="casa__puerta-familia-sub">
                      Progreso, asistencia, notas y buzón · Mantenga presionado
                    </span>
                  </span>
                </span>
              </BotonSostenido>
              <p className="casa__pista-familia" role="status">
                {pistaFamilia ? 'Mantenga presionado 2 segundos para abrir la zona de adultos.' : ''}
              </p>
            </section>
          </>
        )}

        {seccion === 'tareas' && (
          <Suspense fallback={<p>Cargando tareas…</p>}>
            <VistaTareas tareasReales={tareasReales} idiomaVoz={idioma} onJugarTarea={lanzarTarea} />
          </Suspense>
        )}

        {seccion === 'logros' && (
          <Suspense fallback={<p>Cargando tus logros…</p>}>
            <VistaLogros idiomaVoz={idioma} />
          </Suspense>
        )}

        {seccion === 'mi-dia' && (
          <Suspense fallback={<p>Cargando tu día…</p>}>
            <VistaMiDiaBuzon
              vista="mi-dia"
              estudianteId={activo}
              apodo={ninoActual?.apodo ?? 'Sin tarjeta'}
              cartillaId={cartilla.id}
              idiomaVoz={idioma}
              datosEjemplo={datosMiDiaEjemplo}
            />
          </Suspense>
        )}

        {seccion === 'aprendo' && (
          <Suspense fallback={<p>Cargando temas…</p>}>
            <VistaLoQueAprendo cartilla={cartilla} territorio={territorio} idiomaVoz={idioma} />
          </Suspense>
        )}

        {seccion === 'videos' && (
          <section aria-label="Videos muy pronto" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="subvista__encabezado">
              <div>
                <h2 className="subvista__titulo">Videos · Muy pronto</h2>
                <p className="subvista__intro">
                  Goma, Cuadrito, Renglón y Postal están grabando sus capítulos cortos para cada tema, así que muy pronto podrás verlos aquí.
                </p>
              </div>
              <button
                type="button"
                className="casa__btn-icono casa__btn-icono--voz"
                aria-label="Escuchar aviso de videos"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  decir(
                    'Muy pronto llegarán los capítulos de Goma, Cuadrito, Renglón y Postal para acompañarte en cada tema.',
                    idioma,
                  );
                }}
              >
                <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
              </button>
            </div>

            <div className="subvista__lista">
              {CAPITULOS_VIDEO_EJEMPLO.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className="videos__tarjeta"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    decir(`Capítulo ${v.numero}: ${v.titulo}, de ${v.materia}. Muy pronto disponible.`, idioma);
                  }}
                >
                  <span className="videos__num" aria-hidden="true">
                    {v.numero}
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                    <span className="tarea-card__motor" style={{ alignSelf: 'flex-start' }}>
                      {v.materia} · {v.duracion} · Muy pronto
                    </span>
                    <strong style={{ fontSize: 18 }}>{v.titulo}</strong>
                    <span style={{ fontSize: 15, color: 'var(--texto-2)' }}>{v.tema}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
