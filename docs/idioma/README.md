# Idioma — pipeline de traducción

Cómo se produce la versión en inglés de cada pieza.

## El estándar

El CI verifica estas reglas; si alguna falla, no se publica:

- Toda pieza tiene par ES/EN con el mismo `translationKey`.
- `title`, `description`, `date` y `translationKey` son obligatorios en los dos idiomas.
- La fecha y el número de secciones coinciden entre versiones.
- Las imágenes son las mismas en ambos idiomas.
- El inglés no conserva palabras ni caracteres del español.
- La descripción en inglés no pasa de 160 caracteres.

Los avisos (cifras, enlaces, títulos idénticos, frases de IA) no bloquean, pero se revisan antes de aprobar.


## Etapas

1. **Fuente.** El artículo se escribe en `content/es/escritos/<slug>.md`.
2. **Brief.** Se llena [brief-traduccion.md](brief-traduccion.md) con audiencia, intención, referencias culturales y términos nuevos.
3. **Borrador.** Traducción fiel usando el [glosario](glosario.md) y el [corpus de referencia](corpus.md).
4. **Edición nativa.** Segunda pasada con el [estilo del inglés](estilo-en.md): ritmo, contracciones, calcos, frases de IA.
5. **Chequeo automático.** `node scripts/check-traduccion.mjs` (también corre en CI antes de publicar).
6. **Lectura final.** Citlalli lee la versión inglesa en staging y aprueba.

## El chequeo automático

No juzga estilo. Detecta:

- artículos sin su par en inglés (por `translationKey`);
- caracteres y palabras del español que sobrevivieron en el inglés;
- diferencias en el número de secciones o de imágenes;
- cifras del original que no aparecen en la traducción;
- frases marcadas de IA (*delve, seamless, leverage…*).

Las cifras y las frases de IA salen como aviso; los residuos de español y los pares incompletos fallan y bloquean la publicación.

## Archivos

| Archivo | Para qué |
|---|---|
| [glosario.md](glosario.md) | Términos fijos ES → EN y falsos amigos |
| [estilo-en.md](estilo-en.md) | Voz, forma, frases prohibidas |
| [corpus.md](corpus.md) | Textos tuyos que marcan el estándar |
| [brief-traduccion.md](brief-traduccion.md) | Plantilla por pieza |

## Comando

```powershell
node scripts/check-traduccion.mjs
```
