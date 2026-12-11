# Encargo del panel docente, ronda 5: tanda 3 (primero el plan)

Lee primero `REGLAS.md` y `CONTEXTO.md` de la raíz, después de sincronizar con GitHub.

Las tandas 1 y 2 ya están publicadas en la plataforma, y muchas gracias por ellas. La tanda 3 trae tres funciones que guardan datos en la nube, así que esta vez **solo presentas el plan, sin programar**, y esperas el "aprobado".

## Lo que hay que construir

1. **Asistencia guardada.** "¿Quién faltó hoy?" de Hoy (que hoy vive solo en el aparato) se guarda además en la nube, de modo que el docente vea en el grupo un historial por día y un resumen por periodo (días con ausencia y con excusa por niño), y que si no hay señal se guarde en el aparato y suba sola al volver.
2. **Bitácora privada por niño (propuesta 19).** Desde la ficha del niño, "Anotar observación" con unas etiquetas cortas (por ejemplo Colabora, Mejoró, Necesita apoyo y Situación en casa) y una línea de texto; la bitácora solo la ve ese docente, nunca la familia, el coordinador ni el proyector, y al escribir la observación del informe de periodo aparece a un lado para consultarla.
3. **Notas del periodo para Web Colegios.** Una pantalla del grupo donde el docente escribe, por materia y periodo, la nota de cada niño (de 1.0 a 5.0) y una observación corta, con ayudas para ahorrar tiempo (la misma nota para varios, sugerencia a partir de las calcomanías y misiones del periodo que el docente siempre puede cambiar, y avance "18 de 28 listas"); al terminar puede **copiar la columna de notas** en el orden de la lista para pegarla en Web Colegios, imprimir la planilla y **publicar** las notas para que las familias las vean.

## La base de datos ya está lista (migración 024)

La migración `024` ya trae las tablas y funciones, así que **no inventes otras** y usa solo estas, con la función `rpc` y `leer` de `src/adultos/cuenta.ts`, como hace `src/adultos/tareas.ts`. Pon esas llamadas en un archivo nuevo, `src/adultos/registro.ts`, sin tocar `datos.ts`, `cuenta.ts` ni `docente.ts`:

- `guardar_asistencia(p_grupo uuid, p_fecha date, p_marcas jsonb)` con `[{"estudiante": "<id>", "estado": "presente" | "ausente" | "excusa"}]`; la fecha no puede ser futura y devuelve cuántas marcas guardó. Se lee con `leer('asistencia', 'select=estudiante_id,fecha,estado&grupo_id=eq.<id>&fecha=gte.<desde>')`.
- `guardar_notas(p_grupo uuid, p_periodo smallint, p_materia text, p_notas jsonb)` con `[{"estudiante": "<id>", "valor": 4.5, "observacion": "…"}]`; cambiar una nota ya publicada la deja sin publicar. `publicar_notas(p_grupo, p_periodo, p_materia default null, p_publicar default true)` publica o retira. Se lee de la tabla `notas_periodo` (`estudiante_id, periodo, materia, valor, observacion, publicada, actualizado_en`).
- `anotar_bitacora(p_estudiante uuid, p_texto text, p_etiqueta text default null)` devuelve el id; se lee de `bitacora_docente` (`estudiante_id, etiqueta, texto, creado_en`). Las notas de la bitácora no se editan ni se borran, porque en la plataforma nada se borra.
- Si la migración todavía no está aplicada, cada pantalla debe decirlo en una sola línea y seguir funcionando con lo que ya existe, igual que hoy pasa con las tareas.

## Qué respondes ahora

Responde en Markdown, sin programar: en qué pantallas y archivos va cada función, cómo se ve a 390 px, cuántos toques toma lo más frecuente (marcar ausentes, anotar en la bitácora y poner notas a 30 niños), cómo funciona sin internet, qué textos visibles nuevos habrá y tus recomendaciones numeradas. Si te falta un campo o una función en la base, dilo en el plan en vez de crearlo.
