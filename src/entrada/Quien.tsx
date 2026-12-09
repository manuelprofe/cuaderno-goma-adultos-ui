// "¿Quién va a jugar?" (`/`): la entrada compartida del estudiante y la familia.
// Sin niños con tarjeta: Goma, "Entrar sin tarjeta" y "Tengo una tarjeta". Con niños guardados:
// una pelota por niño, "Sin tarjeta" y "Otro niño con tarjeta". Abajo vive el enlace discreto
// "Soy el acudiente" para abrir la zona "Para la familia" del niño elegido (o directo si solo
// hay uno), junto al enlace para docentes y coordinadores.
// La primera vez en un aparato sin niños ni avance se muestra la portada con dos puertas grandes:
// "Estudiante y familia" y "Soy profe" (más la entrada discreta del colegio abajo).
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { LockSimple, X } from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { dibujo } from '../marca';
import type { PerfilNino } from '../perfiles';
import { progresoDe } from '../progreso';
import { colorPelotaDe, pelotaDe, type ColorPelota, type DisenoPelota } from '../pelotas';
import { Accion, Disco, Globo, Icono, type Paquete } from './comun';
import './entrada.css';

// La portada se ve una sola vez por aparato: se carga aparte para no pesar en cada visita.
const Portada = lazy(() => import('./Portada').then((m) => ({ default: m.Portada })));

const MS_ELEGIR = 320;
const LLAVE_SOY = 'pc_soy_v1';
const LLAVE_PROGRESO = 'pc_progreso_v4';

/** ¿Hay que preguntar quién entra? Solo si nadie eligió ni jugó en este aparato. */
function preguntarQuien(): boolean {
  try {
    return !localStorage.getItem(LLAVE_SOY) && !localStorage.getItem(LLAVE_PROGRESO);
  } catch {
    return false;
  }
}

function recordarSoy(valor: 'estudiante' | 'adulto' | null) {
  try {
    if (valor) localStorage.setItem(LLAVE_SOY, valor);
    else localStorage.removeItem(LLAVE_SOY);
  } catch {
    /* sin almacenamiento: se vuelve a preguntar la próxima vez */
  }
}

// Juegos cerrados al público mientras se terminan los mapas y juegos nuevos (decisión de Manuel, 8 dic). Para
// probarlos se abre una vez el sitio con `?vista-previa=1` (o una vista previa `?cartilla=`), que queda en el
// aparato; `?vista-previa=0` la quita. Cuando estén listos, basta con poner JUEGOS_PUBLICOS en true.
export const JUEGOS_PUBLICOS = false;
const LLAVE_VISTA = 'pc_vista_previa_v1';
export function juegosAbiertos(): boolean {
  if (JUEGOS_PUBLICOS) return true;
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('vista-previa') === '0') localStorage.removeItem(LLAVE_VISTA);
    else if (q.get('vista-previa') === '1' || q.get('cartilla')) localStorage.setItem(LLAVE_VISTA, '1');
    return localStorage.getItem(LLAVE_VISTA) === '1';
  } catch {
    return false;
  }
}

const irAAdultos = () => {
  activarAudio();
  sonar('toque');
  recordarSoy('adulto');
  location.assign('/adultos');
};

interface Props {
  paquete: Paquete;
  perfiles: PerfilNino[];
  /** Personaje del invitado, si ya eligió. */
  heroeInvitado?: string;
  /** Pelota del invitado, si ya la eligió. */
  pelotaInvitado?: DisenoPelota;
  /** Color de la pelota del invitado, si ya lo eligió. */
  colorPelotaInvitado?: ColorPelota;
  onPerfil: (perfil: PerfilNino) => void;
  onInvitado: () => void;
  onTarjeta: () => void;
  /** Abre la zona "Para la familia" para un niño concreto (o para "Sin tarjeta" si se omite). */
  onAcudiente: (perfil?: PerfilNino) => void;
}

