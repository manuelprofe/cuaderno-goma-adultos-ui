# El Cuaderno de Goma: paneles de adultos (copia liviana)

Copia liviana de la plataforma para pulir en Google AI Studio los paneles de adultos: Docente, Coordinador y Administrador (en el código, "dueño"). Salió de la rama `ccr-c31d414e-rt7zgq` del repositorio `manuelprofe/plataforma-cartillas`, en el commit **f2f63a3** (8 dic 2026), y la carpeta `src/` es idéntica a la de ese commit para que los cambios se puedan comparar y unir de vuelta archivo por archivo.

## Qué cambia frente al original

- `package.json`: el build solo corre `tsc --noEmit && vite build`, porque aquí no está `herramientas/`.
- `vite.config.ts`: se quitó el plugin `sinConexion()`, que necesita `sw/` y los medios de todas las cartillas; estos dos archivos no se deben copiar de vuelta.
- De `public/` solo vienen marca, tarjetas, goma, guías, íconos y los JSON de la cartilla de muestra `ingles-3` (la predeterminada), sin audios, imágenes de cartilla ni videos, así que los juegos del niño se verán incompletos y no se deben tocar aquí.

## Cómo probar

Copiar `.env.example` como `.env` para entrar con una cuenta real, y luego `npm install`, `npm run dev`. Rutas: `/docente`, `/colegio` (coordinador) y `/plataforma` (administrador).

## Reglas para Google AI Studio

1. Trabajar principalmente en `src/adultos/` y no mover ni renombrar archivos de `src/`.
2. Celular primero: todo se comprueba a 390 px de ancho, con botones de 48 px o más.
3. Sin emojis en los paneles de adultos; íconos Phosphor (`@phosphor-icons/react`), letras Outfit y Andika.
4. Redacción fluida en español de Colombia, sin frases cortas cortadas con punto seguido, uniendo las ideas con conectores.
5. No alterar la estructura de las tablas de Supabase ni las llamadas a sus funciones (`src/adultos/datos.ts`, `cuenta.ts`, `docente.ts`); si un cambio necesita una tabla o columna nueva, se anota aparte para hacer la migración en el proyecto principal.
6. Nada de datos de niños de más: nombre o apodo y progreso (Ley 1581 de 2012).
