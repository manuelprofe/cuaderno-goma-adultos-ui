// Lo que el docente imprime (regla 9; esqueleto §2.5): las tarjetas de entrada, 8 por hoja carta,
// y la lista del grupo para marcar calcomanías. En pantalla es una vista previa; la hoja sale con
// @media print (docente.css).
// Tarea 1 (18 dic): tarjetas con el código personal de cada niño (migración 030 pendiente, con
// datos de ejemplo mientras se aplica) y pestaña secundaria para las tarjetas anteriores con PIN
// de tres imágenes mientras conviven ambos flujos.
import { useEffect, useState } from 'react';
import { DibujoPin } from '../entrada/pin';
import { NOMBRE } from '../marca';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Confirmar, textoAccion, useTitulo } from './comun';
import { cambiarPin, identidadColegio, pinDe, URL_PUBLICA, type GrupoDoc, type Nino, type Paquete } from './docente';
import { Cara } from './docenteComun';
import { Icono } from './Icono';
import { crearQr, trazoQr } from './qr';

const rutaGrupo = (id: string, sub = '') => `/docente/grupos/${encodeURIComponent(id)}${sub}`;

/** Mismo alfabeto sin caracteres ambiguos (0/O/1/I/L) que `LETRAS_CODIGO` en src/perfiles.ts. */
const LETRAS_CODIGO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function Qr({ texto }: { texto: string }) {
  const { trazo, lado } = trazoQr(crearQr(texto));
  return (
    <svg className="qr" viewBox={`0 0 ${lado} ${lado}`} role="img" aria-label={`Código QR de ${texto}`} shapeRendering="crispEdges">
      <rect width={lado} height={lado} fill="#fff" />
      <path d={trazo} fill="#000" />
    </svg>
  );
}

