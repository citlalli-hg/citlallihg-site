# Concepto — sitio v2

## Qué es

Un sitio editorial para una marca personal: la casa de lo que Citlalli escribe y produce. No es un portafolio con una sección de blog pegada; es un sitio de escritos con una presentación profesional alrededor.

## Para quién

Dos audiencias con una misma entrada:

- **Clientes potenciales** (pequeños negocios, universidades, colectivos de diseño): llegan por una recomendación o por un artículo, y necesitan entender en 30 segundos qué hace y cómo contactarla.
- **Equipos que contratan** (producto, UX): llegan desde LinkedIn o Medium y buscan evidencia de criterio: cómo piensa, cómo decide, qué ha hecho.

## Arquitectura

```
/                  home: quién es, qué hace, últimos escritos, contacto
/escritos/         índice de artículos
/escritos/<slug>/  artículo
/sobre-mi/         trayectoria y enlaces
/contacto/         correo y qué incluir en el mensaje
/en/               versión inglesa de todo lo anterior
/en/writing/       índice de artículos en inglés
```

La sección **Recursos** (materiales educativos) queda para la Fase 2: no se publica un contenedor vacío.

## Decisión de diseño

- **Editorial, no corporativo.** Títulos en serif (Newsreader), cuerpo de lectura en serif, interfaz en Inter. El contenido manda; el cromo desaparece.
- **Identidad de marca conservada:** tinta `#1E1A33`, títulos `#2D235E`, acento `#E8234F`. Modo oscuro automático.
- **Un solo acento.** El rojo se usa para marcar, no para decorar: etiquetas, enlaces, el punto del logotipo.
- **Sin JavaScript de terceros.** Una línea para detectar JS; nada más.
- **Sin imágenes decorativas.** El ritmo lo dan la tipografía y el espacio.

## Contenido

- Dos idiomas reales: cada artículo existe en `content/es` y `content/en`, enlazados por `translationKey`.
- El artículo demo (`demo: true`) muestra un aviso visible y se eliminará al cargar el contenido real.
- El correo público es `hola@citlallihg.com`; el personal no aparece en ninguna página.

## SEO y autoría

- Canonical a sí misma y `hreflang` recíproco entre versiones; `x-default` al español.
- `schema.org`: `Person` en las páginas fijas y `BlogPosting` con autoría en cada artículo.
- Sitemap, RSS por sección y `robots.txt` generados por Hugo.
- Regla de publicación: primero el sitio, después Medium con canonical.

## Qué no incluye esta versión

- Sección de casos de estudio (se enlaza a Behance).
- Recursos descargables y captura de correo (Fase 2).
- Video y transcripciones (Fase 3).
- Búsqueda interna y comentarios.

## Criterios de aceptación

- [ ] Home, escritos, artículo, sobre mí y contacto en ES y EN
- [ ] Navegación y selector de idioma funcionando entre versiones
- [ ] Fechas y tiempos de lectura localizados
- [ ] `hreflang`, canonical y `schema.org` correctos
- [ ] Accesibilidad: foco visible, contraste, navegación con teclado
- [ ] Modo oscuro automático legible
- [ ] Sin el correo personal en el HTML
