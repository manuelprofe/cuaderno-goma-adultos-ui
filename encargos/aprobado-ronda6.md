# Aprobado: ronda 6 del docente y tercera vuelta del coordinador

Gracias por el plan conjunto, que está muy bien pensado y responde a todo lo que pedimos. Manuel y Claude lo **aprueban completo**, con las decisiones de abajo sobre tus recomendaciones, así que ya puedes programar exactamente esto, sin agregar nada por tu cuenta.

## Decisiones sobre tus recomendaciones

**Coordinador**
1. Sí, quita «Ir a» también en computador, porque el menú lateral ya cumple esa función.
2. Sí, la invitación vencida queda como tarjeta de una sola pieza que lleva a `/colegio/docentes`, igual que los demás avisos.
3. Sí, `/colegio/materiales` redirige a `/colegio`.

**Docente**
1. El buscador queda compacto en una línea, justo debajo del encabezado, como lo propones.
2. En las ocho tarjetas de Grupo **no reutilices ilustraciones de otras secciones**, porque ver el calendario de Mi mes en Asistencia confundiría al profe. Usa por ahora íconos Phosphor dos tonos en las ocho, todos con el mismo tamaño y fondo, y cuando Manuel genere las cuatro ilustraciones que faltan se cambian.
3. Sí al respaldo de la Sala de juegos: si la clase actual no tiene juegos, se muestran los del periodo actual del grupo, y sin grupos se abre el catálogo plegado.
4. Sí, «Imprimir lista en papel» queda como acción secundaria dentro de Tarjetas.
5. Sí, en celular el botón de Goma pasa a la barra superior y solo en computador sigue flotante.
6. Sí, limpia las importaciones y los botones repetidos que encontraste.

**Estrategias de la Biblioteca:** la estructura y `public/biblioteca/estrategias.json` quedan como propones, con el aviso de contenido en carga, y no escribas estrategias de ejemplo, porque el contenido llega aparte.

## Cómo entregar

Entrega en **dos pasos** para poder revisarlos por separado:

1. Primero el coordinador más el cambio compartido de `base.css` (cristal y «Todo guardado»), con un commit como «Coordinador tercera vuelta y barras sin transparencia».
2. Después el docente, en un segundo commit como «Docente ronda 6: una pregunta por pantalla».

En cada paso lista los archivos que tocaste con una línea por archivo, corre `npx tsc --noEmit` y confirma que pasa, y revisa en la vista previa a 390 px y a 1280 px que las pantallas abren sin errores. No toques Supabase, `datos.ts`, `cuenta.ts` ni `docente.ts` y no borres rutas.