const SIN_HTTPS = URL_PUBLICA.replace(/^https?:\/\//, '');

/**
 * Lectura defensiva del código individual del niño (migración 030 pendiente; sin tocar docente.ts).
 * Cuando la base traiga `codigo_acceso` o `codigo`, se muestra el real; mientras tanto genera uno
 * determinista de 6 caracteres (`ABC-234`) con `LETRAS_CODIGO` y lo marca como muestra.
 */
type NinoConCodigo = Nino & { codigo_acceso?: string | null; codigo?: string | null };

function formatearCodigo(crudo: string): string {
  const limpio = crudo.trim().toUpperCase();
  if (/^[A-Z0-9]{6}$/.test(limpio)) return `${limpio.slice(0, 3)}-${limpio.slice(3)}`;
  return limpio;
}

function codigoEjemplo(semilla: string): string {
  // Hash FNV-1a de 32 bits repetido para obtener 6 posiciones estables en LETRAS_CODIGO.
  let h = 2166136261;
  for (let i = 0; i < semilla.length; i++) {
    h ^= semilla.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const n = LETRAS_CODIGO.length;
  let salida = '';
  for (let i = 0; i < 6; i++) {
    h ^= i + 0x9e3779b9;
    h = Math.imul(h, 2246822519);
    salida += LETRAS_CODIGO[(h >>> 0) % n];
  }
  return `${salida.slice(0, 3)}-${salida.slice(3)}`;
}

function codigoDeNino(nino: Nino, indice: number): { codigo: string; esEjemplo: boolean } {
  const ext = nino as NinoConCodigo;
  const real = (typeof ext.codigo_acceso === 'string' && ext.codigo_acceso.trim()) || (typeof ext.codigo === 'string' && ext.codigo.trim()) || '';
  if (real) return { codigo: formatearCodigo(real), esEjemplo: false };
  return { codigo: codigoEjemplo(`${nino.id}:${indice}`), esEjemplo: true };
}

function etiquetaGrado(grado: string): string {
  if (!grado) return '';
  return grado === 'Preescolar' || grado === 'Transición' ? grado : `Grado ${grado}`;
}

/** Tarjeta imprimible (95 × 60 mm, 8 por hoja carta) con el código individual del niño y QR. */
function TarjetaCodigoPersonal({
  nino,
  grupo,
  paquete,
  codigo,
  esEjemplo,
  colegioNombre,
}: {
  nino: Nino;
  grupo: GrupoDoc;
  paquete: Paquete;
  codigo: string;
  esEjemplo: boolean;
  colegioNombre: string | null;
}) {
  // Por ahora el QR apunta a la portada; la ruta directa con código personal se define con la migración 030.
  const urlQr = `${URL_PUBLICA}/`;
  const grado = etiquetaGrado(grupo.grado);
  return (
    <article className="tarjeta-caja">
      <div className="tarjeta tarjeta--codigo">
        <div className="tarjeta__cabecera">
          <span className="tarjeta__marca">
            <strong>{NOMBRE}</strong>
            {colegioNombre && <span className="tarjeta__colegio"> · {colegioNombre}</span>}
          </span>
          {esEjemplo && <span className="tarjeta__muestra">Muestra</span>}
        </div>

        <div className="tarjeta__quien">
          <Cara paquete={paquete} avatar={nino.avatar} className="tarjeta__cara" />
          <p>
            <strong>{nino.apodo}</strong>
            <span>
              Grupo {grupo.nombre}
              {grado ? ` · ${grado}` : ''}
            </span>
          </p>
        </div>

        <div className="tarjeta__codigo-caja">
          <span className="tarjeta__codigo-etiqueta">Código para entrar</span>
          <span className="tarjeta__codigo-valor" aria-label={`Código ${codigo.replace(/-/g, ' ')}`}>
            {codigo}
          </span>
        </div>

        <ol className="tarjeta__pasos">
          <li>Escanee el cuadro o entre a {SIN_HTTPS}.</li>
          <li>Escriba el código de esta tarjeta para entrar.</li>
        </ol>

        <div className="tarjeta__qr">
          <Qr texto={urlQr} />
          <span className="tarjeta__qr-pie">Escanee aquí</span>
        </div>
      </div>
    </article>
  );
}

/** Tarjeta anterior (código del grupo y PIN de tres imágenes), conservada mientras llega la migración 030. */
function TarjetaEntradaPin({ nino, grupo, paquete, pin }: { nino: Nino; grupo: GrupoDoc; paquete: Paquete; pin: string }) {
  return (
    <article className="tarjeta-caja">
      <div className="tarjeta">
        <div className="tarjeta__quien">
          <Cara paquete={paquete} avatar={nino.avatar} className="tarjeta__cara" />
          <p>
            <strong>{nino.apodo}</strong>
            <span>Grupo {grupo.nombre}</span>
          </p>
        </div>
        <div className="tarjeta__qr">
          <Qr texto={`${URL_PUBLICA}/t/${grupo.codigo}`} />
          <p className="tarjeta__codigo">{grupo.codigo}</p>
        </div>
        <ol className="tarjeta__pasos">
          <li>Escanee el cuadro, o escriba el código en {SIN_HTTPS}</li>
          <li>Toque la cara del niño.</li>
          <li>Toque sus tres imágenes en orden.</li>
        </ol>
        <div className="tarjeta__pin">
          <span className="tarjeta__pin-titulo">Su clave</span>
          {/* En pantalla, tres recuadros vacíos; las imágenes solo salen en la hoja impresa. */}
          {[0, 1, 2].map((i) => (
            <span key={i} className="tarjeta__imagen">
              <span className="solo-pantalla" />
              <span className="solo-impresion">
                <DibujoPin cifra={Number(pin[i])} tam={64} />
              </span>
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

type ModoTarjetas = 'codigo' | 'pin';
type AlcanceSeleccion = 'todos' | 'elegir';

export function Tarjetas({ grupo, ninos, paquete, solo, sinRed }: { grupo: GrupoDoc; ninos: Nino[]; paquete: Paquete; solo?: string; sinRed: boolean }) {
  useTitulo(`Tarjetas · ${grupo.nombre}`);
  const [modo, setModo] = useState<ModoTarjetas>('codigo');
  const [alcance, setAlcance] = useState<AlcanceSeleccion>('todos');
  const [seleccionados, setSeleccionados] = useState<Set<string>>(() => new Set());
  const [colegioNombre, setColegioNombre] = useState<string | null>(null);
  const [, repintar] = useState(0);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string>();

  // Lee el nombre del colegio desde la caché de identidadColegio sin bloquear ni fallar sin red.
  useEffect(() => {
    let vivo = true;
    identidadColegio(grupo.colegio_id)
      .then((d) => {
        if (vivo && d?.nombre) setColegioNombre(d.nombre);
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [grupo.colegio_id]);

  const elegidos = solo ? ninos.filter((n) => n.id === solo) : ninos;

  // Datos para el modo principal: código personal de cada niño.
  const conCodigo = elegidos.map((nino, indice) => ({ nino, ...codigoDeNino(nino, indice) }));
  const visiblesCodigo =
    !solo && alcance === 'elegir' ? conCodigo.filter((x) => seleccionados.has(x.nino.id)) : conCodigo;
  const hayEjemplos = visiblesCodigo.some((x) => x.esEjemplo) || (visiblesCodigo.length === 0 && conCodigo.some((x) => x.esEjemplo));
  const sinAutorizarCodigo = visiblesCodigo.filter((x) => !x.nino.autorizacion).map((x) => x.nino);

  // Datos para la pestaña secundaria: tarjetas anteriores con PIN de imágenes.
  const listosPin = elegidos.filter((n) => pinDe(n.id));
  const sinPin = elegidos.filter((n) => !pinDe(n.id));
  const sinAutorizarPin = listosPin.filter((n) => !n.autorizacion);

  const cantidadImprimir = modo === 'codigo' ? visiblesCodigo.length : listosPin.length;
  const hojas = Math.ceil(cantidadImprimir / 8);
  const metaEncabezado =
    solo && elegidos[0]
      ? 'Una tarjeta de 95 × 60 mm con línea de corte.'
      : cantidadImprimir > 0
        ? `${cantidadImprimir} ${cantidadImprimir === 1 ? 'tarjeta' : 'tarjetas'} · ${hojas} ${hojas === 1 ? 'hoja carta' : 'hojas carta'} · 8 por hoja con línea de corte.`
        : 'Ocho por hoja carta, con línea de corte.';

  const alternarNino = (id: string) => {
    setSeleccionados((prev) => {
      const sig = new Set(prev);
      if (sig.has(id)) sig.delete(id);
      else sig.add(id);
      return sig;
    });
  };

  const cambiarAlcance = (nuevo: AlcanceSeleccion) => {
    setAlcance(nuevo);
    if (nuevo === 'elegir' && seleccionados.size === 0 && elegidos.length > 0) {
      // Al abrir «Elegir niños» por primera vez, se parte sin marcar para elegir rápido 1 o 2.
      setSeleccionados(new Set());
    }
  };

  const generarPin = async () => {
    setOcupado(true);
    setError(undefined);
    try {
      for (const n of sinPin) await cambiarPin(n.id);
    } catch (e) {
      setError(textoAccion(e));
    } finally {
      setOcupado(false);
      repintar((v) => v + 1);
    }
  };

  return (
    <>
      <div className="no-imprimir">
        <Encabezado
          titulo={solo && elegidos[0] ? `Tarjeta de ${elegidos[0].apodo}` : 'Tarjetas de entrada'}
          meta={metaEncabezado}
          volver={{ ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` }}
        />
      </div>

      {elegidos.length === 0 ? (
        <Panel>
          <Vacio
            titulo="Todavía no hay tarjetas para imprimir"
            texto="Todavía no hay niños en este grupo, así que puede agregarlos con sus nombres o apodos y volver aquí para sacar sus tarjetas."
          >
            <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupo.id)}>
              Agregar niños
            </Boton>
          </Vacio>
        </Panel>
      ) : (
        <>
          <div className="no-imprimir imprimir-cabeza">
            <div className="tarjetas-modo" role="tablist" aria-label="Tipo de tarjetas">
              <button
                type="button"
                role="tab"
                aria-selected={modo === 'codigo'}
                className={`tarjetas-modo__tab${modo === 'codigo' ? ' tarjetas-modo__tab--activa' : ''}`}
                onClick={() => setModo('codigo')}
              >
                Código de cada niño
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modo === 'pin'}
                className={`tarjetas-modo__tab${modo === 'pin' ? ' tarjetas-modo__tab--activa' : ''}`}
                onClick={() => setModo('pin')}
              >
                Tarjetas anteriores (PIN)
              </button>
            </div>

            {modo === 'codigo' ? (
              <Panel>
                {hayEjemplos && (
                  <p className="nota" role="status">
                    Estos códigos son de ejemplo para revisar y probar la impresión con la marca «Muestra», y cambiarán automáticamente por el código real de cada niño cuando se active la actualización de la base de datos.
                  </p>
                )}

                {sinAutorizarCodigo.length > 0 && (
                  <p className="meta">
                    Sin autorización marcada: {sinAutorizarCodigo.map((n) => n.apodo).join(', ')}; sus tarjetas no abrirán la entrada hasta que la marque en el grupo.
                  </p>
                )}

                {!solo && elegidos.length > 1 && (
                  <div className="tarjetas-alcance">
                    <div className="tarjetas-alcance__botones" role="group" aria-label="Qué tarjetas imprimir">
                      <button
                        type="button"
                        className={`ninos-chip${alcance === 'todos' ? ' ninos-chip--activo' : ''}`}
                        aria-pressed={alcance === 'todos'}
                        onClick={() => cambiarAlcance('todos')}
                      >
                        Todo el grupo ({elegidos.length})
                      </button>
                      <button
                        type="button"
                        className={`ninos-chip${alcance === 'elegir' ? ' ninos-chip--activo' : ''}`}
                        aria-pressed={alcance === 'elegir'}
                        onClick={() => cambiarAlcance('elegir')}
                      >
                        Elegir niños{alcance === 'elegir' && seleccionados.size > 0 ? ` (${seleccionados.size})` : ''}
                      </button>
                    </div>

                    {alcance === 'elegir' && (
                      <div className="tarjetas-selector">
                        <div className="tarjetas-selector__cabeza">
                          <span className="meta">
                            {seleccionados.size === 0
                              ? 'Marque los niños cuya tarjeta quiere imprimir.'
                              : `${seleccionados.size} de ${elegidos.length} ${seleccionados.size === 1 ? 'niño elegido' : 'niños elegidos'}.`}
                          </span>
                          <div className="tarjetas-selector__rapidos">
                            <button
                              type="button"
                              className="boton boton--texto tarjetas-selector__enlace"
                              onClick={() => setSeleccionados(new Set(elegidos.map((n) => n.id)))}
                            >
                              Marcar todos
                            </button>
                            {seleccionados.size > 0 && (
                              <button
                                type="button"
                                className="boton boton--texto tarjetas-selector__enlace"
                                onClick={() => setSeleccionados(new Set())}
                              >
                                Limpiar
                              </button>
                            )}
                          </div>
                        </div>
                        <ul className="tarjetas-selector__lista" aria-label="Lista de niños para elegir">
                          {conCodigo.map(({ nino, codigo }) => {
                            const marcado = seleccionados.has(nino.id);
                            return (
                              <li key={nino.id}>
                                <label className={`tarjetas-selector__item${marcado ? ' tarjetas-selector__item--marcado' : ''}`}>
                                  <span className="casilla">
                                    <input
                                      type="checkbox"
                                      checked={marcado}
                                      onChange={() => alternarNino(nino.id)}
                                    />
                                    <span className="casilla__caja" aria-hidden="true">
                                      <Icono nombre="marca" />
                                    </span>
                                  </span>
                                  <span className="tarjetas-selector__nombre">{nino.apodo}</span>
                                  <span className="tarjetas-selector__codigo">{codigo}</span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="acciones tarjetas-acciones">
                  <Boton
                    variante="primario"
                    icono="imprimir"
                    disabled={visiblesCodigo.length === 0}
                    onClick={() => window.print()}
                  >
                    {visiblesCodigo.length === 0
                      ? 'Elija al menos un niño'
                      : visiblesCodigo.length === 1
                        ? 'Imprimir la tarjeta'
                        : `Imprimir ${visiblesCodigo.length} tarjetas`}
                  </Boton>
                  {!solo && (
                    <Boton variante="secundario" icono="imprimir" ruta={rutaGrupo(grupo.id, '/lista')}>
                      Imprimir lista en papel
                    </Boton>
                  )}
                </div>
              </Panel>
            ) : (
              <Panel>
                <p className="sec">
                  El PIN de cada niño no se ve en pantalla porque sus tres imágenes aparecen solo en la hoja impresa, y por seguridad el PIN no se guarda legible, así que si recarga esta página, genere uno nuevo.
                </p>
                {sinAutorizarPin.length > 0 && (
                  <p className="meta">
                    Sin autorización marcada: {sinAutorizarPin.map((n) => n.apodo).join(', ')}; sus tarjetas no abren la entrada hasta que la marque.
                  </p>
                )}
                {sinPin.length > 0 && (
                  <div className="item__acciones">
                    <Confirmar
                      principal={listosPin.length === 0}
                      etiqueta={sinPin.length === 1 ? 'Generar un PIN nuevo' : `Generar PIN nuevos para ${sinPin.length} niños`}
                      pregunta="¿Generar PIN nuevos? Las tarjetas anteriores de estos niños dejan de servir."
                      si="Sí, generar"
                      disabled={sinRed || ocupado}
                      alConfirmar={() => void generarPin()}
                    />
                    {sinRed && <span className="meta">Necesita internet</span>}
                  </div>
                )}
                <p className="mensaje mensaje--error" role="alert">
                  {error}
                </p>
                <div className="acciones tarjetas-acciones">
                  {listosPin.length > 0 && (
                    <Boton variante="primario" icono="imprimir" onClick={() => window.print()}>
                      Imprimir {listosPin.length === 1 ? 'la tarjeta' : `${listosPin.length} tarjetas`}
                    </Boton>
                  )}
                  {!solo && (
                    <Boton variante="secundario" icono="imprimir" ruta={rutaGrupo(grupo.id, '/lista')}>
                      Imprimir lista en papel
                    </Boton>
                  )}
                </div>
              </Panel>
            )}
          </div>

          {modo === 'codigo' ? (
            visiblesCodigo.length > 0 && (
              <div className="tarjetas imprimible">
                {visiblesCodigo.map(({ nino, codigo, esEjemplo }) => (
                  <TarjetaCodigoPersonal
                    key={nino.id}
                    nino={nino}
                    grupo={grupo}
                    paquete={paquete}
                    codigo={codigo}
                    esEjemplo={esEjemplo}
                    colegioNombre={colegioNombre}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="tarjetas imprimible">
              {listosPin.map((n) => (
                <TarjetaEntradaPin key={n.id} nino={n} grupo={grupo} paquete={paquete} pin={pinDe(n.id)!} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}

/** Cuántas fechas lleva la lista: ocho clases bastan para un período. */
const FECHAS = 8;

export function ListaEstrellas({ grupo, ninos, soloLectura = false }: { grupo: GrupoDoc; ninos: Nino[]; soloLectura?: boolean }) {
  useTitulo(`Lista · ${grupo.nombre}`);
  const volver = soloLectura
    ? { ruta: '/docente/grupos', etiqueta: 'Mis grupos' }
    : { ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` };
  return (
    <>
      <div className="no-imprimir">
        <Encabezado titulo="Lista para calcomanías" meta="En orden alfabético, con casillas para participar y colaborar por fecha." volver={volver} />
        {ninos.length > 0 && (
          <div className="imprimir-cabeza">
            <Boton variante="primario" icono="imprimir" onClick={() => window.print()}>
              Imprimir lista
            </Boton>
          </div>
        )}
      </div>
      {ninos.length === 0 ? (
        <Panel>
          <Vacio
            titulo="Todavía no hay niños en esta lista"
            texto={
              soloLectura
                ? 'Este grupo archivado no tiene niños registrados para imprimir la lista.'
                : 'Todavía no hay niños en este grupo, así que puede agregarlos con sus nombres o apodos para imprimir la lista de calcomanías.'
            }
          >
            {!soloLectura && (
              <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupo.id)}>
                Agregar niños
              </Boton>
            )}
          </Vacio>
        </Panel>
      ) : (
        <div className="imprimible lista-hoja">
          <h2 className="solo-impresion">Lista del grupo {grupo.nombre} · Calcomanías</h2>
          <p className="meta lista-hoja__ayuda">P: participar (mano levantada) y C: colaborar (dos manos); como cada casilla es una calcomanía, marque la casilla en la fecha de la clase y páselas a la plataforma después.</p>
          <div className="lista-hoja__tabla">
            <table>
              <thead>
                <tr>
                  <th scope="col" rowSpan={2}>
                    Apodo
                  </th>
                  {Array.from({ length: FECHAS }, (_, i) => (
                    <th key={i} scope="colgroup" colSpan={2} className="fecha-celda">
                      <span className="solo-impresion">Fecha</span>
                      <span className="solo-pantalla">Fecha {i + 1}</span>
                    </th>
                  ))}
                </tr>
                <tr>
                  {Array.from({ length: FECHAS }, (_, i) => (
                    <FragmentoPC key={i} />
                  ))}
                </tr>
              </thead>
              <tbody>
                {ninos.map((n) => (
                  <tr key={n.id}>
                    <th scope="row">{n.apodo}</th>
                    {Array.from({ length: FECHAS * 2 }, (_, i) => (
                      <td key={i}>
                        <span className="caja-marca" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

function FragmentoPC() {
  return (
    <>
      <th scope="col" className="pc">
        P
      </th>
      <th scope="col" className="pc">
        C
      </th>
    </>
  );
}
