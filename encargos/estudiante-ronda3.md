# Encargo del panel del estudiante y la familia, ronda 3 (aprobada por Manuel, prográmala una mejora a la vez)

Lee REGLAS.md, CONTEXTO.md y las rondas anteriores. Haz estas 8 mejoras en orden, con build y commit después de cada una, sin tocar Supabase (lo que necesite datos usa src/familia/datosFamilia.ts con respaldo de ejemplo).

1. Saludo de regreso: al abrir la casa, Goma dice en voz alta el apodo del niño y lo que le toca hoy ("Hola, Sofía, te espera una tarea de sumas"), y la tarjeta que toca brilla suave (respeta prefers-reduced-motion).
2. Tarea del día arriba: si hay tarea pendiente, una tarjeta grande sobre la cuadrícula que suena al tocarla y abre la tarea con el puente.
3. Seguir donde quedé: la tarjeta Jugar abre la última misión que el niño dejó a medias (con el progreso local), y si no hay ninguna, el juego principal.
4. Su propia pelota: el saludo muestra la pelota del niño con el color y diseño que eligió (src/Pelota.tsx y src/pelotas.ts), sin accesorios, con su "bum" al tocarla.
5. Calcomanía nueva con fiesta: la primera vez que entra después de ganar una calcomanía, Mis logros la muestra con una pequeña fiesta y sonido; se recuerda en localStorage (cuaderno.nino.<id>.calcomaniasVistas).
6. Mi semana para la familia: en "Para la familia", una pestaña o bloque con lunes a viernes de esta semana: asistencia, tareas hechas y novedades, en una sola pantalla.
7. Tareas para imprimir: en cada tarea juego, un botón "Imprimir" (en Para la familia) que saca la tarea como hoja de cuaderno con @media print, para niños sin celular en casa.
8. Funciona sin internet: la casa, Mi día y las tareas ya cargadas abren sin señal usando lo último guardado en localStorage (cuaderno.familia.cache.*), con un aviso suave "Sin internet: viendo lo último guardado", y lo que el niño juegue queda en cola y se envía al volver la conexión. Las notificaciones en el celular no se hacen en esta ronda.
