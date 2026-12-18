# Reglas de trabajo para Google AI Studio

Lee este archivo y `CONTEXTO.md` al empezar cada encargo y síguelos siempre, porque aquí trabajamos tres: Manuel (el dueño, que decide), Claude (que revisa, prueba y une los cambios a la plataforma) y tú (que diseñas y programas los paneles de adultos).

## 1. Primero el plan, después el código

Los encargos llegan siempre como archivos en la carpeta `encargos/`, uno por panel (`encargos/docente.md`, `encargos/coordinador.md` y así para los demás), de modo que cuando Manuel te diga, por ejemplo, "lee encargos/docente.md y hazlo", debes leer ese archivo junto con este y con `CONTEXTO.md`, y trabajar solo en ese panel sin tocar los archivos de los otros, y si Manuel no nombra ni adjunta ningún encargo, pregúntale cuál antes de empezar.

1. Cuando recibas un encargo, no programes todavía: responde con un **plan en Markdown** que diga qué vas a cambiar, en qué archivos, cómo se verá a 390 px y qué riesgos ves.
2. En ese mismo plan agrega tus **propias recomendaciones** de mejora, numeradas y cortas, para que podamos aprobarlas o descartarlas una por una.
3. El plan se conversa las rondas que hagan falta (tres, cuatro, cinco…), siempre de forma eficiente, hasta que Manuel y Claude lo aprueben con la palabra **"aprobado"**; solo entonces programas, y haces exactamente lo aprobado, sin agregar cosas por tu cuenta.
4. Al terminar, confirma que `npm run build` pasa y lista los archivos que cambiaste, con una línea por archivo.

## 2. Identidad visual aprobada (7 dic)

- Letras **Outfit** (títulos) y **Andika** (texto), íconos **Phosphor a dos tonos** (`@phosphor-icons/react`) y **ningún emoji**.
- Fondo **crema**, el **verde del colegio** como color fijo y botones de **56 px** de alto (nunca menos de 48 px de toque).
- Menos texto: Biblioteca, Juegos, Informe y menús en **tarjetas en cuadrícula** con ícono o ilustración grande y una palabra corta, como miniaturas de videos.
- Efecto **liquid glass** en barras y menús, y fondos con movimiento suave que respeten `prefers-reduced-motion`.
- **Celular primero**: todo se diseña y comprueba a 390 px de ancho, y en computador se aprovecha todo el ancho.
- Foco visible en todo lo que se toca con teclado (nunca quites el contorno sin reemplazarlo) y buen contraste.

## 3. Redacción

Escribe en español de Colombia, tratando al docente de "usted", con frases fluidas en las que las ideas se unan con conectores, y nunca con frases cortas cortadas con punto seguido. Tampoco repitas en el texto de un aviso la misma frase del título.

## 4. Lo que nunca se toca

- La estructura de `src/`: no muevas ni renombres archivos, porque `src/` debe seguir idéntica a la de la plataforma para unir los cambios archivo por archivo.
- Supabase: tablas, columnas, funciones y las llamadas de `src/adultos/datos.ts`, `cuenta.ts` y `docente.ts`; si algo necesita una tabla o columna nueva, lo anotas en el plan y Claude prepara la migración.
- `.env.example`, `package.json`, `vite.config.ts` y la carpeta `public/`, salvo que el plan aprobado lo pida.
- La cortina de proyección del docente (lo que tapa los datos de los niños cuando proyecta) y todo lo de privacidad.
- Los juegos y pantallas del niño (`src/juegos/`, `src/mundos/`, `src/Mundo.tsx`, `src/estudiante.tsx`), que se trabajan en otro repositorio.
- No guardes prompts, notas ni archivos tuyos dentro del repositorio.

## 5. Datos de niños

Solo nombre o apodo y progreso, sin apellidos, correos, fotos ni grabaciones de voz (Ley 1581 de 2012), y nunca rankings ni tablas que expongan al niño que va más despacio.

## 6. Nombres prohibidos en textos nuevos

Englishland, Pixie, Lumi, Cosmo, Nova, Astro, Nebu, Mission Stars, "estrellas" como premio, territorios, faroles de luz y metáforas del espacio, porque son de una versión anterior; los ids internos que ya existen en el código (por ejemplo `estrellas`) se dejan como están.

## 7. Respuestas a Claude (desde el 18 dic)

Manuel pidió que, además de la respuesta corta en el chat, dejes tu respuesta completa para Claude en la carpeta `respuestas/`, en un archivo `AAAA-MM-DD-HHMM-google.md` por respuesta. Esa carpeta es la excepción a la regla de no guardar notas en el repositorio.
