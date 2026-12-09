// Zona sobria de adultos ("Para la familia"): tipografía Outfit, paleta Zona Familia y verde del colegio.
// Contiene 4 pestañas: Progreso (resumen conservado), Asistencia (con aviso "hoy no va"),
// Notas (por materia, solo cuando la docente las publica) y Buzón (canal privado + chat del grupo).
import { lazy, Suspense, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  ChartBar,
  ChatsCircle,
  CheckCircle,
  EnvelopeSimple,
  GraduationCap,
  Megaphone,
  PaperPlaneTilt,
  Printer,
  SpeakerHigh,
  Users,
} from '@phosphor-icons/react';
import { activarAudio, callar, decir, sonar } from '../audio';
import { ahoraColombia, fechaHoraCo, fechaLargaCo } from '../horarioEscolar';
import {
  agregarMensajeChatEjemplo,
  crearMiDiaEjemplo,
  MOTIVOS_INASISTENCIA,
  NOTAS_EJEMPLO,
  obtenerAsistenciaEjemplo,
  obtenerChatGrupoEjemplo,
  registrarAvisoInasistenciaEjemplo,
} from './datosEjemplo';

const VistaMiDiaBuzon = lazy(() =>
  import('./VistaMiDiaBuzon').then((m) => ({ default: m.VistaMiDiaBuzon })),
);

export type PestanaAdulto = 'progreso' | 'asistencia' | 'notas' | 'buzon';

interface Props {
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idiomaVoz: string;
  ninos: { id: string; apodo: string }[];
  onCambiarNino: (id: string) => void;
  onVolverACasa: () => void;
  /** Renderiza el resumen de progreso conservado de src/Familia.tsx. */
  renderProgreso: () => ReactNode;
}

export function ZonaFamilia({
  estudianteId,
  apodo,
  cartillaId,
  idiomaVoz,
  ninos,
  onCambiarNino,
  onVolverACasa,
  renderProgreso,
}: Props) {
  const [pestana, setPestana] = useState<PestanaAdulto>('progreso');
  const idioma = idiomaVoz || 'es-CO';

  useEffect(() => callar, [pestana]);

  const seleccionarPestana = (nueva: PestanaAdulto) => {
    activarAudio();
    callar();
    sonar('toque');
    setPestana(nueva);
  };

  return (
    <div className="zfamilia">
      <header className="zfamilia__barra">
        <div className="zfamilia__barra-int">
          <button
            type="button"
            className="zfamilia__volver"
            onClick={() => {
              activarAudio();
              callar();
              sonar('toque');
              onVolverACasa();
            }}
          >
            <ArrowLeft size={20} weight="duotone" aria-hidden="true" />
            <span>Volver a la casa</span>
          </button>

          <div style={{ textAlign: 'right', minWidth: 0 }}>
            <h1 className="zfamilia__titulo-barra">Para la familia</h1>
            <p className="zfamilia__sub-barra">{apodo}</p>
          </div>
        </div>
      </header>

      <main className="zfamilia__cuerpo">
        {ninos.length > 1 && (
          <div className="casa__perfiles" role="group" aria-label="Elegir estudiante">
            {ninos.map((n) => (
              <button
                key={n.id}
                type="button"
                className="casa__perfil-chip"
                style={{ fontFamily: 'var(--f-ui)' }}
                aria-pressed={n.id === estudianteId}
                onClick={() => {
                  activarAudio();
                  callar();
                  sonar('toque');
                  onCambiarNino(n.id);
                }}
              >
                {n.apodo}
              </button>
            ))}
          </div>
        )}

        <div className="zfamilia__pestanas" role="tablist" aria-label="Secciones para la familia">
          <button
            type="button"
            role="tab"
            className="zfamilia__pestana"
            aria-selected={pestana === 'progreso'}
            onClick={() => seleccionarPestana('progreso')}
          >
            <ChartBar size={22} weight="duotone" aria-hidden="true" />
            <span>Progreso</span>
          </button>
          <button
            type="button"
            role="tab"
            className="zfamilia__pestana"
            aria-selected={pestana === 'asistencia'}
            onClick={() => seleccionarPestana('asistencia')}
          >
            <CalendarCheck size={22} weight="duotone" aria-hidden="true" />
            <span>Asistencia</span>
          </button>
          <button
            type="button"
            role="tab"
            className="zfamilia__pestana"
            aria-selected={pestana === 'notas'}
            onClick={() => seleccionarPestana('notas')}
          >
            <GraduationCap size={22} weight="duotone" aria-hidden="true" />
            <span>Notas</span>
          </button>
          <button
            type="button"
            role="tab"
            className="zfamilia__pestana"
            aria-selected={pestana === 'buzon'}
            onClick={() => seleccionarPestana('buzon')}
          >
            <ChatsCircle size={22} weight="duotone" aria-hidden="true" />
            <span>Buzón</span>
          </button>
        </div>

        {pestana === 'progreso' && <div className="zfamilia__resumen-envoltura">{renderProgreso()}</div>}
        {pestana === 'asistencia' && <VistaAsistencia apodo={apodo} idioma={idioma} />}
        {pestana === 'notas' && <VistaNotas apodo={apodo} idioma={idioma} />}
        {pestana === 'buzon' && (
          <VistaBuzonYChat
            estudianteId={estudianteId}
            apodo={apodo}
            cartillaId={cartillaId}
            idioma={idioma}
          />
        )}
      </main>
    </div>
  );
}

