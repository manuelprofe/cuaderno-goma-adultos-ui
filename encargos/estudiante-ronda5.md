# Encargo del panel del estudiante y la familia, ronda 5 (pedido de Manuel): la pantalla de entrada como bienvenida

Lee `REGLAS.md`, `CONTEXTO.md` y las rondas anteriores, y trabaja en la rama `panel-estudiante`, sin tocar Supabase, `src/juegos/`, `src/mundos/`, `src/Mundo.tsx` ni `src/estudiante.tsx`.

Manuel vio la pantalla que sale al tocar "Estudiante y familia" (`src/entrada/Quien.tsx`: Goma grande, el título, una burbuja "¿Quién va a jugar?" y los botones "Entrar sin tarjeta" y "Tengo una tarjeta") y dijo que así no le gusta y que no debe decir "¿Quién va a jugar?", sino ser una **bienvenida**. Rehazla así, en el estilo del niño (Andika, colores alegres sobre el crema, íconos grandes, todo suena):

1. **Bienvenida.** Goma saluda con una burbuja de bienvenida que suena al abrir y al tocarla (por ejemplo "¡Hola! Bienvenido a El Cuaderno de Goma"), en lugar de "¿Quién va a jugar?", y en ningún texto ni voz de esta pantalla vuelve a aparecer "¿Quién va a jugar?".
2. **Los niños guardados primero.** Si el celular ya recuerda niños, lo principal son sus pelotas en tarjetas grandes con su apodo, y al tocar una se entra a su casa sin PIN, como en la ronda 4.
3. **Entrar con la tarjeta como opción principal** para quien aún no está guardado ("Entrar con mi tarjeta", con su ícono), y "Entrar sin tarjeta" pasa a ser una opción secundaria y más discreta para invitados, porque el niño real entra con la tarjeta que le dio el docente.
4. **Menos vacío y mejor proporción.** En computador, Goma más pequeña y todo el contenido centrado en una columna de unos 480 px, sin bloques tan anchos; en celular, todo cabe en una pantalla sin desplazarse cuando hay hasta dos niños guardados.
5. Se conservan "Soy el acudiente", "Cambiar quién entra", "Soy profe o coordinador" y la lógica actual de tarjeta, PIN, `JUEGOS_PUBLICOS` y vista previa, con los textos de botones que las pruebas buscan, salvo los que este encargo cambia.

Nada de emojis, toques de 48 px o más, redacción fluida en español de Colombia. Al terminar, `npm.cmd run build` debe pasar.

## Ajustes que mandan sobre lo anterior

- El punto 4 cambia: en computador se aprovecha el ancho con dos columnas desde unos 900 px, Goma a un lado y los botones al otro, sin dejar todo angosto en el centro, y en celular queda en una sola columna a 390 px.
- Textos exactos: el título y la voz de Goma dicen "¡Hola! Bienvenido a El Cuaderno de Goma" (Goma lo dice al tocar el botón de sonido); sobre las pelotas guardadas va "Toca tu pelota para entrar"; el botón principal, amarillo y grande, es "Entrar con mi tarjeta"; el secundario, más discreto, es "Probar sin tarjeta", y abajo va el enlace "Soy el acudiente".
- Toques de 56 px y el mismo estilo de la casa del niño (Andika, fondo de cuaderno, todo suena).
