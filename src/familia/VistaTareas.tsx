// Subvista infantil "Tareas": muestra las tareas juego que dejó la docente con su fecha,
// sello visual de "Hecha" y botón grande que usa el puente único de juegos (puenteJuegos.ts).
// Si el juego 3D todavía no está disponible, abre la vista amable "Muy pronto" con voz de Goma.
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarBlank,
  ChatCircleText,
  MathOperations,
  Play,
  SealCheck,
  SpeakerHigh,
  X,
} from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { fechaLargaCo } from '../horarioEscolar';
import { dibujo } from '../marca';
import type { TareaNino } from '../perfiles';
import { etiquetaMotor, tareasJuego, type TareaJuego } from './datosFamilia';
import { abrirTareaJuego, TEXTO_JUEGOS_CERRADOS, TITULO_JUEGOS_CERRADOS } from './puenteJuegos';

interface Props {
  estudianteId: string;
  cartillaId: string;
  grado: number | null;
  /** Tareas reales que ya existen en el perfil local (si el niño entró con tarjeta). */
  tareasReales: TareaNino[];
  idiomaVoz: string;
  onAbrirMision: (misionId: string, tareaId: string) => void;
}

function IconoMateria({ materia }: { materia: TareaJuego['materia'] }) {
  if (materia === 'Matemáticas') return <MathOperations size={26} weight="duotone" aria-hidden="true" />;
  if (materia === 'Inglés') return <ChatCircleText size={26} weight="duotone" aria-hidden="true" />;
  return <BookOpen size={26} weight="duotone" aria-hidden="true" />;
}

