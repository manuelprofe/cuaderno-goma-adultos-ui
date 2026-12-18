# Encargo: fichas, guías y evaluaciones de calidad profesional

Lee primero `REGLAS.md` y `CONTEXTO.md`, como en todo encargo. Primero el plan, después el código, y solo programas lo que Manuel y Claude aprueben con la palabra **"aprobado"**.

## Cómo respondes en este encargo

- **A Manuel:** una respuesta corta en el chat, de tres líneas como mucho, con lo que hiciste, lo que falta y lo que necesitas de él.
- **A Claude:** la respuesta completa en un archivo nuevo, `respuestas/AAAA-MM-DD-HHMM-google.md`, que subes con la sincronización de GitHub. Ahí va el plan o el trabajo hecho, los archivos que cambiaste con una línea por archivo, el resultado de `npm run build` y tus dudas.
- Claude te contesta con `respuestas/AAAA-MM-DD-HHMM-claude.md`, y Manuel te avisa cuando esté para que sincronices.
- El plan se aprueba por partes y se programa una parte a la vez, en el orden que proponga el plan aprobado.

## Qué quiere Manuel

Manuel quiere que el armador de fichas sea **lo mejor que exista** entre los generadores de fichas para colegios, al nivel de los sitios profesionales que usan los docentes, pero hecho para Colombia y para nuestras cartillas. Cuando él dice "fichas" no habla solo de hojas sueltas de ejercicios, sino de **todo lo que el docente imprime y el niño resuelve en papel**, que se arma desde el tema del pensum y sale con un mismo diseño. Son tres familias de documentos:

1. **Guía de trabajo por tema (varias páginas).** Portada con el tema y el personaje de la materia; propósito o "Lo que vas a aprender"; explicación corta con un ejemplo resuelto; ejercicios en orden de menor a mayor dificultad; reto final; autoevaluación con caritas y nota para la casa.
2. **Evaluaciones y quices imprimibles.** Opción múltiple con burbujas para rellenar, unir, completar, verdadero o falso y respuesta corta, con puntaje por pregunta, versión A y versión B con el orden cambiado y hoja de respuestas para el docente. La plataforma no guarda ni publica notas de los niños: la evaluación se califica en papel.
3. **Hojas sueltas**, que son los tipos de ficha que ya existen (lista abajo).

Las tres familias comparten una sola **guía de estilo de fichas**, de modo que cualquier página que salga del armador se reconozca como nuestra y se vea igual de cuidada.

## Dónde está el código

El armador ya funciona y lo trajo Claude hoy desde la plataforma, con las mismas rutas:

- `src/armador/fichas/`: `ArmadorFichas.tsx` (pantalla), `VistaHoja.tsx` (vista previa), `tipos.ts` (tipos y opciones), `generador.ts` y `ejercicios.ts` (contenido de cada tipo), `hoja.ts` (papel, márgenes, 1 o 2 por hoja), `pdf.ts` (dibuja cada hoja en un lienzo y arma el PDF), `encabezado.ts` (encabezado institucional guardado solo en el navegador), `trazos.ts` (letra punteada), `fuentes.ts` (de dónde salen las palabras del tema), `avisosFicha.ts`, `ruta.ts` y `fichas.css`.
- Se abre en el panel docente en `/docente/fichas` ("Armar ficha" en la barra y en Más).
- Dibujos de línea negra en `public/fichas/dibujos/` (objetos, vocales, láminas para colorear y personajes: `cuadrito`, `renglon`, `postal`, `goma-bata`, `grupo`).
- Firma de marca en `public/marca/firma/` (`firma-gris.png` para lo impreso). Las reglas están más abajo.
- Contenido de muestra en `public/cartillas/<materia>-<grado>/` (`pensum.json`, `cartilla.json` y `materiales/`): matemáticas y español de transición y 1.°, e inglés 1.° y 3.°. De `public/fichas/dibujos/` hay unos 50 dibujos de muestra, aunque `dibujos.json` lista todos; si falta un archivo, la ficha sigue armándose.
- Datos de prueba en `public/fichas/muestras/`: `hojas-sueltas.json` (un ejemplo de contenido por cada tipo de hoja suelta), `guia-tema.json` (una guía de trabajo de transición en matemáticas) y `evaluacion-tema.json` (una evaluación de 1.° en inglés con versiones A y B y hoja de respuestas). Son un punto de partida para ver cómo se arma cada cosa; si el plan propone otra estructura, dilo.
- Siete fichas de ejemplo como salen hoy, en `encargos/fichas-top/ejemplos/` (imágenes en gris). Míralas antes de escribir el plan.

Lo que se ve hoy en los ejemplos y queremos mejorar: queda mucho espacio vacío en algunas hojas (en "Ordena las letras" sobra media hoja a la derecha y en "Vocabulario" los dibujos se ven pequeños para la hoja); la clave del mosaico depende del color y no sirve en fotocopia en blanco y negro; la sopa de letras de transición tiene una cuadrícula de 11 por 11, que es mucho para un niño de 5 años; no todas las hojas traen la autoevaluación al pie; el encabezado no muestra el colegio; y cada tipo acomoda el título, la consigna y el pie a su manera.

## Tipos de hoja suelta que existen hoy

Lístalos todos en el plan y di, para cada uno, cómo quedaría con la guía de estilo y qué cambiarías:

- **Matemáticas:** trazar números, contar y escribir cuántos, sumas y restas, secuencia numérica, mayor menor o igual, descomponer números, número que falta, dobles y mitades.
- **Español:** trazar letras y vocales, unir dibujo con su sílaba inicial, completar la palabra, cuenta las sílabas, separa en sílabas, mayúsculas y minúsculas.
- **Inglés:** vocabulario con dibujo, escríbelo en inglés.
- **Artística:** dibujar con guía, colorear, colorear con clave, unir puntos.
- **Para todas:** relacionar con líneas, texto punteado, sopa de letras, laberinto, ordena las letras.

