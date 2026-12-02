# DESIGN.md · Implementación

Este archivo traduce el manual a valores exactos para producir piezas a mano o con agentes de IA. Si una pieza contradice este archivo, se corrige la pieza o se registra una decisión que cambie el token.

## 1. Tema visual y atmósfera

Editorial, claro y estructurado. Fondo blanco o lavanda muy suave, títulos índigo profundo en grotesca de alto contraste, etiquetas mono en mayúsculas y un único acento carmesí. Densidad media: mucho aire alrededor de cada bloque y una idea por página. Las bandas índigo se reservan para portadas, aperturas y cifras de prueba.

## 2. Color y roles

| Token | Claro | Oscuro | Rol |
| --- | --- | --- | --- |
| `brand-indigo` | `#2D235E` | `#2D235E` | Logo, bandas, portadas |
| `brand-crimson` | `#E01D47` | `#E01D47` | Acento escaso |
| `surface` | `#FFFFFF` | `#121020` | Fondo de página |
| `surface-soft` | `#F3F2FA` | `#1B1830` | Paneles y tarjetas |
| `surface-chip` | `#ECE9F5` | `#242040` | Chips, hover |
| `surface-band` | `#2D235E` | `#0B0916` | Bandas y métricas |
| `ink` | `#1B1630` | `#EEEBF7` | Cuerpo |
| `heading` | `#2D235E` | `#EEEBF7` | Títulos |
| `muted` | `#5B5670` | `#A9A3C0` | Secundario |
| `line` | `#E2DFEC` | `#2D2944` | Divisores |
| `accent` | `#E01D47` | `#FF4F6E` | Palabra o cifra ≥ 24 px, foco |
| `accent-ink` | `#B8123B` | `#FF7A92` | Etiquetas pequeñas |
| `accent-fill` / `on-accent` | `#E01D47` / `#FFFFFF` | igual | Pastilla o botón comercial |
| `on-band` / `on-band-accent` / `on-band-muted` | `#FFFFFF` / `#FDB3C5` / `#C9C2EC` | `#EEEBF7` / igual / igual | Sobre `surface-band` |
| `sev-high` / `sev-medium` / `sev-low` | `#B8123B` / `#B45F00` / `#5A4FA0` | `#FF7A92` / `#F0A54A` / `#A9A0E8` | Severidad con palabra |
| `gradient-start` / `gradient-mid` / `gradient-end` | `#D4102F` / `#E01D47` / `#EB6420` | igual | Solo logo expresivo y pictogramas |
| `data-1` / `data-2` / `data-3` | `#2D235E` / `#E01D47` / `#8C82C8` | `#A9A0E8` / `#FF4F6E` / `#5A4FA0` | Series de gráficas |

## 3. Tipografía

| Estilo | Familia | Tamaño / interlínea | Peso | Uso |
| --- | --- | --- | --- | --- |
| `display-xl` | Bricolage Grotesque | 64 / 0.95, −0.035em | 800 | Portada |
| `display-lg` | Bricolage Grotesque | 44 / 1, −0.03em | 800 | Título de documento |
| `metric` | Bricolage Grotesque | 56 / 1, −0.03em | 800 | Cifra de prueba |
| `h1` | Bricolage Grotesque | 32 / 1.1, −0.02em | 700 | Título de página |
| `h2` | Bricolage Grotesque | 24 / 1.2 | 700 | Sección |
| `h3` | Bricolage Grotesque | 18 / 1.3 | 600 | Subtítulo |
| `body` | Instrument Sans | 16 / 1.6 | 400 | Cuerpo |
| `body-sm` | Instrument Sans | 14 / 1.5 | 400 | Notas, celdas |
| `caption` | Instrument Sans | 12 / 1.4 | 500 | Pies |
| `eyebrow` | JetBrains Mono | 12 / 1.3, +0.08em, mayúsculas | 500 | Etiqueta de sección |
| `data-label` | JetBrains Mono | 13 / 1.4 | 500 | Horas, montos |

Impresión: multiplica por 0.75 para pasar de px a pt (`body` = 12 pt en presentación, 10.5–11 pt en documento carta).

## 4. Componentes

`Logo`, `Button`, `Chip`, `Eyebrow`, `Metric`, `StarBlock`, `Credential`, `CaseCard`, `PriceBlock`, `Severity`, `DataTable`, `DocFooter`. Cada uno tiene su guía y vista previa en la sección Componentes. Los de prueba (`Metric`, `StarBlock`, `Credential`, `CaseCard`) son obligatorios en cualquier pieza que busque generar confianza: cotización, CV, portafolio y caso.

## 5. Layout

Espaciado en base 4: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 24 · `space-6` 32 · `space-7` 48 · `space-8` 64 · `space-9` 96. Radios: `radius-sm` 6, `radius-md` 14, `radius-lg` 20, `radius-pill` 999. Retículas de 12 columnas en carta vertical, 16:9 y web (detalle en el manual).

## 6. Profundidad

Plano. Superficies (`surface` → `surface-soft` → `surface-band`) y espacio crean la jerarquía. `shadow-raised` solo para elementos flotantes en web.

## 7. Hacer y no hacer

- Haz: títulos en `heading`, un acento por vista, cifras en `metric`, etiquetas en `eyebrow`, `DocFooter` en cada página.
- No: degradados fuera del logo expresivo y los pictogramas, las dos familias del logo en la misma vista, logo índigo sobre fondo oscuro, títulos grises, colores fuera de esta tabla, Helvetica o Inter como tipografía principal, emoji.

## 8. Comportamiento por formato

- Web: breakpoints 520, 760 y 860 px; tema claro y oscuro con los mismos tokens; objetivos táctiles de 44 px.
- PDF y presentación: tema claro siempre; bandas `surface-band` para portada, apertura de sección y contacto.
- Impresión a una tinta: `hg-mark-ink.svg` y escala de grises de `ink`.
- Perfiles, banners y portadas expresivas: `hg-mark-gradient.svg` (mínimo 40 px).

## 9. Guía para agentes

Referencia rápida: fondo `#FFFFFF`, panel `#F3F2FA`, títulos `#2D235E`, cuerpo `#1B1630`, secundario `#5B5670`, acento `#E01D47` (texto pequeño `#B8123B`), banda `#2D235E` con texto blanco y etiquetas `#FDB3C5`. Display Bricolage Grotesque 800, cuerpo Instrument Sans 400, etiquetas JetBrains Mono 500 en mayúsculas.

Prompts listos:

- *Cotización:* "Crea una cotización 16:9 con el sistema Citlallihg: portada en `surface-band` con lockup blanco y `display-lg`, una diapositiva por sección con `eyebrow` numerado, bloques `PriceBlock` contratables por separado, casos con `CaseCard` y `DocFooter` en cada diapositiva. Un solo acento carmesí por diapositiva."
- *Auditoría:* "Crea un informe de auditoría UX en carta vertical con el sistema Citlallihg: hallazgos en `DataTable` con `Severity` y evidencia por fila, métricas de línea base en `Metric`, `DocFooter` en cada página."
- *Caso de estudio:* "Crea un caso de estudio con el sistema Citlallihg: `StarBlock` + una `Metric` principal + chips de métodos."
