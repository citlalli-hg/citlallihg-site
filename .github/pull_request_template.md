## Qué cambia

<!-- Una frase. Si es un artículo, indica si es nuevo o una revisión. -->

## Revisión

- **Vista previa:** la deja el bot en un comentario al terminar las comprobaciones.
- **Build:** `hugo --minify --gc --environment staging` y `node scripts/check-build.mjs`.

## Checklist de publicación

- [ ] Español e inglés actualizados en la misma rama
- [ ] `node scripts/check-traduccion.mjs` en verde
- [ ] `node scripts/check-build.mjs` en verde
- [ ] Traducción con el pipeline de `docs/idioma/` (brief, glosario, edición nativa)
- [ ] Revisado contra `docs/diseno/reglas-visuales.md`
- [ ] Revisado en la vista previa
- [ ] Sin correo personal ni datos privados
- [ ] Si cambian imágenes: los mismos archivos en los dos idiomas
