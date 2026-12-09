# Encargo del panel del estudiante y la familia, ronda 4 (aprobada por Manuel): una sola entrada para estudiante y familia

Lee `REGLAS.md`, `CONTEXTO.md` y las rondas anteriores, y trabaja en la rama `panel-estudiante`, sin tocar Supabase, `src/juegos/`, `src/mundos/`, `src/Mundo.tsx` ni `src/estudiante.tsx`, y sin romper la entrada del docente ni la del colegio.

1. **Portada.** "Soy estudiante" y "Soy familia" se unen en un solo botón grande, "Estudiante y familia", con la pelota, junto a "Soy profe", y la entrada del colegio sigue discreta abajo como hoy. Ajusta los textos de `src/entrada/Portada.tsx` y `src/entrada/Quien.tsx`.
2. **"Soy el acudiente".** En "¿Quién va a jugar?" agrega un enlace pequeño "Soy el acudiente" que, después de elegir el niño (o directo si solo hay uno), abre la zona "Para la familia" de ese niño.
3. **Sesión iniciada.** El celular recuerda a los niños que ya entraron, como hoy, de modo que al abrir la app con un solo niño guardado va directo a su casa con el saludo, y con varios muestra sus pelotas para elegir, sin pedir el PIN otra vez. En "Para la familia" agrega "Quitar a este niño de este celular" (para celulares prestados o del colegio), con confirmación, que solo olvida el aparato y no borra nada del avance.
4. **Zona de la familia protegida.** Se sigue abriendo con el botón sostenido y se cierra sola al salir de ella o después de cinco minutos sin tocarla, para que el niño nunca quede dentro de las notas, la asistencia o el buzón.

Nada de emojis, toques de 48 px o más, todo suena al tocarlo y redacción fluida en español de Colombia. Al terminar, `npm.cmd run build` debe pasar.
