# Pipeline de traducción ES → EN

Estrategia para mantener el sitio en dos idiomas sin que el inglés se atrase, se contamine de español o pierda la voz de la marca.

## Estado actual (auditoría del 3 de diciembre de 2026)

| Dato | Valor |
| --- | --- |
| Pares ES/EN | **15 de 15** |
| Artículos | 2 |
| Casos | 3 |
| Servicios | 3 |
| Índices | 4 |
| Páginas | 3 |
| Claves i18n | 65 en ES y 65 en EN |
| Inglés atrasado | 0 |
| Alt en español | 0 |

El verificador anterior solo cubría los 2 artículos. Ahora cubre todo el contenido y las claves de interfaz.

## Principios

1. **El español es la fuente.** El inglés se deriva; si cambia el original, el inglés se actualiza.
2. **Traducir, no transcrear.** Se conserva la voz directa y el criterio, no la sintaxis.
3. **Mismos datos.** Cifras, fechas, imágenes y enlaces deben coincidir.
4. **URLs localizadas y estables.** Los slugs en inglés no se cambian después de publicar.
5. **Nada de inglés sin revisión.** El borrador automático no se publica solo.

## Proceso

1. **Autoría en español.** Se escribe y revisa el contenido ES.
2. **Borrador en inglés.** Se traduce con el glosario y la guía de estilo; puede ser un agente o una persona.
3. **Revisión humana.** Se lee completo, se ajustan frases y se verifica que suene a Citlallihg.
4. **Verificación automática.** `node scripts/check-traduccion.mjs` debe pasar.
5. **PR con ambos idiomas.** El cambio entra con ES y EN juntos; si falta uno, CI bloquea.
6. **Release.** `check` y `revisar` en verde; el inglés publicado es el revisado.

## Verificación automática

`scripts/check-traduccion.mjs` revisa:

- Pares completos en ambos sentidos.
- Campos obligatorios por tipo (artículo, caso, servicio, página, índice).
- Fechas iguales en artículos.
- Número de secciones `##` equivalente.
- Mismas imágenes y textos alternativos traducidos.
- Caracteres y palabras en español dentro del inglés.
- Frases de IA prohibidas.
- Descripciones de hasta 160 caracteres.
- Cifras que no aparecen en inglés.
- Proporción de palabras (0.6–1.6) en artículos.
- Claves i18n presentes en ambos idiomas.
- Inglés atrasado respecto a la fecha del último commit en español.

Salida: `0` si no hay errores; `1` si falta un par o hay español en el inglés.

## Glosario y estilo

El glosario está en [glosario-traduccion.md](glosario-traduccion.md). Reglas de estilo:

- Frases cortas, voz activa, sentence case en títulos.
- Nada de «delve», «leverage», «seamless», «robust» ni clichés de IA.
- Números y unidades idénticos al español.
- Los nombres propios y productos no se traducen.
- Los alt describen la imagen, no repiten el título.

## Fases

### Fase 1 — cobertura (hecha)

- Verificador ampliado a artículos, casos, servicios, páginas e índices.
- Paridad de claves i18n.
- Glosario de traducción.
- Historial completo en CI (`fetch-depth: 0`) para detectar atrasos.

### Fase 2 — flujo de revisión (hecha)

- Plantilla de PR con checklist de traducción en `.github/pull_request_template.md`.
- Campo opcional `translatedAt` en el front matter del inglés; el verificador valida el formato `YYYY-MM-DD` y avisa si es anterior a la fecha del original.
- Etiqueta `traduccion` para PRs que solo tocan un idioma.
- Checklist de revisión: alt, descripciones, glosario, enlaces por idioma y vista previa.

### Fase 3 — borrador asistido (hecha)

- `node scripts/translate.mjs <archivo-es>` genera un borrador EN con el glosario y lo deja en `drafts/en/`.
- Con `ANTHROPIC_API_KEY` llama a Claude y valida estructura, imágenes, shortcodes y campos traducidos.
- Sin clave, o con `--brief`, escribe el prompt completo para que Claude u otro agente haga el borrador.
- `--review <borrador>` pide una revisión bilingüe a Claude y deja `*.review.md` con veredicto y observaciones.
- El borrador nunca se escribe dentro de `content/`: se revisa y después se mueve a `content/en/`.
- `drafts/` está fuera del repositorio.

```powershell
$env:ANTHROPIC_API_KEY = "..."
node scripts/translate.mjs content/es/escritos/rapido-siempre-es-mejor.md
node scripts/translate.mjs content/es/escritos/rapido-siempre-es-mejor.md --review drafts/en/writing/faster-is-always-better.md
```

Modelo configurable con `ANTHROPIC_MODEL`; por defecto `claude-sonnet-4-5`.

### Fase 4 — métricas

- Reporte mensual de cobertura, atrasos y tiempo de revisión.
- Alerta cuando un artículo ES cambie sin actualizar el EN.

## Comandos

```powershell
node scripts/check-traduccion.mjs
node scripts/translate.mjs content/es/escritos/foo.md
node scripts/translate.mjs content/es/escritos/foo.md --review drafts/en/writing/foo.md
```

En CI corre en cada PR a `staging` y `main` con historial completo.

## Métricas de éxito

| Métrica | Objetivo |
| --- | --- |
| Cobertura de pares | 100 % |
| Inglés atrasado | 0 |
| Errores de español en inglés | 0 |
| Descripciones > 160 | 0 |
| Tiempo de revisión | menos de 1 día por pieza |

## Riesgos

- **Traducción literal**: se corrige con el glosario y la revisión.
- **Slugs distintos**: se mantienen estables; el `translationKey` es la unión.
- **Contenido solo en ES**: CI lo bloquea; si es urgente, se publica como borrador en ambos idiomas.
- **Pérdida de voz**: la revisión humana es obligatoria.
