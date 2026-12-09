# Prompt para Google AI Studio: inicio del coordinador con la identidad nueva (repo cuaderno-goma-adultos-ui)

Copia todo lo que está debajo de la línea y pégalo en AI Studio con el repositorio `cuaderno-goma-adultos-ui` importado.

---

Vamos a renovar la pantalla de inicio del coordinador o rector (`/colegio`) de El Cuaderno de Goma, de modo que, al abrir la plataforma en el celular, el directivo vea en pocos segundos qué necesita su atención hoy y llegue a cada cosa en un solo toque, mientras que en computador la pantalla aproveche todo el ancho. Lee primero el `README.md` del repositorio y respeta sus reglas.

## Reglas que no se negocian

- Respeta la identidad visual aprobada de adultos, que ya está en el código: letras Outfit, íconos Phosphor a dos tonos mediante el componente `Icono` existente, fondo crema, el verde del colegio y el efecto cristal que ya usan las tarjetas, con fondos de movimiento suave solo donde ya existan. Nada de colores, fuentes ni estilos inventados: usa las variables de `src/tokens.css` y las clases de `src/adultos/base.css` y `src/adultos/tablero/tablero.css`.
- Los objetos de toque miden lo que dice `var(--toque)` (56 px), y todo se ve bien a 390 px de ancho, que es la pantalla principal, y también en computador a todo el ancho.
- Sin emojis. Tono serio y profesional, con clase, porque es el modo de adultos.
- Menos texto: títulos cortos y una sola línea de detalle cuando haga falta. Cuando se ofrezcan varias opciones, preséntalas como tarjetas en cuadrícula con ilustración o ícono grande y palabra corta, reutilizando `SeccionTarjetas` y `TarjetaNav` de `src/adultos/base.tsx` e `ilustracionTarjeta` de `src/adultos/tarjetas.ts`, como ya se hace en el panel del docente.
- Redacción en español de Colombia, fluida, con las ideas unidas por conectores y nunca con frases cortas sueltas separadas por punto seguido; se le habla al directivo de "usted".
- **Privacidad de menores:** el coordinador nunca ve nombres de niños, solo las cifras sumadas que ya entrega `cifras_grupos`, y los grupos con menos de 5 niños autorizados siguen sin mostrar cifras. Tampoco armes clasificaciones ni rankings de docentes, porque la plataforma no sirve para calificarlos ni compararlos; las cifras por docente se muestran en orden alfabético, como hoy.
- No modifiques las migraciones ni las tablas de Supabase, ni las funciones de `src/adultos/datos.ts`, `cuenta.ts`, `entregas.ts` y `docente.ts` (puedes llamar las que ya existen). Si una mejora necesitara una tabla o columna nueva, no la hagas y anótala al final como pendiente.
- Cuando falte la red, muestra el aviso amable que ya usa el panel (`sinRed`), nunca un error técnico.
- No muevas ni renombres archivos existentes de `src/`, porque estos cambios se van a unir después al proyecto principal. No toques nada del docente, del dueño ni de los juegos del niño.

## Qué hay hoy

En `src/adultos/Adultos.tsx`, la función `Colegio` muestra en `/colegio` el componente `UsoYAvance` de `src/adultos/Colegio.tsx`, que es un tablero largo: arriba `ResumenColegio` (`src/adultos/tablero/ResumenColegio.tsx`) con cifras grandes, el panel "Para atender", barras por docente y por grado, y debajo una lista por grado y grupo. Sirve como informe, pero como inicio en el celular obliga a bajar mucho antes de saber qué hacer.

## Lo que se pide

### 1. Nuevo inicio "Hoy en el colegio" en `/colegio`

Crea `src/adultos/InicioColegio.tsx` y haz que la ruta `/colegio` lo muestre en lugar de `UsoYAvance`. Debe tener, en este orden:

a) **Saludo y fecha:** el `EncabezadoColegio` que ya existe, y una línea con el saludo según la hora ("Buenos días", "Buenas tardes", "Buenas noches") y la fecha de hoy.

b) **Para atender hoy:** una lista corta de tarjetas de acción, cada una con ícono, una frase y su botón que lleva directo a donde se resuelve, en este orden de importancia y mostrando solo las que apliquen:
- planeaciones por revisar (de `entregasColegio()`), que lleva a `/colegio/planeaciones`;
- invitaciones de docentes pendientes o vencidas (de `listarInvitaciones()` con `estadoInvitacion`), que lleva a `/colegio/docentes` y, si están vencidas, ofrece reenviar con `reenviar`;
- grupos donde nadie practicó esta semana, grupos con menos de 5 niños autorizados y grupos sin temas en el plan, con la misma lógica que hoy tiene el arreglo `alertas` de `ResumenColegio` (sácala a una función compartida en vez de copiarla), agrupados por tipo para que no salga una tarjeta por grupo cuando son muchos ("3 grupos sin práctica esta semana", y al tocar se despliega la lista con el nombre del grupo y su docente).
Cuando no haya nada pendiente, muestra una sola tarjeta tranquila que diga que todo está al día.

c) **El colegio esta semana:** tres o cuatro cifras grandes con `CifraGrande`, no más: niños activos esta semana sobre los que tienen cuenta, misiones completadas, temas dados y planeaciones entregadas. En celular van dos por fila y en computador en una sola fila.

d) **Ir a:** tarjetas en cuadrícula con ilustración o ícono grande y una palabra corta para cada sección del coordinador: Avance (lleva al tablero completo, ver punto 2), Docentes, Planeaciones, Cierre y Cuenta. En celular van dos por fila a 390 px y en computador en una o dos filas.

### 2. El tablero completo pasa a `/colegio/avance`

Mueve `UsoYAvance` a la ruta `/colegio/avance` sin quitarle nada (cifras, gráficos, lista por grado, descarga en Excel e impresión), quitando de allí solo el panel "Para atender", porque ahora vive en el inicio. En el arreglo `COLEGIO` de `Adultos.tsx`, deja el menú así: "Inicio" (`/colegio`), "Avance" (`/colegio/avance`), "Docentes", "Planeaciones", "Cierre" y "Cuenta", con sus íconos existentes, y comprueba que la sección activa del menú se marque bien en cada ruta.

### 3. Detalles de pulido

- Mientras cargan los datos, usa esqueletos suaves con la forma de las tarjetas en lugar de un texto de "Cargando".
- Si el colegio todavía no tiene grupos, el inicio muestra una sola tarjeta grande "Crear el primer grupo o invitar docentes" que lleva a `/colegio/docentes`, en lugar de bloques vacíos.
- Las secciones vacías de "Materiales" y "Cierre del año" (que usan `SeccionVacia`) quedan como están, porque se trabajan después en su propia fase.

## Al terminar

1. Lista los archivos que creaste y los que modificaste, con una línea por archivo sobre qué cambió.
2. Si puedes, corre `npx tsc --noEmit` y confirma que pasa; si no puedes correrlo, dilo.
3. Confirma en la vista previa que abren sin errores, a 390 px y en computador: `/colegio`, `/colegio/avance`, `/colegio/docentes` y `/colegio/planeaciones`.
4. Anota aparte cualquier mejora que hayas dejado sin hacer porque necesitaba tocar la base de datos (por ejemplo, saber cuándo entró cada docente por última vez o la tendencia de las últimas 8 semanas).
