# Plan de implementación: panel del estudiante y la familia

Este plan recoge el diseño, la arquitectura, las funciones de datos para la migración 024 y las recomendaciones del panel unificado del estudiante y la familia, siguiendo `REGLAS.md`, `CONTEXTO.md` y la ficha aprobada en `encargos/estudiante.md`.

---

## 1. Pantallas, diseño a 390 px y 1280 px, y archivos nuevos

El panel del estudiante y la familia vive en una sola entrada (`/familia`) con dos lenguajes visuales diferenciados:

- **Casa del niño y sus subvistas:** tipografía **Andika** en títulos y textos, colores alegres sobre fondo crema cálido (`--papel-nino`), íconos grandes **Phosphor a dos tonos** (`@phosphor-icons/react`), sin emojis, sin texto obligatorio y con respuesta de sonido y voz en cada toque.
- **Para la familia (zona adulta):** tipografía **Outfit**, paleta sobria de Zona Familia (`--z-familia`) y verde del colegio (`--z-colegio`) sobre papel crema (`--papel`), barras con efecto **liquid glass** (desactivado en `.gama-baja` y con respeto a `prefers-reduced-motion`).

### Pantallas

1. **Entrada — Casa del niño (`src/familia/CasaEstudiante.tsx`):**
   - **Barra superior (liquid glass):** botón de volver (`56 × 56 px`), nombre o apodo del niño (y selector rápido si hay más de un perfil en el celular) y botón para silenciar o activar el sonido global.
   - **Saludo con la pelota:** arriba rebota la **pelota del niño sin accesorios** (`Pelota` de `src/Pelota.tsx` con `mostrarEstela={false}`). Al tocarla suena `sonarBum()` y saluda en voz alta.
   - **Cuadrícula de tarjetas del niño (6 tarjetas tipo miniatura de video):** cada una muestra un ícono Phosphor grande a dos tonos sobre una placa de color vivo y una palabra corta. Al tocarla **dice su nombre en voz alta** con `decir()` de `src/audio.ts` y emite un efecto sonoro:
     1. **Jugar:** enlaza al juego principal del niño (`/mapa`, `/materias` o `/escoger` según el perfil).
     2. **Tareas:** muestra insignia visual con el número de tareas pendientes y abre la lista de tareas juego.
     3. **Mis logros:** muestra cuántas calcomanías tiene y abre sus logros, pelota y estelas.
     4. **Mi día:** abre el horario, uniforme del día y novedades del docente, reutilizando `src/familia/VistaMiDiaBuzon.tsx`.
     5. **Lo que aprendo:** abre los temas del periodo explicados al niño, con lo ya practicado marcado.
     6. **Videos:** tarjeta con sello "Muy pronto"; al tocarla avisa en voz alta y abre una vista previa sencilla con próximos capítulos de la serie, sin enlaces rotos.
   - **Tarjeta "Para la familia":** ubicada debajo de la cuadrícula infantil, usa `BotonSostenido` (mantener presionado 2,2 segundos) con ícono de candado (`LockSimple`) y barra de llenado. Un toque corto suena y muestra una pista discreta legible solo para adultos.

2. **Tareas (`src/familia/VistaTareas.tsx`):**
   - Lista visual de las tareas juego enviadas por la docente (estructura `{"motor": "recta", "items": ["3+4", "8-2"]}`).
   - Cada tarjeta incluye materia, ícono del tipo de reto, fecha límite legible, botón de escuchar en voz alta (`56 × 56 px`), sello verde **"Hecha"** cuando ya se completó o botón **"Jugar tarea"** que enlaza al juego correspondiente. Nunca muestra puntajes, rankings ni mensajes de error.

3. **Mis logros (`src/familia/VistaLogros.tsx`):**
   - Tres bloques sin rankings ni comparaciones:
     1. **Tu pelota:** escenario interactivo de la pelota sin accesorios y cuadrícula de los 6 diseños (`DISENOS_PELOTA`), cada uno suena y saluda al tocarlo.
     2. **Tus estelas:** selector visual de las estelas (`ESTELAS_PELOTA`) usando íconos Phosphor a dos tonos (sin emojis), con aviso amable en voz alta si alguna aún está cerrada.
     3. **Tus calcomanías:** tarjetas grandes con las 6 conductas reconocidas (`participar`, `completar`, `pronunciar`, `colaborar`, `mejorar`, `autoevaluar`), su dibujo de `Calcomania.tsx` y la cantidad ganada. Al tocar cada una se oye por qué se ganó.

4. **Mi día del niño (reutilizando `src/familia/VistaMiDiaBuzon.tsx`):**
   - Envoltorio visual amable en Andika con botón grande de volver y botón prominente para escuchar el día en voz alta con Goma, reutilizando el componente `VistaMiDiaBuzon` (`vista="mi-dia"`) sin duplicar lógica.

