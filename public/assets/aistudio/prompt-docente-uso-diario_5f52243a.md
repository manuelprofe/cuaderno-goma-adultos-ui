# Prompt para Google AI Studio: panel Docente sin fricción (repo cuaderno-goma-adultos-ui)

Copia todo lo que está debajo de la línea y pégalo en AI Studio con el repositorio `cuaderno-goma-adultos-ui` importado.

---

Vamos a mejorar el panel Docente (`/docente`) de El Cuaderno de Goma en una fase enfocada en el uso diario sin fricción, de modo que el profe abra la plataforma en el celular, encuentre lo que necesita en pocos toques y nunca se tope con una pantalla vacía o un callejón sin salida. Lee primero el `README.md` del repositorio y respeta sus reglas.

## Reglas que no se negocian

- Respeta la identidad visual aprobada de adultos, que ya está en el código: letras Outfit (títulos y textos del profe) y Andika (lo que leen los niños), íconos Phosphor a dos tonos mediante el componente `Icono` existente, fondo crema, el verde del colegio y el efecto cristal que ya usan las tarjetas. Nada de colores, fuentes ni estilos nuevos inventados: usa las variables de `src/tokens.css` y las clases de `src/adultos/base.css`.
- Los objetos de toque miden lo que dice `var(--toque)` (56 px), y todo se ve bien a 390 px de ancho, que es la pantalla principal del profe, y también aprovecha el ancho completo en computador.
- Sin emojis en ningún panel de adultos.
- Menos texto: títulos cortos y una sola línea de detalle cuando haga falta. Cuando una sección ofrezca varias opciones, preséntalas como tarjetas en cuadrícula con ilustración o ícono grande y palabra corta, reutilizando `SeccionTarjetas` y `TarjetaNav` de `src/adultos/base.tsx` y `ilustracionTarjeta` de `src/adultos/tarjetas.ts`, como ya se hace en `DocenteMas`.
- Redacción en español de Colombia, fluida, con las ideas unidas por conectores y nunca con frases cortas sueltas separadas por punto seguido; se le habla al profe de "usted".
- No modifiques las migraciones ni la estructura de tablas de Supabase, ni las funciones que las llaman en `src/adultos/datos.ts`, `cuenta.ts` y `docente.ts` (puedes llamar las que ya existen); tampoco toques la lógica de privacidad, de consentimiento ni la cortina de proyección. Si una mejora necesitara una tabla o columna nueva, no la hagas y anótala al final como pendiente.
- Todo lo nuevo debe funcionar sin conexión cuando los datos ya están en el aparato, y cuando falte la red debe mostrar un aviso amable con el patrón que ya usa el panel (`sinRed`), nunca un error técnico.
- No muevas ni renombres archivos existentes de `src/`, porque estos cambios se van a unir después al proyecto principal.

## Mejoras de esta fase

### 1. Ayuda real en `/docente/ayuda`

En `src/adultos/Adultos.tsx`, el caso `'ayuda'` hoy muestra `SeccionVacia` con "Aquí irá la guía de uso de la plataforma". Reemplázalo por un componente nuevo `src/adultos/AyudaDocente.tsx` con tres bloques, usando `Encabezado`, `Panel`, `Fila` y `Boton` de `src/adultos/base.tsx`:

a) **Guía para imprimir:** una tarjeta destacada que abre `/guias/guia-docentes.pdf` en otra pestaña y otra opción para descargarlo; el archivo existe en `public/guias/`, pero si la petición falla, la tarjeta se muestra desactivada con el texto "La guía no se pudo abrir en este momento" en lugar de un enlace roto.

b) **Cómo empezar en 4 pasos:** cuatro tarjetas numeradas en cuadrícula, cada una con su enlace directo: 1) crear el grupo y marcar las autorizaciones de las familias (`/docente/grupos`), 2) imprimir las tarjetas con QR y PIN (desde el grupo), 3) usar "Hoy" y "Proyectar" en clase (`/docente` y `/proyectar`), 4) revisar el avance y sacar el informe al cerrar el periodo (`/docente/informe`).

