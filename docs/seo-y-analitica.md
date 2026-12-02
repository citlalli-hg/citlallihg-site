# SEO y analítica

## Indexación

Lo que el sitio declara en cada página:

- **Canonical** a sí misma y `hreflang` recíproco entre español e inglés, con `x-default` al español.
- **Sitemap** con alternates por idioma. El índice está en `/sitemap.xml` y las versiones por idioma en `/es/sitemap.xml` y `/en/sitemap.xml`.
- **robots.txt**: en producción permite todo y apunta al sitemap; en staging y local bloquea el rastreo.
- **Metadatos**: `index,follow` en producción, `noindex,nofollow` fuera de ella.
- **Datos estructurados**: `Person` en portada y páginas fijas, `BlogPosting` en escritos y `CreativeWork` en casos.
- **Open Graph**: cada artículo usa su portada recortada a 1200×630; el resto usa `img/og.jpg`.
- **RSS** por sección, generado por Hugo.

Staging lleva además `X-Robots-Tag: noindex` desde Cloudflare, así que no compite con producción.

### Cómo comprobarlo

1. **Google Search Console**: crea una propiedad de **dominio** para `citlallihg.com` y verifica con el registro TXT en Cloudflare.
2. Envía `https://citlallihg.com/sitemap.xml`.
3. **Bing Webmaster Tools**: importa desde Search Console o verifica igual.
4. Revisa en Search Console → Indexación → Páginas que no aparezcan `noindex` ni `alternative page with proper canonical`.

Las rutas de staging no se envían: su `robots.txt` las bloquea y su HTML lleva `noindex`.

## Analítica

Motor: **Umami**, de código abierto, sin cookies y sin identificadores persistentes.

- El script **solo se carga en producción**. En staging y en local no existe.
- Se limita a `citlallihg.com` con `data-domains`, así que un preview que lo cargara no registraría nada.
- Lleva `data-do-not-track="true"`: si la persona pide no ser rastreada, no se registra.
- Sin cookies no hace falta banner de consentimiento.

### Activarlo (una sola vez)

1. Crea una cuenta en https://cloud.umami.is (plan gratuito) o autoaloja Umami.
2. Añade el sitio `citlallihg.com`.
3. Copia el **Website ID**.
4. Pégalo en `hugo.toml`:

```toml
[params]
  umamiScript = "https://cloud.umami.is/script.js"
  umamiId = "TU-WEBSITE-ID"
  umamiDomains = "citlallihg.com"
```

5. Commit y despliegue. El script aparece solo en producción.

### Eventos

Los enlaces de salida llevan `data-umami-event` y se ven en Umami sin configuración adicional:

| Evento | Dónde |
|---|---|
| `email` | Correo en cabecera de contacto y pie |
| `outbound-behance` | Casos y pie |
| `outbound-medium` | Nota de artículo y pie |
| `outbound-linkedin` | Pie |

### Autoalojado

Si prefieres no depender del servicio alojado: Umami necesita Postgres. Con Docker, el contenedor `ghcr.io/umami-software/umami:postgresql-latest` más una base Postgres en Render, Railway o un VPS. Después cambia `umamiScript` por la URL de tu instancia; nada más del sitio cambia.

## Qué mirar cada mes

- Páginas más vistas y de dónde llegan (Medium, LinkedIn, búsqueda).
- Clics a Behance y a Medium: son la señal de que el sitio está haciendo de puente.
- Consultas de búsqueda en Search Console: qué términos ya traen visitas y cuáles conviene cubrir con un escrito.

## Vista previa por pull request

Cada PR publica una vista previa en `https://pr-<número>.citlallihg.pages.dev`. Se construye con el entorno `staging`, así que lleva `noindex` y no compite con producción. La URL se comenta automáticamente en el PR y se actualiza con cada push.