export function VistaTareas({ estudianteId, cartillaId, grado, tareasReales, idiomaVoz, onAbrirMision }: Props) {
  const [tareasAdaptador, setTareasAdaptador] = useState<TareaJuego[]>([]);
  const [tareaMuyPronto, setTareaMuyPronto] = useState<TareaJuego | null>(null);
  const [avisoCerrado, setAvisoCerrado] = useState(false);

  const idioma = idiomaVoz || 'es-CO';

  useEffect(() => {
    let vivo = true;
    void tareasJuego(estudianteId).then((res) => {
      if (vivo) setTareasAdaptador(res.tareas);
    });
    return () => {
      vivo = false;
    };
  }, [estudianteId]);

  const tareas = useMemo<TareaJuego[]>(() => {
    if (!tareasReales.length) return tareasAdaptador;
    const idsReales = new Set(tareasReales.map((t) => t.id));
    const convertidas: TareaJuego[] = tareasReales.map((t, idx) => ({
      id: t.id,
      titulo: `Tarea de tu profe ${idx + 1}`,
      materia: t.cartilla.startsWith('matematicas')
        ? 'Matemáticas'
        : t.cartilla.startsWith('espanol')
          ? 'Español'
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
  }, [tareasReales, tareasAdaptador]);

  const pendientes = tareas.filter((t) => !t.hecha).length;
  const hechas = tareas.length - pendientes;

  const leerResumen = () => {
    activarAudio();
    sonar('toque');
    const frase =
      pendientes > 0
        ? `Tienes ${pendientes === 1 ? 'una tarea' : `${pendientes} tareas`} por jugar y ${hechas === 1 ? 'una ya hecha' : `${hechas} ya hechas`}. Toca cualquiera para escucharla.`
        : `¡Qué alegría! Ya completaste todas tus tareas de hoy, pero puedes volver a jugar la que quieras.`;
    decir(frase, idioma);
  };

  const leerTarea = (t: TareaJuego) => {
    activarAudio();
    sonar('toque');
    const estado = t.hecha ? 'Esta tarea ya tiene sello de hecha.' : 'Esta tarea te está esperando para jugar.';
    const fecha = t.hasta ? `Es para el ${fechaLargaCo(t.hasta)}.` : '';
    decir(`${t.titulo}, de ${t.materia}. ${t.descripcionNino} ${fecha} ${estado}`, idioma);
  };

  const ejecutarTarea = (t: TareaJuego, esRepeticion: boolean) => {
    activarAudio();
    setAvisoCerrado(false);
    abrirTareaJuego(
      {
        id: t.id,
        titulo: t.titulo,
        materia: t.materia,
        cartillaId: t.cartilla_id || cartillaId,
        misionId: t.mision_id,
        motor: t.contenido.motor,
        items: t.contenido.items,
      },
      { id: estudianteId, cartillaId, grado },
      {
        onMisionLocal: (misionId, tareaId) => {
          sonar(esRepeticion ? 'toque' : 'fiesta');
          decir(esRepeticion ? `Vamos a volver a jugar ${t.titulo}.` : `¡A jugar ${t.titulo}!`, idioma);
          onAbrirMision(misionId, tareaId);
        },
        onMuyPronto: () => {
          sonar('toque');
          setTareaMuyPronto(t);
          decir(
            `Muy pronto podrás jugar ${t.titulo}, de ${t.materia}. Goma y sus amigos están preparando este juego en 3D para que practiques con tu pelota.`,
            idioma,
          );
        },
        onCerrado: () => {
          sonar('toque');
          setAvisoCerrado(true);
          decir(`${TITULO_JUEGOS_CERRADOS}. ${TEXTO_JUEGOS_CERRADOS}`, idioma);
        },
      },
    );
  };

  // Vista amable "Muy pronto" con voz de Goma cuando el juego 3D aún no está publicado
  if (tareaMuyPronto) {
    const mensajeGoma = `Muy pronto podrás jugar «${tareaMuyPronto.titulo}» (${etiquetaMotor(tareaMuyPronto.contenido.motor)}). Goma y sus amigos están terminando este minijuego para que lo juegues con tu pelota.`;
    return (
      <section aria-label="Tarea muy pronto" className="tarea-pronto">
        <div className="casa__aviso-goma">
          <img
            className="casa__aviso-goma-img"
            src={dibujo('goma-saludar')}
            alt=""
            width="72"
            height="92"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="casa__aviso-goma-txt">
            <span className="tarea-card__motor" style={{ alignSelf: 'flex-start' }}>
              {tareaMuyPronto.materia} · {etiquetaMotor(tareaMuyPronto.contenido.motor)} · Muy pronto
            </span>
            <h2 className="subvista__titulo">{tareaMuyPronto.titulo}</h2>
            <p>{mensajeGoma}</p>
            <div className="casa__aviso-acciones">
              <button
                type="button"
                className="btn-nino-principal"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  decir(mensajeGoma, idioma);
                }}
              >
                <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
                <span>Escuchar a Goma</span>
              </button>
              <button
                type="button"
                className="btn-nino-suave"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  setTareaMuyPronto(null);
                  decir('Volver a mis tareas', idioma);
                }}
              >
                <ArrowLeft size={20} weight="duotone" aria-hidden="true" />
                <span>Volver a mis tareas</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Mis tareas">
      <div className="subvista__encabezado">
        <div>
          <h2 className="subvista__titulo">Tareas</h2>
          <p className="subvista__intro">
            {pendientes > 0
              ? `Tienes ${pendientes === 1 ? '1 tarea' : `${pendientes} tareas`} por jugar y ${hechas} con sello de hecha.`
              : 'Todas las tareas tienen sello de hecha, aunque puedes repetir la que más te guste.'}
          </p>
        </div>
        <button
          type="button"
          className="casa__btn-icono casa__btn-icono--voz"
          aria-label="Escuchar resumen de tus tareas"
          onClick={leerResumen}
        >
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      {avisoCerrado && (
        <div className="casa__aviso-goma" role="status" style={{ marginTop: 14 }}>
          <img
            className="casa__aviso-goma-img"
            src={dibujo('goma-saludar')}
            alt=""
            width="60"
            height="76"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="casa__aviso-goma-txt">
            <strong>{TITULO_JUEGOS_CERRADOS}</strong>
            <p>{TEXTO_JUEGOS_CERRADOS}</p>
            <div className="casa__aviso-acciones">
              <button
                type="button"
                className="casa__btn-icono"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  setAvisoCerrado(false);
                }}
              >
                <X size={20} weight="bold" aria-hidden="true" />
                <span>Entendido</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="subvista__lista" style={{ marginTop: 14 }}>
        {tareas.map((t) => (
          <article key={t.id} className={`tarea-card${t.hecha ? ' tarea-card--hecha' : ''}`}>
            <div className="tarea-card__top">
              <div className="tarea-card__meta">
                <span className="tarea-card__materia">
                  <IconoMateria materia={t.materia} /> {t.materia}
                </span>
                <span className="tarea-card__motor">
                  {etiquetaMotor(t.contenido.motor)} · {t.contenido.items.length}{' '}
                  {t.contenido.items.length === 1 ? 'reto' : 'retos'}
                </span>
              </div>
              <button
                type="button"
                className="casa__btn-icono casa__btn-icono--voz"
                aria-label={`Escuchar la tarea ${t.titulo}`}
                onClick={() => leerTarea(t)}
              >
                <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
              </button>
            </div>

            <h3 className="tarea-card__titulo">{t.titulo}</h3>
            <p className="tarea-card__desc">{t.descripcionNino}</p>

            {t.hasta && (
              <span className="tarea-card__fecha">
                <CalendarBlank size={20} weight="duotone" aria-hidden="true" />
                <span>Para el {fechaLargaCo(t.hasta)}</span>
              </span>
            )}

            <div className="tarea-card__pie">
              {t.hecha ? (
                <>
                  <button
                    type="button"
                    className="sello-hecha"
                    onClick={() => {
                      activarAudio();
                      sonar('acierto');
                      decir(`¡Muy bien! La tarea ${t.titulo} ya está hecha.`, idioma);
                    }}
                  >
                    <SealCheck size={24} weight="duotone" aria-hidden="true" />
                    <span>Hecha</span>
                  </button>
                  <button
                    type="button"
                    className="btn-nino-suave"
                    onClick={() => ejecutarTarea(t, true)}
                  >
                    <Play size={20} weight="duotone" aria-hidden="true" />
                    <span>Volver a jugar</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn-nino-principal"
                  onClick={() => ejecutarTarea(t, false)}
                >
                  <Play size={22} weight="duotone" aria-hidden="true" />
                  <span>Jugar tarea</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
