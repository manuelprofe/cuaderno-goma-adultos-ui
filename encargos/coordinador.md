# Encargo para AI Studio: pulido del inicio del coordinador, segunda vuelta (repo cuaderno-goma-adultos-ui)

Lee este archivo completo junto con `REGLAS.md` y `CONTEXTO.md` del repositorio `cuaderno-goma-adultos-ui`, y sigue su orden: primero respondes con tu plan y tus recomendaciones, y programas solo cuando Manuel diga "aprobado".

El inicio "Hoy en el colegio" (`src/adultos/InicioColegio.tsx` y `src/adultos/inicioColegio.css`) quedó bien en lo esencial, así que en esta vuelta solo vamos a pulir lo que se vio al probarlo a 390 px y a 1280 px, sin cambiar la estructura ni los datos. Siguen vigentes todas las reglas del prompt anterior: identidad aprobada (Outfit, Phosphor, crema, verde del colegio, cristal), toques de 56 px, sin emojis, nada de nombres de niños ni rankings de docentes, sin tocar Supabase ni las funciones de datos, redacción fluida en español de Colombia hablándole de "usted", y sin mover ni renombrar archivos.

## Lo que se pide

1. **Avisos más compactos en el celular.** A 390 px cada tarjeta de "Para atender hoy" ocupa mucho alto, porque el botón va en una fila completa debajo del texto, y con cinco avisos el directivo tiene que bajar casi dos pantallas antes de ver las cifras. Haz que en celular cada aviso sea una fila tocable completa (ícono, título y una línea de detalle, con una flecha a la derecha) que lleve a la ruta del aviso, de modo que toda la tarjeta sea el botón con un área de al menos 56 px de alto, y deja el detalle largo en una sola línea recortada con puntos suspensivos. El botón "Reenviar" de las invitaciones vencidas y el desplegable "Ver los grupos" se mantienen, pero el desplegable va como una línea discreta debajo, no como un bloque aparte con fondo. En computador se puede conservar la disposición actual en dos columnas.

2. **Límite de avisos visibles.** Muestra como máximo tres avisos, por orden de importancia, y si hay más, agrega al final un enlace "Ver los otros N avisos" que despliegue el resto en el mismo lugar, para que el inicio nunca se vuelva una lista larga.

3. **Tarjeta de invitación vencida en computador.** A 1280 px el texto de esa tarjeta queda apretado en una columna angosta, porque los dos botones le quitan el espacio. Haz que en esa tarjeta los botones bajen a una fila propia debajo del texto cuando no quepan con holgura, o que el texto use el ancho completo y los botones queden alineados a la derecha debajo, de modo que el texto nunca tenga menos de unos 260 px de ancho.

4. **Tarjeta "Cierre" con ilustración.** En "Ir a", la tarjeta Cierre muestra solo un ícono, mientras las demás tienen ilustración, así que asígnale la ilustración más cercana que ya exista en `src/adultos/tarjetas.ts` (por ejemplo la de calendario o la de informe) para que la cuadrícula se vea pareja, sin crear imágenes nuevas.

5. **Cuadrícula "Ir a" sin tarjeta huérfana.** Con cinco tarjetas, en computador la quinta queda sola en una fila. Haz que en computador las cinco quepan en una sola fila (cinco columnas desde unos 1100 px), y que en celular sigan dos por fila con la última centrada o a lo ancho.

6. **Menú inferior del celular.** Con seis pestañas (Inicio, Avance, Docentes, Planeaciones, Cierre y Cuenta) la barra de abajo queda apretada a 390 px, así que en celular deja solo cinco: Inicio, Avance, Docentes, Planeaciones y Cuenta, porque Cierre ya está en las tarjetas de "Ir a" y se usa una vez al año. En computador el menú lateral conserva las seis. Basta con agregar `solo: 'computador'` a la entrada de Cierre en el arreglo `COLEGIO` de `src/adultos/Adultos.tsx`, que es el mismo mecanismo que ya usa el arreglo `DOCENTE`.

7. **Enlace "Ver tablero completo".** Alinéalo en la misma línea base que el título "El colegio esta semana" en computador, y en celular ponlo debajo del título, alineado a la izquierda, con área de toque de 56 px.

## Al terminar

1. Lista los archivos que modificaste, con una línea por archivo sobre qué cambió.
2. Corre `npx tsc --noEmit` si puedes y confirma que pasa.
3. Confirma en la vista previa, a 390 px y a 1280 px, que `/colegio` y `/colegio/avance` abren sin errores y que en el celular las cifras "El colegio esta semana" se alcanzan a ver con poco desplazamiento.
4. Sube el cambio a GitHub con un mensaje corto, por ejemplo "Pulido del inicio del coordinador", y no guardes este encargo dentro del repositorio.