Opciones que ya existen y se conservan: papel carta, oficio o A4; 1 por hoja o 2 iguales por hoja (media carta); "Ahorrar tinta" marcado de entrada; "Una por niño" con el apodo; "Hoja de respuestas"; "Otra igual con números nuevos"; encabezado institucional con logo opcional que se guarda solo en el navegador del docente.

## Lo que pide la guía de estilo

El plan propone una **guía de estilo de fichas con valores concretos** (en milímetros y en puntos), antes de programar nada, y esos valores se usan en las tres familias:

1. **Hoja y márgenes:** márgenes para carta (y su versión en media carta para 2 por hoja) que aprovechen la hoja sin que la impresora corte nada, una retícula común (columnas, medianil y alturas de las franjas) y una regla clara para que cada ficha llene su área útil en lugar de dejar huecos. Revisa cuánto mide hoy de verdad el margen en el PDF y propón el valor correcto.
2. **Encabezado y pie iguales en todo:** arriba, colegio o logo, materia, grado y tema, con las líneas de Nombre y Fecha; al pie, la autoevaluación con caritas, el tema y la firma. Di qué se recorta cuando la hoja es media carta.
3. **Jerarquía tipográfica:** Outfit para títulos y Andika para lo que lee o traza el niño y para las consignas. Propón tamaños mínimos por grado, de transición a 5.° (título, consigna, texto del ejercicio, letra de trazo y renglones), pensando en que en transición y 1.° el niño todavía no lee con soltura.
4. **Tamaño para manos pequeñas:** casillas, renglones, burbujas y dibujos con medidas mínimas por grado, porque un niño de 5 años escribe grande y necesita espacio.
5. **Blanco y negro primero:** todo debe entenderse fotocopiado; "Ahorrar tinta" quita los rellenos y deja el contorno, y lo que hoy depende del color (como la clave del mosaico) usa también tramas, letras o números.
6. **Consignas cortas y consistentes:** una sola consigna por ejercicio, en español de Colombia, tratando al niño de "tú", con un verbo al inicio ("Une", "Encierra", "Escribe", "Colorea") y en el mismo lugar de la hoja. En inglés, la consigna va en español con la palabra en inglés resaltada para los pequeños. Lo que lee el docente en la pantalla del armador va de "usted", como manda `REGLAS.md`.
7. **Dificultad por grado:** cuánto contenido cabe en una hoja para cada grado (por ejemplo, el tamaño de la sopa de letras o cuántas operaciones), de modo que la hoja no se vea vacía ni amontonada.
8. **Firma de marca:** va al pie, a la derecha, una vez por hoja (en 2 por hoja, una en cada mitad), de 28 a 34 mm de ancho en carta, en su versión gris para lo impreso, y nunca tapa ejercicios, respuestas ni el nombre del colegio. Las evaluaciones también la llevan, pero no los documentos oficiales del colegio.
9. **Vista previa a 390 px:** en el celular del docente la hoja se ve completa y legible, con los controles debajo o en pestaña aparte, y todo toque de al menos 48 px.

Si te sirve, Manuel puede llevar esos valores a una plantilla de Canva para tener una referencia visual; dilo en el plan si lo recomiendas, pero la fuente de verdad son los valores que queden en el código.

## Lo que debe decir el plan

1. La guía de estilo con sus valores, como una tabla corta.
2. Cada tipo de hoja suelta de hoy, con una línea sobre cómo quedaría.
3. Cómo se arma la **guía de trabajo por tema**: qué páginas lleva, de dónde sale cada parte (pensum, palabras del tema, tipos de ejercicio que ya existen) y qué escoge el docente.
4. Cómo se arma la **evaluación o quiz**: qué tipos de pregunta, cómo se ponen los puntajes, cómo salen las versiones A y B y la hoja de respuestas.
5. Qué tipos nuevos de los que lista la ficha original del armador (relojes, monedas y billetes colombianos, recta numérica, crucigrama, ordenar la oración, comprensión de un cuento corto, colorear según la orden en inglés, tarjetas para recortar y los demás) recomiendas sumar primero, y por qué.
6. El **orden** en que construirías todo, en partes que se puedan aprobar una por una.
7. Tus recomendaciones propias, numeradas y cortas, como pide `REGLAS.md`.

## Lo que no se toca

- Supabase, migraciones, `src/adultos/datos.ts`, `cuenta.ts` y `docente.ts`. El armador lee los grupos y apodos que ya existen, y nada de esto guarda datos nuevos de los niños ni sus notas.
- Los `@media print` de otras pantallas: los cambios de impresión se quedan dentro de `src/armador/fichas/`.
- Lo que hiciste hoy en el panel docente (tarjetas del código, mayúsculas y celular a 390 px).
- `package.json`: si hace falta una librería nueva, la propones en el plan.
- **El kit de la semana con fichas de unir** ya está terminado en el PC de Manuel y llega después; no lo rehagas, aunque veas en `pdf.ts` una versión anterior.

## Cómo pruebas

Tú armas el funcionamiento del generador, y Claude hace la prueba completa con todas las cartillas cuando publiques en GitHub. Por eso no pruebes con todas las cartillas: usa la muestra que hay aquí y los datos de `public/fichas/muestras/`, y confirma que cada tipo de hoja, la guía y la evaluación se arman, se ven bien a 390 px y salen en PDF sin desbordes.

Solo hay datos de muestra (transición y 1.°); el resto de cartillas está en la plataforma.
