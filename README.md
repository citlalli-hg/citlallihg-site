# citlallihg.com

Código del sitio de **Citlallihg**: HTML, CSS y JavaScript estáticos generados con **Hugo**, sin dependencias de Node para construir. Se publica en **Cloudflare Pages**, proyecto `citlallihg`.

Este repositorio es la **fuente de verdad** del sitio. Nació el 30 de noviembre de 2026, cuando el sitio se publicaba mediante cargas directas de un zip, sin repositorio: se reconstruyó a partir del deployment en vivo y se verificó que fuera idéntico byte a byte (salvo la ofuscación de correo que aplica Cloudflare al servirlo).

## Estructura

```
hugo.toml               configuración: dos idiomas, menús, taxonomías
content/es/             contenido en español: escritos, casos, páginas
content/en/             contenido en inglés: writing, work, pages
layouts/                plantillas (home, escritos, artículo, casos, páginas)
assets/css/main.css     estilos; se compilan y fingerprintan
assets/js/ui.js         menú, filtros, idioma y visor de imágenes
static/                 favicon, marca oficial, og, _headers
static/img/marca/       SVG del monograma: indigo, white, small, ink, gradient
i18n/                   textos de interfaz por idioma
scripts/                verificadores de traducción y de build
public/                 generado por Hugo; no se versiona
.github/workflows/      publicación automática y revisión por pull request
docs/                   idioma, diseño, SEO y analítica
PROCESO.md              reglas y flujo de trabajo
README.md
```

## Cómo se publica

Hay dos entornos. El proceso completo está en [PROCESO.md](PROCESO.md) y la guía de publicación paso a paso en [docs/publicacion.md](docs/publicacion.md).

| Rama | Entorno | URL |
|---|---|---|
| `main` | Producción | https://citlallihg.com |
| `staging` | Staging | https://staging.citlallihg.pages.dev |

Cada push publica automáticamente con GitHub Actions (`.github/workflows/deploy.yml`), que instala Hugo, construye el sitio y despliega `public/`. También se puede publicar a mano:

```powershell
hugo --minify --gc
npx wrangler@latest pages deploy public --project-name citlallihg --branch staging
```

- `--branch main` publica a **producción**; `--branch staging` publica al **preview** de staging.
- Requiere sesión: `npx wrangler@latest login`.
- Los deployments anteriores quedan en Cloudflare y se pueden restaurar desde **Workers & Pages → citlallihg → Deployments**.

Si Actions falla porque falta el token, se añade una sola vez:

```powershell
gh secret set CLOUDFLARE_API_TOKEN -R citlalli-hg/citlallihg-site
```

(el comando pide pegar el token; se crea en Cloudflare → Mi perfil → API Tokens, con permiso **Cloudflare Pages: Edit** sobre la cuenta).

Para crearlo sin equivocarse, este enlace abre el formulario con el permiso ya seleccionado:

```
https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22page%22%2C%22type%22%3A%22edit%22%7D%5D&accountId=%2A&zoneId=all&name=github-actions-citlallihg-site
```

Si hay que diagnosticar credenciales, ejecuta el workflow a mano con la opción **diagnostico** marcada: comprueba el token contra la API sin publicar nada.

```powershell
gh workflow run "Publicar el sitio" -R citlalli-hg/citlallihg-site -f diagnostico=true
```

## Idioma

El sitio es bilingüe por defecto: ninguna pieza se publica en un solo idioma.

- Cada artículo vive en `content/es/escritos/<slug>.md` y `content/en/writing/<slug>.md`, emparejados por `translationKey`.
- El inglés pasa por el pipeline de [docs/idioma](docs/idioma/README.md): glosario, edición nativa y verificación.
- El CI ejecuta `node scripts/check-traduccion.mjs` antes de construir. Si falta el par, no coinciden las secciones o quedan residuos de español, no se publica.
- Los pull requests usan la plantilla con el checklist de traducción.
- **Detección de idioma:** al entrar, si el navegador no está en español y no hay preferencia guardada, se redirige a la versión equivalente en /en/; y al revés. La elección manual en el selector se guarda y manda sobre la detección.
- Para forzar un idioma: ?lang=es, ?lang=en; para volver a la detección automática: ?lang=auto.

## Contenido

- **Escritos**: artículos en `content/es/escritos` y `content/en/writing`, con portada, temas y traducción emparejada.
- **Casos**: casos de producto y UX en `content/es/casos` y `content/en/work`, con rol, métodos, resultado y enlace a Behance.
- **Páginas**: inicio, sobre mí, contacto y 404, en los dos idiomas.

