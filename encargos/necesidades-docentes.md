# Encargo del docente y el coordinador: lo que falta para la práctica colombiana (primero el plan)

Lee este archivo con `REGLAS.md` y `CONTEXTO.md` después de sincronizar con GitHub, y responde primero con tu plan y tus recomendaciones; programas solo cuando Manuel y Claude digan «aprobado». La ficha completa está en la plataforma (`docs/fichas/necesidades-docentes-colombia.md`), y su resumen va abajo.

## Qué construir, en este orden
1. **Escala nacional junto a la nota (sin tocar Supabase).** En Notas, junto a cada nota de 1,0 a 5,0, el desempeño del Decreto 1290: Superior 4,6 a 5,0, Alto 4,0 a 4,5, Básico 3,0 a 3,9 y Bajo 1,0 a 2,9, con rangos por defecto que el coordinador pueda ajustar solo en la pantalla (la persistencia la hace Claude después).
2. **Informe descriptivo de transición.** Variante narrativa del informe de periodo por seis dimensiones (cognitiva, comunicativa, corporal, socioafectiva, estética y ética), con frases base elegibles y un campo libre, en media carta imprimible.
3. **Multigrado.** Un grupo con dos o más grados muestra en Hoy y Planear los temas de cada grado en secciones plegables dentro de la misma clase; asistencia y notas siguen por niño.
4. **Refuerzo y recuperación por niño** y **ajustes razonables (PIAR)**: diseña solo las pantallas y los estados con datos de ejemplo en el propio componente, y anota en el plan las tablas que necesitas para que Claude escriba la migración 025. Del PIAR solo se guarda la barrera en una frase y el apoyo aplicado, nunca diagnósticos; se oculta al proyectar y no sale en el informe de familia.
5. **Aviso de guardado sin internet** («guardado en este celular, falta subir») en Asistencia y Notas, solo la interfaz.

## Límites
Mismos de `REGLAS.md`: no toques `datos.ts`, `cuenta.ts`, `docente.ts`, Supabase ni la estructura de `src/`; tratamiento de «usted», redacción fluida, 390 px, botones de 56 px, Phosphor dos tonos y nada de rankings. Entrega en un commit por punto, con `npx tsc --noEmit` y `npm run build` en verde y una línea por archivo cambiado.

## Añadido el 14 dic (aprobado por Manuel)
6. **Imprimir la lista a un toque en Hoy.** La ronda 6 quitó de Hoy el botón de imprimir la lista del grupo y Manuel pidió que vuelva, como acción secundaria discreta de la tarjeta de la próxima clase, sin recargar la pantalla ni duplicar el que ya existe dentro de Tarjetas.
