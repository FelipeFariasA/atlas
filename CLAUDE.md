# Atlas de Farmacología

App de estudio de Farmacología para alumnas de Obstetricia (Chile). Se entrega como un solo HTML autocontenido (`dist/index.html`) sin dependencias externas: fuentes embebidas en base64, sin red.

## Contexto obligatorio

- `PRODUCT.md`: usuarias, propósito, restricciones. Producto pensado como SaaS para vender.
- `DESIGN.md`: sistema visual "La Lámina" (atlas anatómico). Toda UI nueva sigue sus colores, tipografía, radios y reglas. No inventes estilos fuera de él.
- `.impeccable/surfaces/app.md`: contrato de dirección de diseño.

## Estructura

- `src/shell.html`: marco de la página, CSS propio del Atlas, figuras SVG de las 5 láminas (`FIG`), anclajes de las líneas guía (`ANC`), `leaders()` y los hooks `V.home` / `V.head` / `V.after`. Contiene los marcadores `{{FONTS}}`, `{{BASE}}`, `{{DATA}}` y `{{CORE}}`.
- `src/base.css`: componentes compartidos (tabs, botones, tarjetas, quiz, tablas, dosis, talleres).
- `src/core.js`: lógica y router por hash (`#inicio`, `#c1`…`#c26`, `#simulacro`, `#tarjetas`, `#embarazo`, `#dosis`, `#talleres`), mazo de tarjetas, quiz y progreso en localStorage (clave `farmaObs26`).
- `src/data.js`: contenido. `U` son las 5 unidades y `M` las 24 clases. Cada clase tiene `k` (resumen), `f` (tarjetas), `q` (preguntas `[pregunta, opciones, índiceCorrecto, explicación]`; la correcta va primero y se baraja al mostrar) y `e` (embarazo y lactancia). `PREG` es la tabla de embarazo, `DOS` los 18 ejercicios de dosis y `TAL` los talleres.
- `src/fonts.css`: Literata y Source Sans 3 en woff2 base64 (OFL, de @fontsource). No editar a mano.
- `docs/variantes/`: las dos propuestas de diseño descartadas (Carné y Vademécum), solo como referencia.

## Flujo

1. Edita archivos en `src/`, nunca `dist/index.html`.
2. Ejecuta `python3 build.py` para generar `dist/index.html`.
3. Abre `dist/index.html` en el navegador y revisa a 1440 px y a 390 px de ancho, en modo claro y oscuro.

## Reglas

- El contenido médico debe ser exacto y trazable a una clase: no inventes dosis, cifras ni recomendaciones. Si falta un dato, márcalo como pendiente.
- Todo texto que venga de datos se inserta escapado con `esc()`.
- Mantén todas las funciones actuales (ver PRODUCT.md).
- Pendiente legal: el contenido deriva de las clases de las docentes del curso; confirmar el permiso antes de vender.
