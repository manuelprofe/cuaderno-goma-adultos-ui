# Contexto del proyecto: El Cuaderno de Goma (juegos del niño)

Este archivo existe para que Manuel, Claude y AI Studio hablemos el mismo idioma.

## Qué es

El Cuaderno de Goma es una plataforma web de **cartillas digitales** para colegios de Colombia, desde **transición
hasta 5.°**, con materiales de clase, planeaciones, juegos de los niños y seguimiento del avance. Las materias son
**matemáticas** (la más importante), **español**, **inglés** y **artística**. Este repositorio es el **juego 3D
principal del niño** (decisión de Manuel del 9 dic): una plaza con un mundo por materia, donde los vecinos encargan
misiones sacadas del pensum de cada grado, y cada misión abre un minijuego.

## Para quién

Niños de 5 a 10 años, muchos todavía sin leer, que juegan en el celular del profe proyectado en el salón o en un
Android barato de la familia, a veces sin buena conexión.

## Mundo e historia

Un cuaderno escolar que cobra vida en paisajes de Norte de Santander. Cada zona empieza dibujada a lápiz y se llena
de color cuando el niño ayuda a los vecinos, y los diálogos cuidan la naturaleza (el agua del páramo, los
frailejones, el río). La historia más amplia se escribirá después; por ahora no se inventan tramas nuevas sin plan
aprobado.

## Año escolar

El año tiene **4 periodos**, y cada periodo abre un paisaje y misiones con más dificultad: escuela, valle del río,
bosque de montaña y páramo de Santurbán.

## Minijuegos

Los minijuegos dejan de ser ventanas planas y pasan a escenas 3D en primera o tercera persona que enganchen: lanzar la
pelota para atrapar sílabas, avioncito de papel que pasa por aros con respuestas, carrera por carriles, bolos, pesca
en el río, linterna en el bosque, canasta de sílabas, balsa y bloques para pensar. Los nuevos se hacen primero en el
repositorio `minijuegos-cuaderno-de-goma` y luego se integran aquí con el mismo contrato.

## Cómo se reparte el trabajo

1. **Manuel** muestra la idea y decide.
2. **Claude** le da a Manuel el encargo en Markdown para AI Studio.
3. **AI Studio** responde con su plan y sus recomendaciones, se pule entre los tres y, ya aprobado, lo programa y lo
   sube a este repositorio.
4. **Claude** revisa cada commit, lo adapta a la plataforma (`manuelprofe/plataforma-cartillas`), lo prueba a 390 px
   y lo publica con permiso de Manuel. **Blender** pule después los modelos 3D (archivos `.glb` livianos).

## Glosario

- **Plaza**: el centro desde donde se entra a los mundos de cada materia.
- **Vecinos**: personajes del pueblo que encargan misiones.
- **Misión**: un reto corto de 3 a 5 minutos que abre un minijuego con datos del pensum.
- **Armario**: donde el niño decora su pelota.
- **Calcomanía**: el premio por conductas, que nunca se quita.
- **Modo liviano**: menos efectos para que el juego corra en celulares baratos.
