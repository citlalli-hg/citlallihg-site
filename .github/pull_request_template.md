## Qué cambia

<!-- Una frase. Si es un artículo, indica si es nuevo o una revisión. -->

## Traducción

- [ ] El cambio está en español y en inglés en esta misma rama.
- [ ] `node scripts/check-traduccion.mjs` pasa sin errores.
- [ ] Los textos alternativos de las imágenes están traducidos.
- [ ] Las descripciones tienen 160 caracteres o menos.
- [ ] Los términos siguen [docs/glosario-traduccion.md](../docs/glosario-traduccion.md).
- [ ] Los enlaces internos apuntan al idioma de la página.
- [ ] Si el inglés es nuevo o revisado, añadí `translatedAt: YYYY-MM-DD` en su front matter.

Si este PR toca un solo idioma, explica por qué y añade la etiqueta `traduccion`.

## Verificación

- [ ] `hugo --minify --gc --environment staging`
- [ ] `node scripts/check-build.mjs`
- [ ] `node scripts/generate-llms.mjs`
- [ ] Revisado en la vista previa

## Publicación

- [ ] Sin correo personal ni datos privados.
- [ ] Si cambian imágenes: los mismos archivos en ambos idiomas.
- [ ] Revisado contra [docs/diseno/DESIGN.md](../docs/diseno/DESIGN.md).
