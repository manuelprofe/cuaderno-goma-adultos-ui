# Encargo del panel del estudiante y la familia, ronda 2 (aprobada por Manuel, prográmala)

Lee `REGLAS.md`, `CONTEXTO.md`, `encargos/estudiante.md` y tu plan `encargos/estudiante-plan.md`, y trabaja en la rama `panel-estudiante`. Manuel aprobó tu plan y tus 5 recomendaciones, y pidió dejar todo listo para que el niño llegue a los juegos desde su casa, así que esta ronda se programa sin volver a presentar plan.

Claude ya corrigió el chat del grupo: los mensajes salen como "El docente", "Ustedes" o "Una familia" y nunca con el apodo de otro niño, de modo que eso no se toca.

## 0. "Soy estudiante" lleva a la casa del niño (pedido de Manuel)

Hoy, en la portada (`src/entrada/Portada.tsx` y `src/entrada/Quien.tsx`), "Soy estudiante" lleva directo al juego, y Manuel pidió que el juego quede dentro de la interfaz del estudiante: al tocar "Soy estudiante", y después de que el niño elige su perfil o entra con su tarjeta y PIN como hoy, debe llegar a su casa (`/familia`, la cuadrícula de `CasaEstudiante.tsx`), y desde ahí la tarjeta Jugar abre el juego. Lo mismo al volver de una misión o del juego: el botón de salir regresa a la casa del niño, no a la portada. "Soy familia" sigue entrando a la misma casa, y la descripción de "Soy estudiante" en la portada cambia a algo como "Tu casa: juegos, tareas y logros". No rompas la entrada del docente ni la del colegio.

## 1. Puente a los juegos (`src/familia/puenteJuegos.ts`, archivo nuevo)

El juego principal del niño es el juego 3D (repo `juegos-cuaderno-de-goma`), que todavía no vive dentro de la plataforma, por eso el puente debe funcionar hoy con los juegos actuales y cambiar al 3D con una sola constante.

- Exporta `URL_JUEGO_3D: string | null = null` (cuando la plataforma lo publique será `/juego3d/`).
- Exporta `abrirJuegoPrincipal(nino)`: si `URL_JUEGO_3D` existe, navega a `${URL_JUEGO_3D}?nino=<id>` (solo el id interno, nunca el apodo); si no, hace lo de hoy (`onJugar` de `App.tsx`).
- Exporta `abrirTareaJuego(tarea, nino)`: si la tarea trae `misionId`, abre esa misión como hoy; si trae `motor` e `items` y hay `URL_JUEGO_3D`, navega a `${URL_JUEGO_3D}?nino=<id>&tarea=<id-tarea>` (los ítems no van en la URL: el juego 3D los pide por `mis_tareas_juego`); si no hay juego 3D todavía, abre la vista "Muy pronto" de la tarea con voz de Goma, sin errores ni pantallas vacías.
- Usa el puente en `CasaEstudiante.tsx` (tarjeta Jugar), en `VistaTareas.tsx` (Jugar tarea y Volver a jugar) y en `App.tsx`, sin duplicar lógica.
- Respeta la vista previa (`?vista-previa=1`) y `JUEGOS_PUBLICOS` de `src/entrada/Quien.tsx`: si los juegos están cerrados, al tocar Jugar suena y aparece el aviso con Goma que ya existe.

## 2. Regreso del juego con sello (recomendación 2)

Cuando el juego vuelva a `/familia?tarea-hecha=<id>`, la casa del niño suena `fiesta`, Goma dice en voz alta que la tarea quedó hecha, la tarjeta Tareas muestra el sello y el parámetro se limpia de la URL.

## 3. Adaptador de datos (recomendación 5, `src/familia/datosFamilia.ts`, archivo nuevo)

Un solo módulo que exponga las funciones que usan las vistas: `asistencia`, `avisarAusencia`, `notas`, `tareasJuego`, `guardarResultadoTarea`, `chat`, `aceptarNormasChat` y `enviarChat`. Cada una llama por `rpc` (el mismo mecanismo de `src/nube.ts`) a estas funciones de la migración 024, con estos nombres exactos: `asistencia_familia(p_estudiante, p_desde, p_hasta)`, `avisar_ausencia(p_estudiante, p_fecha, p_motivo)`, `notas_familia(p_estudiante)`, `mis_tareas_juego(p_estudiante)`, `guardar_resultado_tarea(p_estudiante, p_tarea, p_aciertos, p_total)`, `chat_familia(p_estudiante, p_antes)`, `chat_aceptar_normas(p_estudiante)` y `chat_enviar_familia(p_estudiante, p_mensaje)`. Si no hay nube, si el niño es invitado o si la función todavía no existe en Supabase (error de función inexistente), devuelve los datos de `datosEjemplo.ts`, de modo que nada se rompa antes de aplicar la 024. Las vistas dejan de importar `datosEjemplo.ts` directamente. Agrega en el chat el paso de aceptar las normas antes de escribir (texto corto: respeto, nada de datos de otros niños, nada de fotos), porque la 024 lo exige.

## 4. Recomendaciones 1, 3 y 4

- **1.** Modo "toco para oír, vuelvo a tocar para entrar", apagado por defecto, que la familia activa en "Para la familia" y queda en `localStorage` (`cuaderno.familia.dobleToque`).
- **3.** Selector de periodo 1 a 4 en Asistencia y Notas, con botones de 56 px.
- **4.** Botón "Entendido" en los anuncios del docente en el chat, guardado por ahora en `localStorage` (`cuaderno.familia.entendido.<id>`); anótalo en el plan como función futura para el docente.

## Al terminar

1. `npm.cmd run build` debe pasar.
2. Commit en `panel-estudiante` con el mensaje "Panel del estudiante, ronda 2: puente a los juegos, regreso con sello, adaptador de datos y recomendaciones 1, 3 y 4", y `git push origin panel-estudiante`.
3. Lista los archivos que cambiaste, con una línea por archivo.

## 5. El grado no se vuelve a preguntar (aprobado por Manuel)

Como el docente crea el perfil del niño dentro de un grupo, el grado ya se sabe por la cartilla del grupo, así que el niño que entra con su perfil o con tarjeta y PIN nunca ve una pregunta de grado ni de cartilla, y la pantalla de escoger grado (`escoger`) queda solo para el invitado sin tarjeta y para la vista previa. El puente a los juegos pasa también `grado=<n>` (0 = transición) en la URL del juego 3D, junto a `nino`, para que el juego cargue ese grado directamente.