5. **Lo que aprendo (`src/familia/VistaLoQueAprendo.tsx`):**
   - Selector de periodo (1 a 4) con botones de `56 px` que dicen el periodo en voz alta al tocarlos.
   - Lee el pensum de la cartilla (`cargarPensum`) cuando está disponible y lo cruza con el progreso local (con respaldo de ejemplos en `datosEjemplo.ts`), mostrando cada tema con lenguaje cercano al niño y una marca verde **"Ya lo practiqué"** en los temas trabajados.

6. **Para la familia (`src/familia/ZonaFamilia.tsx`):**
   - Barra superior sobria en Outfit (liquid glass) con botón de volver a la casa del niño y selector de niño si hay varios en el celular.
   - Cuatro pestañas táctiles (`56 px` de alto) con ícono Phosphor a dos tonos:
     1. **Progreso:** conserva íntegro el resumen actual de `src/Familia.tsx` (escuchar resumen, palabras que reconoce, repasos, palabras para seguir practicando, cómo se sintió usando íconos Phosphor sin emojis, idea para hacer juntos, imprimir, recuperar avance borrado, niños en este celular y entrada discreta de docentes o directivos).
     2. **Asistencia:** muestra días que asistió y días que faltó en el periodo actual, el historial por fecha y el botón **"Avisar que hoy no va"**, que despliega un formulario rápido de texto y motivos frecuentes (sin fotos ni archivos) para notificar a la docente.
     3. **Notas:** muestra la valoración por materia del periodo **únicamente cuando la docente la ha publicado**; las materias sin publicar muestran un aviso tranquilo indicando que todavía están pendientes de publicación. Incluye lectura en voz alta e impresión.
     4. **Buzón:** combina dos subvistas claras: el **Canal privado con la profe** (reutilizando `VistaMiDiaBuzon` en `vista="buzon"` con las preguntas frecuentes de Goma) y el **Chat del grupo**, donde solo participan adultos (identificados como "Una familia" (y "Ustedes" para la propia), sin apellidos, fotos ni archivos) y se respeta el **modo anuncios** (cuando la docente lo activa, se muestra el aviso correspondiente y se oculta el campo de escritura).

### Comportamiento a 390 px y a 1280 px

- **A 390 px (celular primero):**
  - La casa del niño ocupa todo el ancho con márgenes de `14 px`, pelota centrada arriba y cuadrícula de **2 columnas** (`3 × 2` tarjetas grandes con toque mínimo de `144 px` de alto).
  - La tarjeta "Para la familia" se muestra a ancho completo debajo de la cuadrícula con altura mínima de `64 px`.
  - En las subvistas del niño las tarjetas van en 1 columna cómoda con botones de `56 px` mínimo.
  - En "Para la familia" las 4 pestañas se organizan en cuadrícula `2 × 2` (cada botón supera `56 px` de alto y `160 px` de ancho) y los bloques de contenido se apilan en una sola columna sin desbordamiento horizontal.
- **A 1280 px (computador):**
  - Se aprovecha todo el ancho con contenedores amplios (`max-width: 1200px` en la casa y ancho fluido en la zona adulta):
  - La casa del niño organiza las 6 tarjetas en **3 columnas (`2 × 3`)**, con la pelota y saludo en cabecera horizontal compacta.
  - En Tareas, Mis logros, Lo que aprendo, Asistencia y Notas se pasan a **2 o 3 columnas** según la densidad del contenido, y las 4 pestañas de "Para la familia" se muestran en una sola fila horizontal de 4 columnas.

### Archivos nuevos (todos dentro de `src/familia/`, sin mover ni renombrar existentes)

- `src/familia/datosEjemplo.ts`: tipos de datos alineados con la migración 024, datos de ejemplo realistas para Colombia y persistencia local ligera para pruebas interactivas sin Supabase.
- `src/familia/CasaEstudiante.tsx`: pantalla de entrada con saludo de la pelota, cuadrícula de 6 tarjetas parlantes, vista previa "Muy pronto" de Videos y puerta sostenida "Para la familia".
- `src/familia/VistaTareas.tsx`: subvista de tareas juego del niño con fecha, sello de "Hecha" y enlace al juego.
- `src/familia/VistaLogros.tsx`: subvista de calcomanías, selector de pelota y estelas sin emojis.
- `src/familia/VistaLoQueAprendo.tsx`: subvista del pensum del periodo contado al niño con lo practicado marcado.
- `src/familia/ZonaFamilia.tsx`: contenedor adulto con las 4 pestañas (Progreso conservado, Asistencia con aviso de inasistencia, Notas publicadas por materia, y Buzón privado + Chat del grupo con modo anuncios).
- `src/familia/casa.css`: hoja de estilos dedicada (celular primero a 390 px, expansión a 1280 px, liquid glass, movimiento suave con `prefers-reduced-motion` y `.gama-baja`, foco visible y soporte de impresión).