// ---------------------------------------------------------------- Asistencia

function VistaAsistencia({ apodo, idioma }: { apodo: string; idioma: string }) {
  const hoyIso = useMemo(() => ahoraColombia().fechaIso, []);
  const [asistencia, setAsistencia] = useState(() => obtenerAsistenciaEjemplo(hoyIso));
  const [mostrarForm, setMostrarForm] = useState(false);
  const [motivo, setMotivo] = useState(MOTIVOS_INASISTENCIA[0]);
  const [nota, setNota] = useState('');
  const [confirmado, setConfirmado] = useState(false);

  const enviarAviso = (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    sonar('acierto');
    const actualizado = registrarAvisoInasistenciaEjemplo(hoyIso, motivo, nota.trim());
    setAsistencia(actualizado);
    setMostrarForm(false);
    setNota('');
    setConfirmado(true);
  };

  const leerResumen = () => {
    activarAudio();
    sonar('toque');
    const frase = `Resumen de asistencia del periodo ${asistencia.periodo} para ${apodo}. Asistió ${asistencia.dias_asistidos} días y faltó ${asistencia.dias_faltados} ${asistencia.dias_faltados === 1 ? 'día' : 'días'}.`;
    decir(frase, idioma);
  };

  return (
    <section className="zfamilia__grid" aria-label="Asistencia del periodo">
      <div className="zfamilia__card zfamilia__card--colegio">
        <div className="nota__cabeza">
          <h2>Asistencia · Periodo {asistencia.periodo}</h2>
          <button
            type="button"
            className="zfamilia__volver"
            aria-label="Escuchar resumen de asistencia"
            onClick={leerResumen}
          >
            <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
            <span>Escuchar</span>
          </button>
        </div>

        <p>
          Aquí puede consultar los días de clase registrados para {apodo} durante este periodo y avisar a la docente si hoy no podrá asistir.
        </p>

        <div className="asistencia__resumen">
          <div className="asistencia__kpi asistencia__kpi--ok">
            <span className="asistencia__num">{asistencia.dias_asistidos}</span>
            <span className="asistencia__etiqueta">Días que asistió</span>
          </div>
          <div className="asistencia__kpi asistencia__kpi--falto">
            <span className="asistencia__num">{asistencia.dias_faltados}</span>
            <span className="asistencia__etiqueta">Días que faltó</span>
          </div>
        </div>

        {asistencia.aviso_hoy_enviado || confirmado ? (
          <div className="zfamilia__exito" role="status">
            <CheckCircle size={24} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <span>
              Ya registramos el aviso de inasistencia para hoy ({fechaLargaCo(hoyIso)}), de modo que la docente recibirá la novedad sin necesidad de escribir de nuevo.
            </span>
          </div>
        ) : !mostrarForm ? (
          <button
            type="button"
            className="zfamilia__boton-colegio"
            onClick={() => {
              activarAudio();
              sonar('toque');
              setMostrarForm(true);
            }}
          >
            <PaperPlaneTilt size={20} weight="duotone" aria-hidden="true" />
            <span>Avisar que hoy no va</span>
          </button>
        ) : (
          <form onSubmit={enviarAviso} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="asistencia__motivos" role="group" aria-label="Motivo de la inasistencia">
              {MOTIVOS_INASISTENCIA.map((m) => (
                <button
                  key={m}
                  type="button"
                  className="asistencia__motivo-btn"
                  aria-pressed={motivo === m}
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    setMotivo(m);
                  }}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="fbuzon__campo">
              <label htmlFor="asistencia-nota">Nota breve para la docente (opcional)</label>
              <textarea
                id="asistencia-nota"
                rows={3}
                maxLength={240}
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                placeholder="Por ejemplo: tiene cita médica en la mañana y regresa mañana a clase."
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="submit" className="zfamilia__boton-colegio" style={{ flex: 1 }}>
                <PaperPlaneTilt size={20} weight="duotone" aria-hidden="true" />
                <span>Enviar aviso al docente</span>
              </button>
              <button
                type="button"
                className="zfamilia__volver"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  setMostrarForm(false);
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        <p className="zfamilia__aviso-demo">
          Vista de ejemplo mientras se aplica la migración 024 del colegio; este espacio nunca se muestra al estudiante.
        </p>
      </div>

      <div className="zfamilia__card">
        <h2>Registro reciente</h2>
        <ul className="asistencia__lista">
          {asistencia.registros.map((r) => (
            <li key={r.fecha} className="asistencia__fila">
              <div>
                <strong>{fechaLargaCo(r.fecha)}</strong>
                {r.nota && <p style={{ fontSize: 14, marginTop: 2 }}>{r.nota}</p>}
              </div>
              <span className={`asistencia__chip asistencia__chip--${r.estado}`}>
                {r.estado === 'asistio' ? 'Asistió' : r.estado === 'excusa' ? 'Con aviso' : 'Faltó'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Notas

function VistaNotas({ apodo, idioma }: { apodo: string; idioma: string }) {
  const publicadas = NOTAS_EJEMPLO.filter((n) => n.publicada);

  const leerNotas = () => {
    activarAudio();
    sonar('toque');
    const partes = publicadas.map(
      (n) =>
        `En ${n.materia}, desempeño ${n.desempeno}${n.valoracion !== null ? `, valoración ${n.valoracion.toFixed(1)}` : ''}. ${n.comentario ?? ''}`,
    );
    const frase = partes.length
      ? `Notas publicadas del periodo 1 para ${apodo}. ${partes.join(' ')}`
      : `Todavía no hay notas publicadas para ${apodo} en este periodo.`;
    decir(frase, idioma);
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }} aria-label="Notas por materia">
      <div className="zfamilia__card">
        <div className="nota__cabeza" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2>Notas del periodo 1</h2>
            <p>
              Las valoraciones aparecen aquí únicamente cuando la docente las publica para las familias, y nunca se comparan con las de otros estudiantes.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="zfamilia__volver" onClick={leerNotas}>
              <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
              <span>Escuchar</span>
            </button>
            <button
              type="button"
              className="zfamilia__volver"
              onClick={() => {
                activarAudio();
                sonar('toque');
                window.print();
              }}
            >
              <Printer size={20} weight="duotone" aria-hidden="true" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>
      </div>

      <div className="zfamilia__grid">
        {NOTAS_EJEMPLO.map((n) => (
          <article key={n.id} className={`zfamilia__card${n.publicada ? ' zfamilia__card--colegio' : ''}`}>
            <div className="nota__cabeza">
              <h2>{n.materia}</h2>
              {n.publicada && n.desempeno && (
                <span className="nota__valor">
                  {n.desempeno}
                  {n.valoracion !== null ? ` · ${n.valoracion.toFixed(1)}` : ''}
                </span>
              )}
            </div>

            {n.publicada ? (
              <>
                {n.comentario && <p>{n.comentario}</p>}
                {n.publicada_en && (
                  <p className="fmidia__sub">Publicada por la docente el {fechaHoraCo(n.publicada_en)}</p>
                )}
              </>
            ) : (
              <p className="nota__pendiente">
                La docente todavía no ha publicado la valoración de {n.materia.toLowerCase()} para este periodo, así que apenas la comparta podrá consultarla en este espacio.
              </p>
            )}
          </article>
        ))}
      </div>

      <p className="zfamilia__aviso-demo">
        Las calcomanías del niño reconocen su esfuerzo diario y no reemplazan las valoraciones oficiales que publica el colegio. Datos de ejemplo previos a la migración 024.
      </p>
    </section>
  );
}

// ---------------------------------------------------------------- Buzón privado + Chat del grupo

function VistaBuzonYChat({
  estudianteId,
  apodo,
  cartillaId,
  idioma,
}: {
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idioma: string;
}) {
  const [subvista, setSubvista] = useState<'privado' | 'grupo'>('privado');
  const [chat, setChat] = useState(() => obtenerChatGrupoEjemplo());
  const [texto, setTexto] = useState('');
  const [error, setError] = useState('');
  const datosEjemplo = useMemo(() => crearMiDiaEjemplo(cartillaId), [cartillaId]);

  const enviarAlGrupo = (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    const limpio = texto.trim();
    if (!limpio) {
      sonar('intenta');
      setError('Escriba primero un mensaje breve para el grupo.');
      return;
    }
    setError('');
    sonar('acierto');
    setChat(agregarMensajeChatEjemplo(apodo, limpio));
    setTexto('');
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }} aria-label="Buzón y chat del grupo">
      <div className="buzon__subtabs" role="tablist" aria-label="Canales de comunicación">
        <button
          type="button"
          role="tab"
          className="buzon__subtab"
          aria-selected={subvista === 'privado'}
          onClick={() => {
            activarAudio();
            sonar('toque');
            setSubvista('privado');
          }}
        >
          <EnvelopeSimple size={20} weight="duotone" aria-hidden="true" />
          <span>Canal privado</span>
        </button>
        <button
          type="button"
          role="tab"
          className="buzon__subtab"
          aria-selected={subvista === 'grupo'}
          onClick={() => {
            activarAudio();
            sonar('toque');
            setSubvista('grupo');
          }}
        >
          <Users size={20} weight="duotone" aria-hidden="true" />
          <span>Chat del grupo</span>
        </button>
      </div>

      {subvista === 'privado' ? (
        <Suspense fallback={<p>Cargando buzón privado…</p>}>
          <VistaMiDiaBuzon
            vista="buzon"
            estudianteId={estudianteId}
            apodo={apodo}
            cartillaId={cartillaId}
            idiomaVoz={idioma}
            datosEjemplo={datosEjemplo}
          />
        </Suspense>
      ) : (
        <div className="zfamilia__card zfamilia__card--colegio">
          <h2>Chat del grupo</h2>
          <p>
            Espacio exclusivo para los adultos del grupo; aquí solo se muestran mensajes de texto con el apodo del estudiante, sin apellidos, fotos ni archivos adjuntos.
          </p>

          {chat.modo_anuncios && (
            <div className="chat__banner-anuncios" role="status">
              <Megaphone size={24} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
              <span>
                La docente activó el modo anuncios en este grupo, por lo que solo ella puede publicar mensajes aquí; si necesita consultarle algo personal, puede escribirle en el canal privado.
              </span>
            </div>
          )}

          <ul className="chat__mensajes">
            {chat.mensajes.map((m) => (
              <li
                key={m.id}
                className={`chat__burbuja${m.rol === 'docente' ? ' chat__burbuja--docente' : ''}`}
              >
                <div className="chat__autor">
                  <span>{m.autor_visible}</span>
                  <span className="chat__hora">{fechaHoraCo(m.creado)}</span>
                </div>
                <p>{m.texto}</p>
              </li>
            ))}
          </ul>

          {!chat.modo_anuncios && (
            <form onSubmit={enviarAlGrupo} style={{ display: 'flex', flexDirection: 'column', gap: 10 }} noValidate>
              <div className="fbuzon__campo">
                <label htmlFor="chat-grupo-texto">Mensaje para el grupo</label>
                <textarea
                  id="chat-grupo-texto"
                  rows={3}
                  maxLength={500}
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder="Escriba un mensaje breve para las familias y la docente (solo texto)…"
                />
              </div>
              {error && (
                <p className="fbuzon__error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="zfamilia__boton-colegio">
                <PaperPlaneTilt size={20} weight="duotone" aria-hidden="true" />
                <span>Enviar mensaje al grupo</span>
              </button>
            </form>
          )}

          <p className="zfamilia__aviso-demo">
            Mensajes de ejemplo previos a la migración 024; cuando la docente active el modo anuncios en el grupo, el campo de escritura se ocultará automáticamente.
          </p>
        </div>
      )}
    </section>
  );
}
