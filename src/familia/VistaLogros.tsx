// Subvista infantil "Mis logros": pelota sin accesorios, estelas y calcomanías por conductas.
// Sin puntajes, sin rankings y sin emojis; todo suena y se dice en voz alta al tocarlo.
import { useState } from 'react';
import {
  Basketball,
  Hash,
  LockSimple,
  Medal,
  Palette,
  PencilSimple,
  PlusMinus,
  Sparkle,
  SpeakerHigh,
} from '@phosphor-icons/react';
import { activarAudio, decir, sonar, sonarBum } from '../audio';
import { CALCOMANIAS, Calcomania } from '../Calcomania';
import { Pelota } from '../Pelota';
import {
  COLORES_PELOTA,
  colorPelotaDe,
  DISENOS_PELOTA,
  ESTELAS_PELOTA,
  infoColorPelota,
  infoPelota,
  pelotaDe,
  resolverEstelaPelota,
  type ColorPelota,
  type DisenoPelota,
  type IdEstelaPelota,
} from '../pelotas';
import { elegirColorPelota, elegirEstela, elegirPelota, useProgreso, type Conducta } from '../progreso';
import { CALCOMANIAS_EJEMPLO } from './datosFamilia';

interface Props {
  idiomaVoz: string;
}

const CONDUCTAS_VISIBLES: Exclude<Conducta, 'anterior' | 'buen_companero' | 'superacion'>[] = [
  'participar',
  'completar',
  'pronunciar',
  'colaborar',
  'mejorar',
  'autoevaluar',
];

function IconoEstela({ id, colores }: { id: IdEstelaPelota; colores: readonly string[] }) {
  if (id === 'numeros') return <Hash size={28} weight="duotone" aria-hidden="true" />;
  if (id === 'signos') return <PlusMinus size={28} weight="duotone" aria-hidden="true" />;
  if (id === 'utiles') return <PencilSimple size={28} weight="duotone" aria-hidden="true" />;
  return (
    <span
      className="logros__chispas-disco"
      style={{ background: `conic-gradient(${[...colores, colores[0]].join(', ')})` }}
      aria-hidden="true"
    />
  );
}

