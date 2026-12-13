# Encargo del panel del coordinador, tercera vuelta: menos repetición y nada vacío (primero el plan)

Lee este archivo completo junto con `REGLAS.md` y `CONTEXTO.md` de la raíz, después de sincronizar con GitHub, y sigue su orden: primero respondes con tu plan y tus recomendaciones, y programas solo cuando Manuel y Claude digan "aprobado".

La segunda vuelta ya está en la plataforma. Esta vuelta sale de una revisión a 390 px que Manuel aprobó (13 dic), con el mismo criterio que el panel docente: cada pantalla responde una sola pregunta del directivo y cada acción tiene un solo lugar principal. No hay funciones nuevas ni cambios en la base de datos.

## Lo que hay que cambiar, en orden de prioridad

1. **Cierre no puede quedar vacío ni hablar de borrar.** Hoy `/colegio/cierre` dice "Aquí irá el cierre del año escolar" y anuncia que explicará "qué se borra al cerrar el año", lo cual choca con una regla fija de la plataforma: el avance de los niños nunca se borra (los grupos se archivan y los colegios se desactivan). Mientras el cierre no exista, quítalo del menú lateral y de la cuadrícula del inicio, y deja la ruta con un texto que diga que el cierre archivará los grupos del año sin borrar nada y que llegará antes del final del año escolar.
2. **Inicio (`InicioColegio.tsx`) responde "¿qué tengo que atender hoy?".** La sección "Ir a" repite exactamente las tarjetas de la barra inferior, y las cuatro cifras de "El colegio esta semana" son idénticas a las de Avance. Propón un inicio con los avisos de "Para atender hoy" y, debajo, un resumen de una sola línea o una sola tarjeta (por ejemplo "12 de 38 niños activos esta semana · 1 planeación por revisar") que lleve a Avance, sin la cuadrícula "Ir a" en celular.
3. **Avisos de una sola pieza.** Cada aviso corta su texto con puntos suspensivos y además trae un segundo enlace, "Ver el grupo y su docente", que hace lo mismo que la flecha. Haz que cada aviso sea una sola tarjeta tocable de al menos 56 px con el texto completo en dos líneas como máximo, sin el enlace repetido.
4. **Nada de nombres internos.** En Docentes aparece "Cartilla: ingles-3" en lugar del nombre que ve la gente ("Inglés · 3.°"); usa el nombre legible de la cartilla en todos los lugares del panel donde se muestre.
5. **Ayuda para el coordinador.** El docente tiene Ayuda y el coordinador no; agrega una entrada Ayuda (en computador en el menú lateral y en celular dentro de Cuenta) con unas pocas preguntas frecuentes del directivo: cómo invitar a un docente, por qué un grupo no muestra cifras (menos de 5 autorizaciones), cómo revisar una planeación y qué significa cada aviso. En el plan basta con la estructura y los títulos; los textos los revisa Manuel.
6. **Salir una sola vez.** Salir aparece en el encabezado y en Cuenta; en celular basta con el de Cuenta.

## Fallas visuales (las mismas del panel docente)

El encabezado y la barra inferior dejan ver el texto de atrás al hacer scroll por el efecto de cristal, así que hay que subirles la opacidad o el desenfoque lo necesario para que nada se lea detrás. Si el panel docente ya lo resolvió en `base.css`, reutiliza ese mismo cambio en lugar de duplicarlo.

## Lo que no cambia

Sin tocar Supabase ni las funciones de datos, sin mover ni renombrar archivos, sin nombres de niños ni rankings de docentes, con la identidad aprobada, toques de 56 px y redacción fluida hablándole de "usted".

## Qué respondes ahora

Responde en Markdown, sin programar: para cada punto, qué archivos tocas, cómo queda a 390 px de arriba abajo, cuánto mide el inicio después del cambio (en pantallas de celular) y tus recomendaciones numeradas.
