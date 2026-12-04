# Atlas de Farmacología

App de estudio de Farmacología para alumnas de Obstetricia (Chile): resúmenes por clase, tarjetas, quizzes con explicación, simulacro de examen, tabla de embarazo y lactancia, 18 ejercicios de cálculo de dosis y guía de talleres.

Se entrega como **un solo HTML autocontenido** (`dist/index.html`), sin dependencias ni red: fuentes embebidas y progreso guardado en el navegador (`localStorage`).

## Uso

```bash
python3 build.py        # genera dist/index.html desde src/
```

Abre `dist/index.html` en el navegador. No requiere servidor.

## Estructura

| Archivo | Contenido |
|---|---|
| `src/shell.html` | Marco, CSS del Atlas, figuras SVG de las láminas |
| `src/base.css` | Componentes compartidos |
| `src/core.js` | Router por hash, tarjetas, quiz, progreso |
| `src/data.js` | Contenido: unidades, clases, embarazo, dosis, talleres |
| `src/fonts.css` | Literata y Source Sans 3 en base64 (no editar) |

Edita siempre `src/`, nunca `dist/`. Ver `CLAUDE.md`, `PRODUCT.md` y `DESIGN.md` para reglas de contenido y diseño.

## Publicación

**Vercel:** `vercel.json` define el build (`python3 build.py`) y la salida (`dist/`). Importa el repo en Vercel (*Add New → Project*) y cada push a `main` despliega a producción; cada PR recibe una URL de vista previa.

**GitHub Pages:** `.github/workflows/pages.yml` construye y publica en GitHub Pages en cada push a `main`. Para activarlo: *Settings → Pages → Source: GitHub Actions*.

> Pendiente legal: el contenido deriva de las clases de las docentes del curso; confirmar el permiso antes de publicar o vender.
