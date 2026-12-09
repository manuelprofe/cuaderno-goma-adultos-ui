# Reglas de trabajo para Google AI Studio (juegos del niño)

Lee este archivo y `CONTEXTO.md` al empezar cada encargo y síguelos siempre, porque aquí trabajamos tres: Manuel (el
dueño, que decide), Claude (que revisa, prueba y une los cambios a la plataforma) y tú (que diseñas y programas los
juegos del niño).

## 1. Primero el plan, después el código

1. Cuando recibas un encargo, no programes todavía: responde con un **plan en Markdown** que diga qué vas a cambiar,
   en qué archivos, cómo se verá y se jugará a 390 px en un celular, y qué riesgos ves para el rendimiento.
2. En ese mismo plan agrega tus **propias recomendaciones** de mejora, numeradas y cortas, para que podamos aprobarlas
   o descartarlas una por una.
3. El plan se conversa las rondas que hagan falta, siempre de forma eficiente, hasta que Manuel y Claude lo aprueben
   con la palabra **"aprobado"**; solo entonces programas, y haces exactamente lo aprobado, sin agregar cosas por tu
   cuenta.
4. Al terminar, confirma que `npm run build` pasa y lista los archivos que cambiaste, con una línea por archivo.

## 2. Reglas del juego que no se negocian

1. **Contenido separado del motor:** palabras, sílabas, números, preguntas, frases de los personajes y audios van en
   los archivos de datos (`src/data/`), nunca escritos dentro del código de un motor o minijuego.
2. **Primero audio e imagen:** todo se puede jugar sin saber leer; cada consigna suena y se puede repetir con un
   botón de parlante, y cada palabra lleva dibujo. Las frases quedan en los datos con un campo opcional de audio para
   cambiarlas luego por voces grabadas.
3. **Celular barato primero:** toque y arrastre con el dedo, objetivos de 48 px o más, pocos polígonos, texturas
   pequeñas, modo liviano automático si baja de 30 FPS, y nada de `backdrop-filter` sobre el lienzo 3D.
4. **El error es parte del juego:** sin vidas, sin reloj en contra, sin pantallas de "perdiste" y sin tablas de
   puntaje que comparen niños; al equivocarse, algo suave pasa y el guía anima.
5. **Calcomanías por conductas** (participar, completar, pronunciar, colaborar, corregir y autoevaluarse), que nunca
   se quitan.
6. **Datos mínimos del niño:** solo nombre o apodo y progreso, sin correos, fotos ni grabaciones de voz (Ley 1581 de
   2012), y sin claves de API ni llamadas a Gemini dentro del juego.
7. **Nada técnico a la vista del niño:** sin nombres de variables, menús de depuración ni paneles de exportación.

## 3. Identidad visual

- Paisajes de Norte de Santander en estilo **cuaderno artesanal y andino low-poly**, con luz cálida de tarde: la
  escuela, el valle del río, el bosque de montaña y el páramo de Santurbán, uno por periodo.
- Letras **Outfit** (títulos) y **Andika** (sílabas y textos, con la "a" de un piso).
- **Goma** es una goma de borrar rosada que guía; **Cuadrito** acompaña matemáticas, **Renglón** español y **Postal**
  inglés. La **pelota** del niño rebota con un "bum", elige color, patrón (lisa, franjas, lunares, cuadritos) y cara,
  y no lleva accesorios.
- Ningún emoji en la interfaz y **ninguna estrella** como premio, partícula o progreso: se usan gotas, hojitas,
  chispas de colores y calcomanías.

## 4. Redacción

Español de Colombia, cálido y corto para el niño, con frases fluidas unidas con conectores; el inglés del contenido
va en inglés.

## 5. Lo que nunca se toca sin plan aprobado

- `package.json`, `vite.config.ts`, `.env.example` y la estructura de carpetas, porque Claude une los cambios archivo
  por archivo.
- El contrato de los minijuegos (`PropsMotorMinijuego`: `datos`, `onProgreso`, `onFinalizar`) y `REGISTRO_MINIJUEGOS`.
- No guardes prompts, notas ni archivos tuyos dentro del repositorio, y no borres este archivo ni `CONTEXTO.md`.

## 6. Nombres prohibidos en textos nuevos

Englishland, Pixie, Lumi, Cosmo, Nova, Astro, Nebu, Mission Stars, "estrellas" como premio, territorios, faroles de
luz y metáforas del espacio, porque son de una versión anterior.
