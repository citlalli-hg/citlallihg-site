# Lanzamiento del sitio nuevo

**Estado: publicado el 2 de diciembre de 2026.**

| Entorno | URL |
| --- | --- |
| Producción | https://citlallihg.com |
| Staging | https://staging.citlallihg.pages.dev |

Objetivo: dar a conocer el sitio reconstruido y asegurar que la salida quede indexada, medida y con respuesta ante incidentes.

## Fases

### 0. Antes de publicar (hecho)

- [x] PR de release con `check` y `revisar` en verde.
- [x] Puerta de despliegue con un PR fusionado asociado.
- [x] Rutas, idioma, visor, accesibilidad, `robots.txt`, sitemap y canonical verificados.

### 1. Día 0 (hecho)

- [x] Despliegue a producción (`8c242d14`).
- [x] Verificación de `citlallihg.com`, `/en/`, artículos, casos y contacto.
- [x] Iconos (`favicon.ico`, SVG, PNG y `apple-touch-icon`), `og:image` y feeds.
- [x] HSTS de un año en `_headers`.
- [x] IndexNow para Bing y Yandex con la clave `dcf1385d15cab700af9c8f8b5d258b7a`.
- [ ] Search Console: verificar la propiedad y enviar `https://citlallihg.com/sitemap.xml` (requiere cuenta).
- [ ] Bing Webmaster Tools: importar desde Search Console (requiere cuenta).
- [ ] Medium: actualizar los enlaces canónicos de los artículos al sitio nuevo (requiere sesión).
- [ ] Anuncio en LinkedIn e Instagram (textos abajo).

### 2. Semana 1

- Revisar en Search Console las páginas indexadas y las consultas.
- Confirmar que staging sigue con `noindex` y que no compite con producción.
- Revisar errores 404 reales en Cloudflare Analytics.
- Revisar clics a Behance, Medium y correo.
- Añadir el `Website ID` de Umami en `hugo.toml` cuando exista la cuenta.

### 3. Métricas de éxito

| Métrica | Objetivo |
| --- | --- |
| Páginas indexadas | 20 en dos semanas |
| Visitas orgánicas | primeras impresiones en Search Console |
| Clics salientes | Behance y Medium con al menos un clic semanal |
| Idioma | al menos 20 % de sesiones en inglés |
| Rendimiento | sin quejas de carga; Core Web Vitals en verde |

### 4. Rollback

1. Cloudflare → Workers & Pages → `citlallihg` → Deployments.
2. Elegir `4a8b4ca1` (sitio anterior).
3. «Rollback to this deployment».

Si el problema es de contenido, corregir en una rama, PR a `staging`, verificar y repetir el release.

## Anuncios

### LinkedIn (ES)

> El sitio de Citlallihg está nuevo: **citlallihg.com**.
>
> Reuní casos, escritos y una forma más clara de ver cómo trabajo. Ahora en español e inglés, con detección automática de idioma, modo oscuro, visor de imágenes y opciones de accesibilidad para leerlo a tu manera.
>
> Si estás construyendo un producto y no sabes por dónde empezar, escríbeme: hola@citlallihg.com.

### LinkedIn (EN)

> The Citlallihg site is live: **citlallihg.com**.
>
> Cases, writing and a clearer view of how I work, now in Spanish and English, with automatic language detection, dark mode, an image viewer and accessibility settings.
>
> If you are building a product and are not sure where to start, email me: hola@citlallihg.com.

### Instagram (ES)

> Sitio nuevo. Mismo diseño con sentido, ahora más claro: casos, escritos y dos idiomas. En citlallihg.com.
>
> #DiseñoDeProducto #UX #DiseñoConSentido

### Medium

> Nota al inicio de cada artículo: «Publicado originalmente en citlallihg.com», con el enlace canónico a la versión del sitio.

## Registro

| Fecha | Acción | Resultado |
| --- | --- | --- |
| 2026-12-02 | Release #26 fusionado | `check` y `revisar` verdes; gate con 1 PR |
| 2026-12-02 | Despliegue producción | `8c242d14` |
| 2026-12-02 | Verificación técnica | rutas 200, canonical, robots, sitemap, idioma |
| 2026-12-02 | IndexNow | clave publicada y envío de las 20 URLs |
