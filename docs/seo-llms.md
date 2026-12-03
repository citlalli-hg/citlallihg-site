# SEO y lectura por LLMs

El sitio está optimizado para Google, Bing y para que los modelos de lenguaje puedan leerlo sin ejecutar JavaScript.

## Qué incluye

| Capa | Implementación |
| --- | --- |
| Títulos | `seoTitle` en portadas; el resto usa «Página · Citlallihg» |
| Descripciones | Con posicionamiento: diseñadora de producto y UX en México |
| Datos estructurados | `Person`, `WebSite`, `BlogPosting`, `CreativeWork`, `AboutPage`, `ContactPage`, `CollectionPage`, `BreadcrumbList` |
| Sitemap | Índice ES/EN con `hreflang` y `lastmod` cuando existe |
| Robots | Permite todo y declara `llms.txt` y `llms-full.txt` |
| Enlaces internos | «Sigue leyendo» al final de artículos y casos |
| IndexNow | Envío manual de las URLs a Bing y Yandex |

## Archivos para LLMs

| URL | Contenido |
| --- | --- |
| `https://citlallihg.com/llms.txt` | Índice del sitio con enlaces a cada Markdown |
| `https://citlallihg.com/llms-full.txt` | Todo el contenido en un solo archivo |
| `https://citlallihg.com/<ruta>/index.md` | Markdown de cada página |

El HTML declara el Markdown con:

```html
<link rel="alternate" type="text/markdown" href="https://citlallihg.com/<ruta>/index.md">
```

## Generación

El Markdown se genera **después** de construir el sitio, a partir del HTML renderizado:

```powershell
hugo --minify --gc --environment production
node scripts/generate-llms.mjs
```

Los workflows `deploy.yml` y `revision.yml` ejecutan el generador después de Hugo. Si falta, `check-build.mjs` falla.

El generador:

1. Recorre `public/**/index.html`.
2. Extrae `<main id="contenido">`.
3. Convierte a Markdown: títulos, párrafos, listas, citas, código, figuras, imágenes, enlaces y captions.
4. Escribe `index.md` junto a cada página.
5. Escribe `llms.txt` y `llms-full.txt` en la raíz.

## Verificación

```powershell
curl.exe -sSI https://citlallihg.com/llms.txt
curl.exe -sSI https://citlallihg.com/llms-full.txt
curl.exe -sSI https://citlallihg.com/escritos/onboarding-pantalla-por-pantalla/index.md
```

Comprobaciones:

- `Content-Type: text/markdown` en los `.md`.
- El HTML incluye el `link rel="alternate"` al Markdown.
- `llms.txt` lista las 20 páginas.
- El JSON-LD valida en Schema Markup Validator y Rich Results Test.

## Estrategia de posicionamiento

Trabajo pendiente, por orden de impacto:

1. **Clústeres de contenido**: onboarding, retención, experimentación y estrategia de producto, con un artículo pilares y enlaces a los casos.
2. **Páginas de servicio**: consultoría de producto, investigación y estrategia, para intención comercial.
3. **Casos con resultados**: mantener cifras y metodología visibles; ya siguen STAR.
4. **Glosario**: definiciones de onboarding, retención, microhipótesis y A/B testing.
5. **Actualización trimestral**: revisar fechas, enlaces y datos para mantener `lastmod` con sentido.
6. **Enlaces internos**: cada artículo enlaza a un caso y cada caso a un artículo.