c) **Preguntas frecuentes de Goma:** carga `public/goma/guia.json` con `cargarGuia` de `src/adultos/goma/Goma.tsx` y muestra las preguntas principales como desplegables `<details>`/`<summary>` bien estilizados (área de toque de 56 px, ícono de flecha que gira, sin saltos bruscos), de modo que funcione sin internet; agrega arriba un buscador que reutilice `buscar` de ese mismo archivo.

Además, en el botón flotante "Pregúntale a Goma" (`GomaGuia`), cuando la búsqueda no encuentre nada, ofrece un enlace "Ver toda la ayuda" que lleve a `/docente/ayuda`.

### 2. Consultar grupos archivados en solo lectura

En `src/adultos/PanelDocente.tsx`, dentro de `MisGrupos`, el panel "Archivados" solo ofrece "Sacar del archivo". Agrega a cada grupo archivado dos acciones de solo lectura: **"Ver avance"** (`/docente/grupos/:id/avance`) e **"Informe de periodo"** (`/docente/grupos/:id/informe`). Haz que `PaginaGrupo` abra esas dos rutas también cuando el grupo está archivado, buscándolo en `gruposArchivados()` si no aparece entre los activos, y muestra arriba una nota discreta: "Este grupo está archivado, por eso lo ve en modo de solo lectura y puede sacarlo del archivo cuando lo necesite". En ese modo se ocultan los botones que cambian datos (dar estrellas, agregar niños, archivar, cambiar PIN) y se dejan los de imprimir y exportar.

### 3. Limpieza de código muerto

Como `/docente` ya usa `<PanelHoy />` como pantalla principal, elimina la función `DocenteInicio` de `PanelDocente.tsx` y cualquier ayudante que solo ella usaba, comprobando antes con una búsqueda en todo `src/` que nadie más los importa. Haz lo mismo con `SeccionVacia` si después del punto 1 ya no la usa ninguna ruta del docente (el coordinador todavía la usa en "Materiales" y "Cierre del año", así que en ese caso se queda).

### 4. Menos toques en lo de todos los días

- En `PanelHoy`, cuando el profe todavía no tiene grupos, la pantalla debe guiarlo con una sola tarjeta grande "Crear mi primer grupo" y, debajo, un enlace a la Ayuda de 4 pasos, en lugar de bloques vacíos.
- Revisa que desde la página de un grupo se llegue en un solo toque a: Avance, Informe, Tarjetas para imprimir, Tareas y Proyectar, presentadas como tarjetas en cuadrícula en celular (dos por fila a 390 px) y en una sola fila en computador.
- Revisa los textos de los estados vacíos del panel del docente (sin niños, sin tareas, sin planeaciones, sin avance todavía) y cambia los que suenen a promesa ("pronto", "aquí irá") por una instrucción útil con su botón de acción, por ejemplo "Todavía no hay niños en este grupo, así que puede agregarlos con sus nombres o apodos" junto al botón "Agregar niños".

## Fuera de esta fase (no tocar)

Coordinador y dueño, los juegos del niño (`src/juegos`, `src/mundos`, `src/sala`), "Mi día" de las familias, el calendario y cualquier cosa que necesite una migración nueva.

## Al terminar

1. Lista los archivos que creaste y los que modificaste, con una línea por archivo sobre qué cambió.
2. Si puedes, corre `npx tsc --noEmit` y confirma que pasa; si no puedes correrlo, dilo.
3. Confirma en la vista previa que abren sin errores, a 390 px y en computador: `/docente`, `/docente/ayuda`, `/docente/grupos`, `/docente/grupos/:id/avance` y `/docente/grupos/:id/informe` de un grupo archivado.
4. Anota aparte cualquier mejora que hayas dejado sin hacer porque necesitaba tocar la base de datos.
