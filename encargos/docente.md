# Encargo del panel docente, ronda 4: tanda 2 (aprobada)

Lee primero `REGLAS.md` y `CONTEXTO.md` de la raíz, después de sincronizar con GitHub.

La tanda 1 quedó muy bien y ya está publicada en la plataforma; al unirla, Claude solo agrandó a 48 px los buscadores de Grupo y de Juegos y les devolvió el foco visible (ya está en este repositorio, en `docente.css` y `sala.css`), así que en lo nuevo cuida que todo campo y botón mida al menos 48 px y muestre el foco con Tab.

Manuel aprobó tus 31 propuestas en la ronda 3, de modo que **esta tanda ya está aprobada y puedes programarla**, haciendo exactamente lo que sigue y nada más.

## Tanda 2 (programa esto ahora)

- **17.** Revisa "Agregar niños" en el grupo, que ya acepta pegar una lista (uno por línea), y solo púlelo: que también acepte nombres separados por comas y muestre la vista previa limpia, sin duplicados, antes de agregarlos, conservando el campo `#nuevos-apodos` y el botón "Agregar".
- **21.** Duplicar una planeación armada para cursos paralelos.
- **22.** Lista "Antes de entrar al salón" por tema, guardada en el aparato.
- **23.** "Guardados" en Biblioteca, guardados en el aparato.
- **24.** Filtros de aula en Biblioteca ("5 a 10 min", "Sin proyector" y "Para imprimir").
- **25.** Fechas rápidas al dejar tarea ("Para mañana", "Para el viernes" y "Próxima semana") y dejarla a varios grupos del mismo grado a la vez.
- **26.** Filtro "De mi clase actual" y etiqueta "En tareas" en la Sala de juegos.
- **27.** Botón "Proyectar" directo en cada tarjeta de juego.
- **28.** Tarjetas "Si pasa esto en el salón" en Ayuda (se cayó el internet, un niño perdió su PIN, no suena el audio y no conecta el proyector), cada una con su solución en dos líneas y un botón a la pantalla que lo resuelve.
- **31.** "Copiar para la familia" en cada hoja del informe, con apodo, logros del periodo y observación, sin datos sensibles.

## Queda para la tanda 3 (no la programes)

La bitácora privada por niño (19) y el historial de asistencia necesitan tablas nuevas, así que Claude prepara primero la migración y luego te llega el encargo; lo mismo pasa con la idea de Manuel de preparar las notas en la plataforma para pasarlas a Web Colegios.

## Condiciones que se mantienen

- "Estrellas" pasa a "calcomanías" y "farol" a "estado de clase" en lo visible, "estelas" se conserva, y los nombres internos no se tocan.
- Lo que se guarda "en el aparato" usa `localStorage` con claves que empiecen por `cuaderno.docente.` y funciona sin internet.
- Portapapeles con `navigator.clipboard.writeText` y respaldo seleccionando el texto con "Mantenga presionado para copiar", sin `alert`.
- La impresión del informe y de las planeaciones sale idéntica a la de hoy.
- Nada de Supabase nuevo, nada de archivos tuyos en `public/assets/aistudio/` y ningún cambio en textos de botones o enlaces que no estén en esta lista, porque las pruebas de la plataforma los buscan por su texto.

## Al terminar

Confirma que `npm run build` pasa y entrega la lista de archivos modificados y la de **cada texto visible que cambiaste**, en la forma `antes → después`, y si algo no cabe o te genera dudas, dilo en vez de improvisar.