export function Quien({
  paquete,
  perfiles,
  heroeInvitado,
  pelotaInvitado,
  colorPelotaInvitado,
  onPerfil,
  onInvitado,
  onTarjeta,
  onAcudiente,
}: Props) {
  const [elegido, setElegido] = useState<string | null>(null);
  const [modoAcudiente, setModoAcudiente] = useState(false);
  const [preguntar, setPreguntar] = useState(() => !perfiles.length && preguntarQuien());
  const [gomaSrc, setGomaSrc] = useState(paquete.base + paquete.lumi);
  const [sinGomaImg, setSinGomaImg] = useState(false);
  const espera = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (preguntar) return;
    paquete.hablar('entrada-quien');
    return () => clearTimeout(espera.current);
    // Solo al entrar a la pantalla (o al elegir "Estudiante y familia").
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preguntar]);

  useEffect(() => {
    if (perfiles.length <= 1 && modoAcudiente) setModoAcudiente(false);
  }, [perfiles.length, modoAcudiente]);

  const elegir = (id: string, luego: () => void) => {
    if (elegido) return;
    activarAudio();
    sonar('toque');
    setElegido(id);
    espera.current = window.setTimeout(luego, MS_ELEGIR);
  };

  const abrirComoAcudiente = () => {
    if (elegido) return;
    activarAudio();
    if (perfiles.length === 0) {
      sonar('acierto');
      onAcudiente(undefined);
      return;
    }
    if (perfiles.length === 1) {
      sonar('acierto');
      onAcudiente(perfiles[0]);
      return;
    }
    sonar('toque');
    setModoAcudiente(true);
    decir('Elija el niño para abrir la zona Para la familia.', 'es-CO');
  };

  const apodo = perfiles.find((p) => p.id === elegido)?.apodo;

  const pie = (
    <div className="quien__pie">
      {!modoAcudiente && (
        <button type="button" className="pie-acudiente" onClick={abrirComoAcudiente}>
          <LockSimple size={18} weight="duotone" aria-hidden="true" />
          <span>Soy el acudiente</span>
        </button>
      )}
      <button type="button" className="pie-adulto" onClick={irAAdultos}>
        Soy profe o coordinador
      </button>
    </div>
  );

  if (preguntar) {
    const elegirEstudiante = () => {
      activarAudio();
      sonar('fiesta');
      recordarSoy('estudiante');
      setPreguntar(false);
    };
    return (
      <Suspense fallback={<main className="nino" aria-busy="true" />}>
        <Portada paquete={paquete} onEstudiante={elegirEstudiante} onAdulto={irAAdultos} />
      </Suspense>
    );
  }

  if (!perfiles.length) {
    const volverAPortada = () => {
      activarAudio();
      sonar('toque');
      recordarSoy(null);
      setPreguntar(true);
    };
    return (
      <main className="nino nino--quien">
        <div className="nino__centro">
          {!sinGomaImg && (
            <img
              className="nino__lumi"
              src={gomaSrc}
              alt=""
              width="280"
              height="263"
              draggable={false}
              onError={() => {
                const respaldo = dibujo('goma-saludar');
                if (gomaSrc !== respaldo) setGomaSrc(respaldo);
                else setSinGomaImg(true);
              }}
            />
          )}
          <h1 className="nino__titulo">{paquete.titulo}</h1>
          <Globo paquete={paquete} clave="entrada-quien" imagen={undefined} />
        </div>
        <div className="nino__abajo">
          <Accion
            icono="jugar"
            tipo="jugar"
            className="jugar-invitado"
            onClick={() => {
              activarAudio();
              sonar('fiesta');
              onInvitado();
            }}
          >
            Entrar sin tarjeta
          </Accion>
          <Accion
            icono="tarjeta"
            tipo="tarjeta"
            onClick={() => {
              activarAudio();
              sonar('toque');
              onTarjeta();
            }}
          >
            Tengo una tarjeta
          </Accion>
        </div>
        <button type="button" className="pie-adulto" onClick={volverAPortada}>
          Cambiar quién entra
        </button>
        {pie}
      </main>
    );
  }

  return (
    <main className="nino nino--quien">
      {modoAcudiente ? (
        <section className="quien__acudiente-aviso" aria-label="Elegir estudiante para la zona Para la familia">
          <div className="quien__acudiente-texto">
            <span className="quien__acudiente-etiqueta">
              <LockSimple size={18} weight="duotone" aria-hidden="true" />
              <span>Para la familia</span>
            </span>
            <h1 className="quien__acudiente-titulo">¿De qué niño quiere abrir la zona para la familia?</h1>
            <p className="quien__acudiente-sub">
              Toque su pelota para consultar su progreso, asistencia, notas y buzón.
            </p>
          </div>
          <button
            type="button"
            className="quien__acudiente-cancelar"
            onClick={() => {
              activarAudio();
              sonar('toque');
              setModoAcudiente(false);
            }}
          >
            <X size={18} weight="bold" aria-hidden="true" />
            <span>Cancelar</span>
          </button>
        </section>
      ) : (
        <Globo
          paquete={paquete}
          clave={elegido ? undefined : 'entrada-quien'}
          texto={elegido ? `¡Hola${apodo ? `, ${apodo}` : ''}!` : undefined}
          imagen={elegido ? paquete.lumiFiesta : undefined}
        />
      )}

      <div className={`rejilla${elegido ? ' rejilla--eligiendo' : ''}`}>
        {perfiles.map((p) => {
          const prog = progresoDe(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className={`cara${elegido === p.id ? ' cara--elegida' : ''}${modoAcudiente ? ' cara--acudiente' : ''}`}
              onClick={() => {
                if (modoAcudiente) {
                  activarAudio();
                  sonar('acierto');
                  onAcudiente(p);
                } else {
                  elegir(p.id, () => onPerfil(p));
                }
              }}
            >
              <Disco
                paquete={paquete}
                avatar={p.avatar}
                pelota={pelotaDe(prog.pelota)}
                colorPelota={colorPelotaDe(prog.colorPelota)}
              />
              <span className="cara__apodo">{p.apodo}</span>
            </button>
          );
        })}
        {!modoAcudiente && (
          <button
            type="button"
            className={`cara cara--invitado jugar-invitado${elegido === 'invitado' ? ' cara--elegida' : ''}`}
            onClick={() => elegir('invitado', onInvitado)}
          >
            <Disco
              paquete={paquete}
              avatar={heroeInvitado}
              pelota={pelotaDe(pelotaInvitado)}
              colorPelota={colorPelotaDe(colorPelotaInvitado)}
            />
            <span className="cara__apodo">Sin tarjeta</span>
          </button>
        )}
      </div>

      {!modoAcudiente && (
        <button
          type="button"
          className="accion accion--tarjeta accion--otro"
          onClick={() => {
            activarAudio();
            sonar('toque');
            onTarjeta();
          }}
        >
          <span className="accion__ico">
            <Icono nombre="mas" tam={28} />
          </span>
          <span>Otro niño con tarjeta</span>
        </button>
      )}
      {pie}
    </main>
  );
}