---

## 2. Integración con `Quien.tsx`, `App.tsx` y la ruta `/familia`

- **`src/App.tsx`:** mantiene `Familia` con carga perezosa (`lazy(() => import('./Familia')...)`) en la ruta `/familia`. Solo se agregan dos props opcionales (`onJugar` y `onAbrirTarea`) para que la tarjeta **Jugar** y las tarjetas de **Tareas** naveguen al mapa, a la puerta de materias o a la misión usando el mismo `irA(...)` y la cortina de transición existentes, sin tocar `src/juegos/`, `src/mundos/`, `src/Mundo.tsx` ni `src/estudiante.tsx`.
- **`src/Familia.tsx`:** conserva su firma `export function Familia(props: Props)` y todo el cálculo del resumen de progreso (reconocidas, repaso, superadas, autoevaluación, idea para casa, impresión, recuperación de avance borrado y gestión de niños del celular), delegando la entrada principal a `CasaEstudiante` y abriendo `ZonaFamilia` cuando el adulto mantiene presionada la tarjeta "Para la familia".
- **`src/familia/VistaMiDiaBuzon.tsx`:** se reutiliza tal cual en "Mi día" y en "Buzón", añadiendo únicamente sonido táctil en sus controles y un prop opcional `datosEjemplo` para poder visualizarlo cuando no hay conexión a Supabase o aún no está aplicada la migración, sin modificar ni una sola llamada a `src/nube.ts`.
- **`src/entrada/Quien.tsx`:** se mantiene intacta toda la lógica de `Portada`, tarjetas QR, PIN, perfiles guardados y el `BotonSostenido` de "Para la familia". Se agrega un acceso directo "Entrar a mi casa" en la vista de espera (`!juegosAbiertos()`) y en la vista con perfiles para que el niño también pueda llegar con un toque a su casa (`/familia`) sin romper ningún flujo existente.

---

## 3. Funciones de datos propuestas para la migración 024

Todas las funciones siguientes se diseñan como RPC de PostgreSQL en Supabase (mismo estilo `p_*` y seguridad por sesión del aparato ya usada en `src/nube.ts`), respetando la Ley 1581 de 2012 (solo `apodo` del niño, nunca apellidos, correos, fotos ni archivos):

1. **`tareas_juego_estudiante(p_estudiante uuid)`**
   - **Recibe:** `p_estudiante uuid`.
   - **Devuelve:** arreglo JSON de tareas activas del grupo con estado del estudiante:
     `{ id: uuid, titulo: text, materia: text, tema: text, cartilla_id: text, mision_id: text | null, contenido: { motor: text, items: text[] }, hasta: date | null, hecha: boolean, hecha_en: timestamptz | null }[]`.
   - **Uso:** alimenta `VistaTareas.tsx` (sustituirá el respaldo de `datosEjemplo.ts` y complementará `mis_tareas`).

2. **`asistencia_periodo(p_estudiante uuid, p_periodo int default null)`**
   - **Recibe:** `p_estudiante uuid`, `p_periodo int` (opcional; por defecto el periodo vigente del colegio).
   - **Devuelve:** objeto JSON:
     `{ periodo: int, dias_asistidos: int, dias_faltados: int, aviso_hoy_enviado: boolean, registros: { fecha: date, estado: 'asistio' | 'falto' | 'excusa', nota: text | null }[] }`.
   - **Uso:** alimenta la pestaña **Asistencia** en `ZonaFamilia.tsx` (nunca visible para el niño).

3. **`avisar_inasistencia_hoy(p_estudiante uuid, p_motivo text, p_nota text default null)`**
   - **Recibe:** `p_estudiante uuid`, `p_motivo text` (texto corto de máximo 80 caracteres), `p_nota text` (opcional, máximo 240 caracteres, solo texto plano).
   - **Devuelve:** `{ id: uuid, fecha: date, estado: 'excusa', creado: timestamptz }`.
   - **Uso:** botón "Avisar que hoy no va" en **Asistencia**; registra el aviso del día y notifica a la docente del grupo.

4. **`notas_publicadas_estudiante(p_estudiante uuid, p_periodo int default null)`**
   - **Recibe:** `p_estudiante uuid`, `p_periodo int` (opcional; por defecto el periodo vigente).
   - **Devuelve:** arreglo JSON por materia del grupo:
     `{ materia: text, periodo: int, publicada: boolean, desempeno: 'Superior' | 'Alto' | 'Basico' | 'Bajo' | null, valoracion: numeric | null, comentario: text | null, publicada_en: timestamptz | null }[]`.
   - **Regla en servidor:** cuando `publicada = false`, el RPC debe devolver `desempeno`, `valoracion` y `comentario` en `null` para que los borradores de la docente nunca viajen al cliente.

