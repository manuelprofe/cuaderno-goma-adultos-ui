# Encargo para AI Studio: panel del estudiante y la familia, ronda 1 (solo plan)

Lee este archivo completo junto con `REGLAS.md` y `CONTEXTO.md`, y en esta ronda **no programes nada**: responde solo con tu plan en Markdown y tus recomendaciones numeradas, porque Manuel y Claude lo pulen y tú programas únicamente cuando Manuel diga "aprobado".

## Excepción a las reglas de este repositorio

`REGLAS.md` dice que aquí solo se trabaja lo de adultos, pero este encargo es la excepción aprobada por Manuel: el panel del estudiante y la familia es **uno solo**, lo miran juntos el niño y su acudiente en el mismo celular, y por eso tiene el **aspecto del niño** (letra Andika también en títulos, colores alegres sobre el fondo crema, íconos grandes, sin texto obligatorio), mientras que la parte "Para la familia" usa el estilo sobrio de adultos. Sigue prohibido tocar los juegos y mundos del niño (`src/juegos/`, `src/mundos/`, `src/Mundo.tsx`, `src/estudiante.tsx`), que viven en otro repositorio, y desde aquí solo se enlazan.

## Qué es

Una casa del niño que reúne lo que él y su familia necesitan del colegio. La ficha aprobada está en la plataforma (`docs/fichas/panel-estudiante-familia.md`), y lo esencial es esto:

- **Entrada:** tarjetas en cuadrícula con ilustración o ícono grande y una palabra corta, como miniaturas de videos, donde cada tarjeta **dice su nombre en voz alta al tocarla** (usa lo que ya existe en `src/audio.ts`) y la pelota del niño, sin accesorios, rebota arriba como saludo.
- **Tarjetas del niño:** Jugar (enlaza al juego principal), Tareas (las tareas juego de la profe, con fecha y sello de "hecha"), Mis logros (calcomanías, estelas y la pelota), Mi día (horario, uniforme y novedades, reutilizando `src/familia/VistaMiDiaBuzon.tsx`), Lo que aprendo (el pensum del periodo contado al niño, con lo practicado marcado) y Videos (capítulos de la serie por tema, que por ahora puede quedar como tarjeta "Muy pronto").
- **Tarjeta "Para la familia":** se abre manteniendo presionado el botón, igual que el `BotonSostenido` que ya usa `src/entrada/Quien.tsx`, y adentro están Progreso (el resumen de `src/Familia.tsx`, que se conserva), Asistencia (días que fue y faltó en el periodo, con un botón "Avisar que hoy no va"), Notas (por materia, solo cuando la profe las publica) y el Buzón (el canal privado con la profe que ya existe, más el chat del grupo, que la profe puede poner en modo anuncios para que solo ella escriba).

## Lo que no hace

No muestra datos de otros niños ni compara a un niño con otro, no hay rankings, puntajes ni estrellas, nunca aparece "perdiste", al niño no se le muestran notas ni faltas, el niño no usa el chat ni el buzón, nadie envía fotos ni archivos, y no se guardan grabaciones de voz.

## Datos

No toques Supabase ni las funciones de datos existentes. Para lo que aún no tiene tabla (asistencia, notas, contenido de la tarea juego y chat del grupo), Claude prepara la migración 024, así que en tu plan **propón las funciones que necesitas** con su nombre, lo que reciben y lo que devuelven (por ejemplo `asistencia_periodo(p_estudiante)`), y mientras tanto programa contra datos de ejemplo en un archivo aparte, fácil de cambiar. Una tarea juego llega como `{"motor": "recta", "items": ["3+4", "8-2"]}`, y el motor que la juega vendrá de los minijuegos 3D, de modo que aquí solo se muestra la tarjeta de la tarea y se lanza el juego con un enlace.

## Lo que debe traer tu plan

1. Las pantallas que propones, cómo se ven a 390 px y a 1280 px, y qué archivos nuevos crearías (dentro de `src/familia/`, sin mover ni renombrar los existentes).
2. Cómo se integra con la entrada actual (`Quien.tsx`, `App.tsx` y la ruta `/familia`) sin romper lo que ya funciona.
3. Las funciones de datos que necesitas para la migración 024.
4. Cómo garantizas que todo suene, que nada exija leer y que la primera carga siga liviana en un celular barato.
5. Tus recomendaciones numeradas y cortas, para aprobarlas o descartarlas una por una.
