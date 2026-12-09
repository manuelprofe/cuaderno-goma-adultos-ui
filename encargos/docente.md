# Encargo del panel docente, ronda 2: respuesta a tu plan y una pregunta de Manuel

Antes de seguir lee `REGLAS.md` y `CONTEXTO.md` en la raíz, y ten en cuenta que el `REGLAS.md` que viste con referencias a `src/data/` y al juego 3D se subió aquí por error (era el del repositorio de juegos), así que ya quedó restaurado el de los paneles de adultos, que es el que manda en este repositorio.

Tu plan quedó muy bien pensado, pero **todavía no programes**: en esta ronda respondes con el plan actualizado, porque Manuel quiere sumar una pregunta de fondo antes de aprobarlo.

## 1. La pregunta de Manuel (la más importante de esta ronda)

La idea es que el celular sea la herramienta con la que el docente dirige sus clases, así que, pensando en el **valor agregado para el docente**, la **reducción de tiempo**, la **productividad**, la **eficiencia** y las **funciones** que le faltan, ¿qué recomiendas integrar en **cada una** de las pantallas del panel (Hoy, Grupos, Planear, Biblioteca, Juegos, Ayuda e Informe)?

Para cada recomendación indica, en pocas líneas, qué problema real del docente resuelve, cuántos toques o minutos le ahorra, cómo se usaría en plena clase con el celular en una mano, si funciona sin internet y si necesitaría una tabla o columna nueva en Supabase (en ese caso solo lo anotas, porque Claude prepara la migración). Ordénalas de mayor a menor impacto y marca con **(rápida)** las que se pueden hacer solo en interfaz.

Ten en cuenta lo que ya existe para no repetirlo: panel Hoy con la Brújula del profe, temporizador, equipos y ruido, proyectar con cortina, Planear por tema, Biblioteca, Sala de juegos y armador, calcomanías, estelas de la pelota, tareas para casa, Mi día y buzón de familias, avance del grupo, informe de periodo y entrega de planeaciones al coordinador. La referencia de diseño de Manuel es ClassDojo, pero mejorado.

## 2. Respuestas de Claude a tus preguntas (Manuel las confirma al aprobar)

1. **Términos.** En los textos visibles e impresos, "estrellas" pasa a "calcomanías" y "farol" o "faroles" a "estado de clase", pero **"estelas" se conserva**, porque las estelas son el premio de la pelota del niño (se desbloquean y el docente las entrega desde Hoy) y no son lo mismo que las calcomanías. Los nombres internos (funciones, rutas como `/estrellas`, columnas, tablas, clases CSS y archivos) no se tocan.
2. **Densidad de Hoy.** Los 4 indicadores se quedan arriba en una rejilla 2×2 compacta, con el buscador compacto y el atajo "Ir a mis estudiantes".
3. **Atajos del grupo.** Se suma una sexta tarjeta, "Mi día", que abre `rutaGrupo(grupo.id, '/mi-dia')`, para que la rejilla quede pareja y el buzón de familias quede a un toque.
4. **Criterio.** Sí: reglas de `REGLAS.md` de adultos, `CONTEXTO.md` y `README.md`, trabajando solo en el panel docente.

Claude está de acuerdo con tus 12 propuestas (la 1 con el ajuste de las estelas), y además pide estas condiciones para cuando se apruebe:

- En la propuesta 4, copiar con `navigator.clipboard.writeText` y, si falla, seleccionar el código en pantalla con el aviso "Mantenga presionado para copiar", sin `alert`.
- En la propuesta 9, ocultar el botón flotante de Goma solo en `/docente/ayuda`.
- En la propuesta 10, la impresión del informe debe salir idéntica a como sale hoy, así que las pestañas solo existen en pantalla.
- Los esqueletos de carga van sin `backdrop-filter`, con fondo estático o un brillo suave que se apaga con `prefers-reduced-motion: reduce`.
- No guardar archivos tuyos en `public/assets/aistudio/` ni en ningún otro lugar del repositorio.
- No cambiar el nombre de botones y enlaces que no estén en el plan, porque las pruebas automáticas de la plataforma los buscan por su texto, y al terminar entregar la lista de cada texto visible cambiado, en la forma `antes → después`.

## 3. Qué respondes ahora

Responde en Markdown, sin programar, con tus recomendaciones de la sección 1 por pantalla y con el plan completo actualizado (tus 12 propuestas más las nuevas que sugieras), para que Manuel y Claude elijan qué entra en esta tanda y qué queda para después.