5. **`chat_grupo_mensajes(p_estudiante uuid, p_limite int default 40)`**
   - **Recibe:** `p_estudiante uuid`, `p_limite int`.
   - **Devuelve:** objeto JSON:
     `{ modo_anuncios: boolean, mensajes: { id: uuid, rol: 'docente' | 'familia', autor_visible: text, texto: text, creado: timestamptz }[] }`.
   - **Privacidad:** `autor_visible` para familias es "Una familia" (o "Ustedes" para la propia), nunca el apodo de otro niño (nunca apellidos ni datos personales).

6. **`enviar_mensaje_chat_grupo(p_estudiante uuid, p_texto text)`**
   - **Recibe:** `p_estudiante uuid`, `p_texto text` (texto plano, máximo 500 caracteres).
   - **Devuelve:** `{ id: uuid, rol: 'familia', autor_visible: text, texto: text, creado: timestamptz }`.
   - **Regla en servidor:** rechaza con error controlado (`PC403`) si el grupo tiene `modo_anuncios = true`.

---

## 4. Audio en todo, uso sin lectura obligatoria y carga liviana

- **Todo suena al tocarlo:** cada botón, tarjeta, pestaña, selector de pelota, estela, tarea, tema o día llama primero a `activarAudio()` y emite un efecto breve con `sonar(...)` o `sonarBum()` de `src/audio.ts`, respetando siempre el botón global de silencio (`useSilencio` / `fijarSilencio`).
- **Nada exige leer en la parte del niño:**
  - Todas las tarjetas de la casa tienen un ícono grande reconocible y **dicen su nombre en voz alta al tocarlas** con `decir(..., idiomaVoz)`.
  - En Tareas, Mis logros, Mi día y Lo que aprendo cada bloque dispone de lectura en voz alta al tocarlo o mediante botón grande de altavoz (`56 × 56 px`), y los estados se comunican visualmente con sellos, colores y formas (nunca solo con texto).
- **Primera carga liviana en celulares económicos:**
  - Todo el código y los estilos del panel (`/familia`) se mantienen en un paquete diferido (`lazy(() => import('./Familia'))`), por lo que la carga inicial de `/` no añade ni un kilobyte extra.
  - Dentro de `/familia`, las subvistas `VistaTareas`, `VistaLogros`, `VistaLoQueAprendo`, `ZonaFamilia` y `VistaMiDiaBuzon` también se cargan bajo demanda con `lazy()` + `Suspense`.
  - No se cargan librerías pesadas ni imágenes nuevas; se usan íconos vectoriales selectivos de `@phosphor-icons/react` (tree-shaken), CSS ligero con variables de `src/tokens.css`, y desactivación automática de desenfoques y animaciones en `.gama-baja` y `prefers-reduced-motion`.

---

## 5. Recomendaciones numeradas para revisión

1. **Doble toque opcional en la Casa del niño para preescolares:** cuando un niño de transición todavía no reconoce una tarjeta, considerar en una siguiente iteración un modo "toco para oír, vuelvo a tocar para entrar" activable por la familia, manteniendo hoy la entrada directa con voz inmediata para no frenar a niños de 1.° a 5.°.
2. **Sello de tarea recién completada al regresar del juego:** cuando la migración 024 y los minijuegos 3D estén conectados, pasar el `id` de la tarea en la navegación para celebrar con sonido `fiesta` y mostrar el sello "Hecha" apenas el niño vuelva a la casa.
3. **Filtro por periodo en Asistencia y Notas:** agregar un selector de periodos (1 a 4) en las pestañas Asistencia y Notas una vez la migración 024 entregue el histórico del año escolar completo, para que la familia pueda consultar periodos anteriores.
4. **Confirmación de lectura en anuncios importantes del Chat del grupo:** si el colegio usa el modo anuncios en el chat del grupo, permitir un botón "Entendido" por familia (similar al muro de Mi día) para que la docente sepa quién leyó el aviso sin llenar el chat de respuestas repetidas.
   - *Nota de ronda 2 (función futura para el docente):* el botón **"Entendido"** ya se guarda en el dispositivo de la familia (`localStorage`, llave `cuaderno.familia.entendido.<id>`); queda pendiente para una futura migración y actualización del panel docente guardar esa confirmación en Supabase para que el docente vea qué familias leyeron cada anuncio.
5. **Reemplazo transparente de `datosEjemplo.ts` por `src/nube.ts`:** cuando Claude aplique la migración 024, crear un pequeño adaptador en `src/familia/` que llame a las 6 funciones RPC propuestas cuando `hayNube && !sinTarjeta` y conserve `datosEjemplo.ts` únicamente como respaldo sin red o en modo vista previa.
