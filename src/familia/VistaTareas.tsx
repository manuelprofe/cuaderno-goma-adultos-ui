// Subvista infantil "Tareas": muestra las tareas juego que dejó la docente con su fecha,
// sello visual de "Hecha" y botón grande para abrir el juego, todo con apoyo de voz.
import { useMemo } from 'react';
import {
  BookOpen,
  CalendarBlank,
  ChatCircleText,
  MathOperations,
  Play,
  SealCheck,
  SpeakerHigh,
} from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { fechaLargaCo } from '../horarioEscolar';
import type { TareaNino } from '../perfiles';
import { etiquetaMotor, obtenerTareasEjemplo, type TareaJuego } from './datosEjemplo';

interface Props {
  /** Tareas reales que ya existen en el perfil local (si el niño entró con tarjeta). */
  tareasReales: TareaNino[];
  idiomaVoz: string;
  onJugarTarea: (tarea: TareaJuego) => void;
}

function IconoMateria({ materia }: { materia: TareaJuego['materia'] }) {
  if (materia === 'Matemáticas') return <MathOperations size={26} weight="duotone" aria-hidden="true" />;
  if (materia === 'Inglés') return <ChatCircleText size={26} weight="duotone" aria-hidden="true" />;
  return <BookOpen size={26} weight="duotone" aria-hidden="true" />;
}

export function VistaTareas({ tareasReales, idiomaVoz, onJugarTarea }: Props) {
  const tareas = useMemo<TareaJuego[]>(() => {
    const ejemplo = obtenerTareasEjemplo();
    if (!tareasReales.length) return ejemplo;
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
    return [...convertidas, ...ejemplo];
  }, [tareasReales]);

  const pendientes = tareas.filter((t) => !t.hecha).length;
  const hechas = tareas.length - pendientes;

  const leerResumen = () => {
    activarAudio();
    sonar('toque');
    const frase =
      pendientes > 0
        ? `Tienes ${pendientes === 1 ? 'una tarea' : `${pendientes} tareas`} por jugar y ${hechas === 1 ? 'una ya hecha' : `${hechas} ya hechas`}. Toca cualquiera para escucharla.`
        : `¡Qué alegría! Ya completaste todas tus tareas de hoy, pero puedes volver a jugar la que quieras.`;
    decir(frase, idiomaVoz || 'es-CO');
  };

  const leerTarea = (t: TareaJuego) => {
    activarAudio();
    sonar('toque');
    const estado = t.hecha ? 'Esta tarea ya tiene sello de hecha.' : 'Esta tarea te está esperando para jugar.';
    const fecha = t.hasta ? `Es para el ${fechaLargaCo(t.hasta)}.` : '';
    decir(`${t.titulo}, de ${t.materia}. ${t.descripcionNino} ${fecha} ${estado}`, idiomaVoz || 'es-CO');
  };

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
                      decir(`¡Muy bien! La tarea ${t.titulo} ya está hecha.`, idiomaVoz || 'es-CO');
                    }}
                  >
                    <SealCheck size={24} weight="duotone" aria-hidden="true" />
                    <span>Hecha</span>
                  </button>
                  <button
                    type="button"
                    className="btn-nino-suave"
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      decir(`Vamos a volver a jugar ${t.titulo}.`, idiomaVoz || 'es-CO');
                      onJugarTarea(t);
                    }}
                  >
                    <Play size={20} weight="duotone" aria-hidden="true" />
                    <span>Volver a jugar</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn-nino-principal"
                  onClick={() => {
                    activarAudio();
                    sonar('fiesta');
                    decir(`¡A jugar ${t.titulo}!`, idiomaVoz || 'es-CO');
                    onJugarTarea(t);
                  }}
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
