# Plantilla de una pieza

Copia el bloque que corresponda en cada idioma y cambia los valores.

## Español · `content/es/escritos/<slug>.md`

```yaml
---
title: "Título de la pieza"
description: "Una frase de 150 caracteres como máximo."
date: 2026-12-01
temas: ["Producto"]
translationKey: "slug-de-la-pieza"
---
```

## Inglés · `content/en/writing/<slug>.md`

```yaml
---
title: "Title of the piece"
description: "One sentence, 150 characters max."
date: 2026-12-01
temas: ["Product"]
translationKey: "slug-de-la-pieza"
---
```

## Reglas del par

- `translationKey` idéntico en los dos archivos.
- `date` idéntico.
- Mismo número de secciones `##`.
- Las mismas imágenes, con el mismo `src`, en el mismo idioma visual.
- Si la pieza ya se publicó en Medium: `medium: "https://…"`.

## Cuerpo

Empieza con una entradilla de una o dos frases; después, secciones con `##`.

Para imágenes:

```
{{< img src="carpeta/archivo.png" alt="Descripción de la imagen" caption="Pie de foto, si hace falta" >}}
```

La imagen vive en `assets/img/escritos/carpeta/archivo.png` y se sirve en WebP.

## Antes del pull request

```powershell
node scripts/check-traduccion.mjs
```
