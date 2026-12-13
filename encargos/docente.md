# Encargo del panel docente, ronda 6: menos duplicados y una pregunta por pantalla (primero el plan)

Lee primero `REGLAS.md` y `CONTEXTO.md` de la raíz, después de sincronizar con GitHub.

La tanda 3 ya está en la plataforma, y gracias por ella. Esta ronda no trae funciones nuevas ni toca la base de datos: sale de una revisión a 390 px que Manuel aprobó (13 dic), donde se vio que una misma acción vive en tres o cuatro lugares, de modo que el profe no sabe cuál es la buena y las pantallas se alargan mucho (Hoy mide más de cuatro pantallas de celular, Grupo casi cinco y la Sala de juegos unas veintidós). La regla de esta ronda es que **cada pantalla responde una sola pregunta del docente** y que cada acción tiene **un solo lugar principal**. Esta vez **solo presentas el plan, sin programar**, y esperas el "aprobado".

## Lo que hay que cambiar, en orden de prioridad

1. **Hoy (`PanelHoy.tsx`, `HerramientasHoy.tsx`) responde "¿qué hago en mi próxima clase?".** Hoy trae cuatro botones de Proyectar (arriba junto al grupo, "Proyectar clase", "Proyectar útiles escolares" y "Proyectar el salón"), la Brújula del profe dos veces (una tarjeta arriba y una sección abajo) y, al final, siete botones (Asistencia, Notas, Lista, Imprimir lista, Avance, Mi día y buzón, Ver mi mes) que repiten lo que ya está en Grupo. El orden propuesto es: encabezado con el grupo; la tarjeta de la próxima clase con **un solo** botón principal Proyectar y un secundario Marcar clase dada; la Brújula una sola vez, dentro de esa tarjeta o justo debajo, con el tip de Goma adentro en lugar de su tarjeta rosada aparte; las cuatro cifras del día; las herramientas de aula; la fila de niños; y nada más, porque lo demás vive en Grupo.
2. **Grupo (`PanelDocente.tsx`) responde "¿cómo va mi grupo y qué le gestiono?".** Bastan las ocho tarjetas, así que sobran los botones de debajo que las repiten (Mi día y buzón, Imprimir lista y Dar calcomanías, que ya está en Hoy) y el formulario completo de "Dejar una tarea", que debe abrirse desde la tarjeta Tareas. Agregar niños y Archivar el grupo van juntos al final en un bloque plegado "Ajustes del grupo". Las ocho tarjetas mezclan íconos planos con ilustraciones 3D, así que usa un solo estilo, el de las ilustraciones que ya existen en `tarjetas.ts`, sin crear imágenes nuevas.
3. **Cartillas o Planear (`Materiales.tsx`) muestra los mismos doce temas dos veces seguidas**, primero en "Plan de 3B" y luego en "Temas con láminas de la cartilla", y debajo el pensum entero con filtros. Propón una sola lista de temas con su estado (sin fecha, en curso, dado) y los filtros de materia, grado y periodo arriba, conservando "Armar mi planeación" como acción principal.
4. **Sala de juegos (`/docente/juegos`) carga los 107 juegos uno debajo del otro.** Debe abrir en "De mi clase actual", agrupar por tema con los grupos plegados y mostrar Proyectar y Dejar de tarea solo al tocar un juego, para que la lista sea corta.
5. **Más (`Adultos.tsx`, arreglo `DOCENTE`) repite accesos que ya existen**: Proyectar está en Hoy, Mi mes en Cartillas e Informe en Grupo. En celular, Más queda con Mi día y buzón, Biblioteca, Juegos, Ayuda y Cuenta (Salir va dentro de Cuenta). En computador el menú lateral puede seguir como está.
6. **Biblioteca (`Biblioteca.tsx`) como el estante del profe, en cinco partes (aprobado por Manuel):**
   1. *Qué enseñar*: el Pensum del año (transición a 5.°), donde cada tema abre sus materiales; sale el "Pensum de inglés de 3.° y DBA" aparte.
   2. *Con qué*: Recursos por tema como corazón (fichas, videos y canciones de Goma, minijuegos para proyectar y cuentos).
   3. *Cómo*: estrategias para cualquier materia con la ruta enactiva, icónica y simbólica, que reemplazan al Banco de actividades viejo (era solo de inglés). En el plan basta con la estructura y de dónde saldría el contenido; el contenido lo pone Manuel.
   4. *Por qué*: Fundamentación con las Referencias adentro.
   5. *Guardados*.
   "La historia" sale de la Biblioteca y "Calcomanías: qué reconocen" pasa a Ayuda.
7. **Un solo nombre para el premio.** En Hoy se lee "Estelas hoy" al lado de "Dar calcomanías" y "Calcomanía a varios"; en los paneles de adultos el nombre es **calcomanías** (las estelas son lo que el niño desbloquea en su juego), así que revisa los textos visibles.

## Fallas visuales que van en la misma ronda

- Por el efecto de cristal, el encabezado y la barra inferior dejan ver el texto de atrás al hacer scroll; súbeles la opacidad del fondo o el desenfoque lo necesario para que no se lea nada detrás, en todos los paneles de adultos.
- "Todo guardado" del encabezado se parte en dos renglones en algunos anchos, así que no debe partirse nunca (si no cabe, queda solo el ícono con su texto para lectores de pantalla).
- La burbuja flotante de Goma tapa la esquina de la tarjeta que tenga debajo; deja espacio al final del contenido o muévela para que nunca cubra un botón.
- Algunos botones se parten en tres renglones, como "Proyectar útiles escolares"; acorta el texto visible o deja el botón a lo ancho.

## Lo que no cambia

No toques Supabase, `datos.ts`, `cuenta.ts` ni `docente.ts`, no borres funciones (solo cambian de lugar) y no cambies rutas, para que los enlaces de Ayuda sigan sirviendo. Siguen la identidad aprobada, los toques de 56 px y la redacción fluida hablándole de "usted".

## Qué respondes ahora

Responde en Markdown, sin programar: para cada punto, qué archivos tocas, cómo queda a 390 px (de arriba abajo), cuánto mide aproximadamente Hoy y Grupo después del cambio (en pantallas de celular), adónde va cada botón que sale de su sitio y tus recomendaciones numeradas. Si algún punto te parece mala idea para el docente, dilo con su razón.