export function VistaLogros({ idiomaVoz }: Props) {
  const progreso = useProgreso();
  const [rebote, setRebote] = useState(0);
  const diseno: DisenoPelota = pelotaDe(progreso.pelota);
  const color: ColorPelota = colorPelotaDe(progreso.colorPelota);
  const infoColor = infoColorPelota(color);
  const misionesHechas = Object.keys(progreso.misiones).length;
  const estelaActiva = resolverEstelaPelota(progreso.estela, misionesHechas);

  const usarEjemplo = progreso.registro.length === 0;
  const conteoPorConducta = (conducta: Exclude<Conducta, 'anterior'>): number => {
    if (usarEjemplo) return CALCOMANIAS_EJEMPLO[conducta] ?? 0;
    return progreso.registro.filter((e) => e.conducta === conducta).length;
  };
  const totalCalcomanias = CONDUCTAS_VISIBLES.reduce((acc, c) => acc + conteoPorConducta(c), 0);

  const leerResumen = () => {
    activarAudio();
    sonar('estrella');
    decir(
      `Aquí están tus logros. Tienes ${totalCalcomanias} calcomanías, y tu pelota es de ${infoPelota(diseno).nombre}. Toca una pelota, una estela o una calcomanía para escucharla.`,
      idiomaVoz || 'es-CO',
    );
  };

  const elegirDiseno = (id: DisenoPelota) => {
    activarAudio();
    elegirPelota(id);
    sonarBum();
    setRebote((n) => n + 1);
    decir(infoPelota(id).saludo, idiomaVoz || 'es-CO');
  };

  const seleccionarColor = (id: ColorPelota) => {
    activarAudio();
    elegirColorPelota(id);
    sonarBum();
    setRebote((n) => n + 1);
    const nuevoColor = infoColorPelota(id);
    decir(
      id === 'original'
        ? `Tu pelota volvió a su color clásico.`
        : `Elegiste el color ${nuevoColor.nombre} para tu pelota.`,
      idiomaVoz || 'es-CO',
    );
  };

  return (
    <section aria-label="Mis logros" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="subvista__encabezado">
        <div>
          <h2 className="subvista__titulo">Mis logros</h2>
          <p className="subvista__intro">
            Llevas {totalCalcomanias} {totalCalcomanias === 1 ? 'calcomanía' : 'calcomanías'} ganadas por tu esfuerzo en el cuaderno.
          </p>
        </div>
        <button
          type="button"
          className="casa__btn-icono casa__btn-icono--voz"
          aria-label="Escuchar tus logros"
          onClick={leerResumen}
        >
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      {/* Bloque 1: Tu pelota sin accesorios */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Basketball size={26} weight="duotone" aria-hidden="true" />
          <span>Tu pelota</span>
        </h3>
        <button
          type="button"
          className="logros__escenario"
          style={{
            background: `radial-gradient(circle at 50% 35%, #ffffff 0%, ${infoColor.suave} 100%)`,
            borderColor: infoColor.borde,
          }}
          aria-label={`Tu pelota de ${infoPelota(diseno).nombre}, color ${infoColor.nombre}, tócala para hacerla rebotar y escuchar su saludo`}
          onClick={() => {
            activarAudio();
            sonarBum();
            setRebote((n) => n + 1);
            decir(infoPelota(diseno).saludo, idiomaVoz || 'es-CO');
          }}
        >
          <span className="logros__pelota-caja">
            <Pelota
              key={`${diseno}-${color}-${estelaActiva.id}-${rebote}`}
              diseno={diseno}
              color={color}
              estela={estelaActiva.id}
              misionesHechas={Math.max(misionesHechas, 4)}
              tam={88}
              rebotando
              sonido={false}
              mostrarEstela
            />
          </span>
          <span style={{ fontWeight: 700, fontSize: 16 }}>
            Pelota de {infoPelota(diseno).nombre}
            {color !== 'original' ? ` · ${infoColor.nombre}` : ''}
          </span>
        </button>

        <div className="logros__pelotas" role="group" aria-label="Elegir diseño de tu pelota">
          {DISENOS_PELOTA.map((p) => (
            <button
              key={p.id}
              type="button"
              className="logros__pelota-item"
              aria-pressed={diseno === p.id}
              onClick={() => elegirDiseno(p.id)}
            >
              <Basketball size={24} weight="duotone" aria-hidden="true" />
              <span>{p.nombre}</span>
            </button>
          ))}
        </div>

        <h4 className="logros__subtitulo">
          <Palette size={22} weight="duotone" aria-hidden="true" />
          <span>Color de tu pelota</span>
        </h4>
        <div className="logros__colores" role="group" aria-label="Elegir color de tu pelota">
          {COLORES_PELOTA.map((c) => (
            <button
              key={c.id}
              type="button"
              className="logros__color-item"
              aria-pressed={color === c.id}
              onClick={() => seleccionarColor(c.id)}
            >
              <span
                className="logros__color-muestra"
                style={{ background: c.hex, borderColor: c.borde }}
                aria-hidden="true"
              />
              <span>{c.nombre}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bloque 2: Tus estelas */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Sparkle size={26} weight="duotone" aria-hidden="true" />
          <span>Tus estelas</span>
        </h3>
        <div className="logros__estelas" role="group" aria-label="Elegir estela de tu pelota">
          {ESTELAS_PELOTA.map((e) => {
            const abierta = usarEjemplo ? e.misiones <= 2 : misionesHechas >= e.misiones;
            const elegida = estelaActiva.id === e.id;
            return (
              <button
                key={e.id}
                type="button"
                className={`logros__estela-btn${abierta ? '' : ' logros__estela-btn--cerrada'}`}
                aria-pressed={elegida}
                onClick={() => {
                  activarAudio();
                  if (!abierta) {
                    sonar('intenta');
                    decir(
                      `La estela de ${e.nombre} se abre cuando completes ${e.misiones} juegos del mapa.`,
                      idiomaVoz || 'es-CO',
                    );
                    return;
                  }
                  elegirEstela(e.id);
                  sonar('acierto');
                  setRebote((n) => n + 1);
                  decir(`Elegiste la estela de ${e.nombre}.`, idiomaVoz || 'es-CO');
                }}
              >
                {abierta ? (
                  <IconoEstela id={e.id} colores={e.colores} />
                ) : (
                  <LockSimple size={26} weight="duotone" aria-hidden="true" />
                )}
                <span>{e.nombre}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bloque 3: Calcomanías por conductas */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Medal size={26} weight="duotone" aria-hidden="true" />
          <span>Tus calcomanías</span>
        </h3>
        <div className="logros__calcomanias">
          {CONDUCTAS_VISIBLES.map((clave) => {
            const info = CALCOMANIAS[clave];
            const cuenta = conteoPorConducta(clave);
            return (
              <button
                key={clave}
                type="button"
                className={`logros__calco-btn${cuenta === 0 ? ' logros__calco-btn--pendiente' : ''}`}
                onClick={() => {
                  activarAudio();
                  sonar(cuenta > 0 ? 'estrella' : 'toque');
                  const frase =
                    cuenta > 0
                      ? `${info.nombre}. Tienes ${cuenta === 1 ? 'una calcomanía' : `${cuenta} calcomanías`} de esta conducta.`
                      : `${info.nombre}. Muy pronto podrás ganar tu primera calcomanía aquí.`;
                  decir(frase, idiomaVoz || 'es-CO');
                }}
              >
                <Calcomania tipo={clave} alto={40} />
                <span>{info.nombre}</span>
                <span className="logros__calco-cuenta">{cuenta}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
