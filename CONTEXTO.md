# Contexto del proyecto: El Cuaderno de Goma

Este archivo existe para que Manuel, Claude y AI Studio hablemos el mismo idioma.

## Qué es

El Cuaderno de Goma es una plataforma web de **cartillas digitales** para colegios de Colombia, desde **transición hasta 5.°**, que reúne en un solo lugar los materiales de clase, las planeaciones, las guías, los juegos de los niños y el seguimiento del avance de los niños, los docentes y el colegio. Las materias son **matemáticas** (la más importante), **español**, **inglés** y **artística**, y cada grado tiene su cartilla por materia.

## Para quién

| Rol | Quién es | Qué hace en la plataforma |
| --- | --- | --- |
| Docente | Profesor de aula | Ve el panel "Hoy", planea por tema, proyecta juegos y láminas, entrega calcomanías, deja tareas, sigue el avance de su grupo e imprime informes |
| Coordinador | Directivo del colegio (en código, `colegio`) | Ve uso y avance por grado y grupo, recibe planeaciones y administra docentes y grupos |
| Administrador | Manuel (en código, `dueño` o `plataforma`) | Crea colegios y publica cartillas |
| Familia | Acudiente del niño | Ve el avance y usa "Mi día" y el buzón |
| Niño | De 5 a 10 años | Juega las misiones (eso no se toca en este repositorio) |

La jerarquía de datos es **colegio → docentes → grupos → niños**, y nada se borra: los colegios se desactivan y los grupos y niños se archivan.

## Dos estilos

Los paneles de adultos (docente, coordinador, administrador y familia) son serios, profesionales y elegantes, mientras que la parte del niño es infantil, cómoda y alegre; este repositorio trabaja solo la parte de adultos.

## Personajes

**Goma** es la guía (un borrador con su rosita que acompaña al docente con tips y ayuda), **Cuadrito** es el profe de matemáticas, **Renglón** el de español y **Postal** el de inglés; los niños tienen como avatar una **pelota que rebota**, que cada uno elige y decora.

## Año escolar

El año tiene **4 periodos** (calendario A por defecto, hasta que el colegio dé sus fechas), y cada periodo abre un mapa y unos juegos nuevos con más dificultad.

## Reconocimiento

El niño gana **calcomanías** por conductas, no solo por aciertos (participar, completar, pronunciar, colaborar, corregir y autoevaluarse); nunca se le quitan, nunca hay pantallas de "perdiste" y todo material de clase se puede imprimir.

## Cómo se reparte el trabajo

1. **Manuel** muestra la idea y decide.
2. **Claude** le da a Manuel el encargo en Markdown para AI Studio.
3. **AI Studio** responde con su plan y sus recomendaciones, se pule entre los tres y, ya aprobado, lo programa y lo sube a este repositorio.
4. **Claude** revisa cada commit, lo une a la plataforma (`manuelprofe/plataforma-cartillas`), lo prueba a 390 px y lo publica con permiso de Manuel.

## Glosario

- **Panel Hoy**: la pantalla de inicio del docente con la clase del día y atajos.
- **Brújula del profe**: guía de ritmo de clase, atajos y agenda del día.
- **Proyectar**: modo para mostrar juegos y láminas en el tablero del salón, con una **cortina** que oculta los datos de los niños.
- **Planear**: los temas del pensum con su guía, clases, láminas y fichas.
- **Biblioteca**: materiales de cada cartilla para descargar o imprimir.
- **Sala de juegos**: los juegos que el docente puede abrir o armar con su grupo.
- **Tarjetas**: las tarjetas de acceso con QR y PIN que se imprimen para cada niño.
- **Mi día y buzón**: lo que la familia comparte con el docente.
- **Cartilla**: el paquete de contenido de una materia y un grado, separado del código de los juegos.