## Sistema de diseño

El sitio sigue [docs/diseno/DESIGN.md](docs/diseno/DESIGN.md):

- **Tipografía**: Apus, la tipografía propia de Citlallihg: Apus Serif Bold para títulos y cifras; Apus Sans Regular para cuerpo, con Italic para títulos de obras, y Medium para etiquetas, botones y navegación. Los archivos están en `static/fonts/` y no se pueden reutilizar fuera del sitio (`LICENCIA-APUS.txt`).
- **Color**: tokens claros y oscuros, un solo acento carmesí y bandas índigo para aperturas y contacto.
- **Marca**: los SVG oficiales viven en `static/img/marca/`; el header y el cierre usan la variante pequeña y cambian a blanco en tema oscuro.
- **Interacción**: visor de imágenes a pantalla completa, menú móvil, filtros del índice y detección de idioma del navegador.

## Revisión

Cada pull request hacia `staging` o `main` ejecuta automáticamente:

1. `node scripts/check-traduccion.mjs` — pares ES/EN.
2. `hugo --minify --gc --environment staging` — build reproducible.
3. `node scripts/check-build.mjs` — estructura, metadatos, enlaces y anclas.
4. Publica una **vista previa** en `https://pr-<número>.citlallihg.pages.dev` y comenta la URL en el PR.

El despliegue a producción repite la verificación con `--index`: si alguna página saliera con `noindex` o con una URL local, no se publica.

Además, **solo se publican commits que vienen de un pull request fusionado**. Un push directo a `staging` o `main` falla la comprobación y no publica; la publicación manual (`workflow_dispatch`) queda como escape para una emergencia.

En local:

```powershell
hugo --minify --gc --environment staging
node scripts/check-build.mjs
node scripts/check-traduccion.mjs
```

## Historial

- **2 ene 2027** — Prueba con las dos familias: Apus Sans lleva el cuerpo (Regular) y, en lugar de JetBrains Mono, las etiquetas, botones y navegación (Medium); los títulos siguen en Apus Serif, que se actualiza a su último dibujo (`-004c`). El sitio deja de cargar Google Fonts.
- **1 ene 2027** — Apus 0.004: Regular e Italic más ligeras; Bold y Bold Italic con las correcciones a mano. El nombre de los archivos lleva la versión (`-004`, `-004b`) para saltar la caché.
- **27 dic 2026** — El sitio adopta Apus, la tipografía propia, en lugar de Bricolage Grotesque e Instrument Sans.
- **2 dic 2026** — El sitio adopta el sistema de diseño: Bricolage Grotesque, Instrument Sans y JetBrains Mono; tokens de color claros y oscuros; logos oficiales en `static/img/marca/`; visor de imágenes; detección de idioma del navegador; ajustes de chips y botones.
- **1 dic 2026** — Reconstrucción del sitio en Hugo: dos idiomas, escritos, casos, SEO, analítica, revisión por pull request y despliegue a staging.

- **30 nov 2026** — Se elimina la cinta de aviso en las dos versiones del sitio:
  - `index.html`: `<p class="status">Sitio en construcción</p>`
  - `en/index.html`: `<p class="status">Site under construction</p>`

  No se tocó nada más. Las reglas `.status` de `css/main.css` se conservan porque la página 404 usa la misma clase.

- **1 dic 2026** — El correo de contacto pasa a `hola@citlallihg.com` (alias de Cloudflare Email Routing que reenvía al Gmail personal). La publicación automática queda activa con GitHub Actions.

## Integridad de CSS y JS

Hugo compila `assets/css/main.css`, le aplica el hash y lo escribe en el HTML automáticamente. No hay que recalcular nada a mano ni editar el `integrity`.

## Convenciones

- Un cambio = una rama + pull request; no se commitea directo a `main`.
- Mensajes de commit: `tipo(ámbito): resumen` con `feat`, `fix`, `docs`, `test`, `chore` o `refactor`.
- Todo cambio visible se revisa en una vista previa antes de publicar a producción.

## Correo de contacto

El sitio publica `hola@citlallihg.com`, no la dirección personal. Es un alias de Cloudflare Email Routing que reenvía al Gmail personal: no tiene buzón ni contraseña propios. Para cambiar el destino o añadir alias: Cloudflare → citlallihg.com → Email → Email Routing.

