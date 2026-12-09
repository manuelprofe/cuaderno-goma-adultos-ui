# Encargo del panel docente, ronda 3: plan aprobado, tanda 1

Lee primero `REGLAS.md` y `CONTEXTO.md` de la raíz (sincroniza antes con GitHub, porque el `REGLAS.md` de adultos ya está restaurado y es el que manda aquí).

Manuel revisó tus 31 propuestas y le gustan todas, y Claude está de acuerdo, así que **tu plan de la ronda 2 queda aprobado** con los ajustes de abajo. Para que cada entrega se pueda revisar y probar bien, se programa en dos tandas: **ahora haces solo la tanda 1**, y la tanda 2 llegará en la siguiente ronda de este mismo archivo.

## Tanda 1 (programa esto ahora)

- **Bloque A completo, del 1 al 12**, con las condiciones transversales que ya confirmaste.
- **13.** Calcomanía a varios niños, a un equipo o a todo el salón en tres toques, con el mismo deshacer de 5 segundos.
- **14.** El sorteo, pero con el enfoque que pidió Manuel (ver abajo).
- **15.** "¿Quién faltó hoy?" **solo en modo jornada** (guardado en el aparato por el día en curso), sin tabla nueva.
- **16.** "Marcar clase dada" desde Clase de hoy, con aviso claro si no hay señal.
- **18.** "Copiar invitación para familias".
- **20.** Guion de bolsillo en Planear, con el temporizador de cada bloque.
- **29.** Frases sugeridas para las observaciones del informe.
- **30.** Contador de observaciones listas y filtro "Solo pendientes".

### El enfoque del sorteo (propuesta 14)

Manuel lo aprueba solo si sirve para **motivar a los niños y darles confianza**, nunca para ponerlos en aprietos, así que debe funcionar así:

- Se llama **"Tu turno"** (no "¿Quién pasa?" ni "ruleta") y elige solo entre los niños presentes que aún no han pasado hoy, de modo que todos participan y ninguno sale dos veces antes de que pasen los demás.
- Al salir, la pelota del niño aparece grande con un mensaje de ánimo (por ejemplo "¡Tú puedes!" o "Te escuchamos"), y el docente tiene tres opciones grandes: **"Lo intentó"** (da la calcomanía de participar), **"Con ayuda de un amigo"** (elige a un compañero que lo acompañe y ambos reciben la calcomanía de colaborar) y **"Paso por ahora"** (el niño vuelve a la lista sin ninguna marca negativa ni registro).
- Nunca muestra quién falló, no guarda historial de respuestas incorrectas y, al proyectarse, solo muestra apodo y pelota.

## Tanda 2 (no la programes todavía)

17 (pegar lista: revisa primero, porque esa función ya existe en Grupos y quizá solo necesite pulirse), 19 (bitácora privada por niño, que necesita migración de Claude), 21, 22, 23, 24, 25, 26, 27, 28 y 31, más el guardado del historial de asistencia (también con migración). Manuel además propuso una función grande para después: **preparar las notas en la plataforma** para pasarlas luego a Web Colegios, que es donde los colegios registran las notas oficiales, y esa irá en su propio encargo con ficha y migración.

## Condiciones que se mantienen

- "Estrellas" pasa a "calcomanías" y "farol" o "faroles" a "estado de clase" en lo visible e impreso, "estelas" se conserva, y los nombres internos (funciones, rutas, columnas, tablas, clases CSS y archivos) no se tocan.
- Esqueletos sin `backdrop-filter` y con `prefers-reduced-motion: reduce` respetado.
- Portapapeles con `navigator.clipboard.writeText` y, si falla, el texto seleccionado en pantalla con "Mantenga presionado para copiar", sin `alert`.
- La impresión del informe sale idéntica a la de hoy.
- Nada de Supabase nuevo en esta tanda, y nada guardado en `public/assets/aistudio/` ni en otro lugar del repositorio que no sea código del panel docente.
- No cambies textos de botones o enlaces que no estén en el plan, porque las pruebas de la plataforma los buscan por su texto.

## Al terminar

Confirma que `npm run build` pasa y entrega dos listas: los archivos modificados (una línea por archivo) y **cada texto visible que cambiaste**, en la forma `antes → después`. Si algo de la tanda no cabe o te genera dudas, dilo en tu respuesta en vez de improvisar.
