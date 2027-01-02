# DESIGN.md · Implementación

Este archivo traduce el manual a valores exactos para producir piezas a mano o con agentes de IA. Si una pieza contradice este archivo, se corrige la pieza o se registra una decisión que cambie el token.

## 1. Tema visual y atmósfera

Editorial, claro y estructurado. Fondo blanco o lavanda muy suave, títulos índigo profundo en Apus Serif, etiquetas en Apus Sans, en mayúsculas, y un único acento carmesí. Densidad media: mucho aire alrededor de cada bloque y una idea por página. Las bandas índigo se reservan para portadas, aperturas y cifras de prueba.

## 2. Color y roles

| Token | Claro | Oscuro | Rol |
| --- | --- | --- | --- |
| `brand-indigo` | `#2D235E` | `#2D235E` | Logo, bandas, portadas |
| `brand-crimson` | `#E01D47` | `#E01D47` | Acento escaso |
| `surface` | `#FFFFFF` | `#121020` | Fondo de página |
| `surface-soft` | `#F2F5FA` | `#1B1830` | Paneles y tarjetas |
| `surface-chip` | `#E8EEF6` | `#242040` | Chips, hover |
| `surface-band` | `#2D235E` | `#0B0916` | Bandas y métricas |
| `ink` | `#1B1630` | `#EEEBF7` | Cuerpo |
| `heading` | `#2D235E` | `#EEEBF7` | Títulos |
| `muted` | `#5B5670` | `#A9A3C0` | Secundario |
| `line` | `#E3E8F1` | `#2D2944` | Divisores |
| `accent` | `#E01D47` | `#FF4F6E` | Palabra o cifra ≥ 24 px, foco |
| `accent-ink` | `#B8123B` | `#FF7A92` | Etiquetas pequeñas |
| `accent-fill` / `on-accent` | `#E01D47` / `#FFFFFF` | igual | Pastilla o botón comercial |
| `btn-bg` / `btn-ink` | `#2D235E` / `#FFFFFF` | `#EEEBF7` / `#121020` | Botón primario |
| `btn-bg-hover` / `btn-ink-hover` | `#E01D47` / `#FFFFFF` | `#FF4F6E` / `#121020` | Hover del primario |
| `on-band` / `on-band-accent` / `on-band-muted` | `#FFFFFF` / `#FDB3C5` / `#C9C2EC` | `#EEEBF7` / igual / igual | Sobre `surface-band` |
| `sev-high` / `sev-medium` / `sev-low` | `#B8123B` / `#B45F00` / `#5A4FA0` | `#FF7A92` / `#F0A54A` / `#A9A0E8` | Severidad con palabra |
| `gradient-start` / `gradient-mid` / `gradient-end` | `#D4102F` / `#E01D47` / `#EB6420` | igual | Solo logo expresivo y pictogramas |
| `data-1` / `data-2` / `data-3` | `#2D235E` / `#E01D47` / `#8C82C8` | `#A9A0E8` / `#FF4F6E` / `#5A4FA0` | Series de gráficas |

## 3. Tipografía

| Estilo | Familia | Tamaño / interlínea | Peso | Uso |
| --- | --- | --- | --- | --- |
| `display-xl` | Apus Bold | 64 / 0.95, −0.012em | 700 | Portada |
| `display-lg` | Apus Bold | 44 / 1, −0.01em | 700 | Título de documento |
| `metric` | Apus Bold | 56 / 1, −0.01em | 700 | Cifra de prueba |
| `h1` | Apus Bold | 32 / 1.1, −0.007em | 700 | Título de página |
| `h2` | Apus Bold | 24 / 1.2 | 700 | Sección |
| `h3` | Apus Bold | 18 / 1.3 | 700 | Subtítulo |
| `body` | Apus Sans Regular | 16 / 1.6 | 400 | Cuerpo |
| `body-sm` | Apus Sans Regular | 14 / 1.5 | 400 | Notas, celdas |
| `caption` | Apus Sans Regular | 12 / 1.4 | 400 | Pies |
| `eyebrow` | Apus Sans Medium | 12 / 1.3, +0.08em, mayúsculas | 500 | Etiqueta de sección |
| `data-label` | Apus Sans Medium | 13 / 1.4 | 500 | Horas, montos |

Apus es la tipografía propia de Citlallihg. Apus Serif Bold 700 lleva los títulos; Apus Sans Regular 400, Italic, Bold 700 y Bold Italic, el cuerpo. Los títulos de obras van en itálica. En la web se sirve desde `static/fonts/`; el dibujo vive en los repositorios `apus` (serif) y `apus-sans`. Apus Sans Medium 500 lleva las etiquetas, los botones y la navegación.

Impresión: multiplica por 0.75 para pasar de px a pt (`body` = 12 pt en presentación, 10.5–11 pt en documento carta).

## 4. Componentes

`Logo`, `Button`, `Chip`, `Eyebrow`, `Metric`, `StarBlock`, `Credential`, `CaseCard`, `PriceBlock`, `Severity`, `DataTable`, `DocFooter`. Cada uno tiene su guía y vista previa en la sección Componentes. Los de prueba (`Metric`, `StarBlock`, `Credential`, `CaseCard`) son obligatorios en cualquier pieza que busque generar confianza: cotización, CV, portafolio y caso.

### Botón

- Primario: fondo `btn-bg`, texto `btn-ink`, radio de 4 px, 44 px de alto, Apus Sans Medium 12 px en mayúsculas.
- Hover: `btn-bg-hover` y `btn-ink-hover`.
- Secundario (fantasma): sin relleno, borde y texto en `heading`; hover con relleno `heading` y texto `surface`.
- Sobre `surface-band`: invertir a `on-band` con texto `surface-band`.

### Marca

Los SVG oficiales viven en `static/img/marca/`:

| Archivo | Uso |
| --- | --- |
| `hg-mark-small-indigo.svg` · `hg-mark-small-white.svg` | 16–23 px: header, cierre de artículo y favicon |
| `hg-mark-indigo.svg` | desde 24 px sobre `surface` o `surface-soft` |
| `hg-mark-white.svg` | sobre `surface-band`, fotografía o tema oscuro |
| `hg-mark-ink.svg` | una tinta o impresión |
| `hg-mark-gradient.svg` | expresiva, mínimo 40 px; nunca junto a la versión plana |

- Lockup: monograma + `citlallihg` en display 700.
- Área de respeto: dos veces el trazo de la h a cada lado.
- No recolorear la versión plana ni usar índigo sobre fondo oscuro.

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

Referencia rápida: fondo `#FFFFFF`, panel `#F2F5FA`, títulos `#2D235E`, cuerpo `#1B1630`, secundario `#5B5670`, acento `#E01D47` (texto pequeño `#B8123B`), banda `#2D235E` con texto blanco y etiquetas `#FDB3C5`. Títulos Apus Bold 700, cuerpo Apus Sans Regular 400, etiquetas Apus Sans Medium 500 en mayúsculas.

Prompts listos:

- *Cotización:* "Crea una cotización 16:9 con el sistema Citlallihg: portada en `surface-band` con lockup blanco y `display-lg`, una diapositiva por sección con `eyebrow` numerado, bloques `PriceBlock` contratables por separado, casos con `CaseCard` y `DocFooter` en cada diapositiva. Un solo acento carmesí por diapositiva."
- *Auditoría:* "Crea un informe de auditoría UX en carta vertical con el sistema Citlallihg: hallazgos en `DataTable` con `Severity` y evidencia por fila, métricas de línea base en `Metric`, `DocFooter` en cada página."
- *Caso de estudio:* "Crea un caso de estudio con el sistema Citlallihg: `StarBlock` + una `Metric` principal + chips de métodos."

## 10. Accesibilidad

Estos criterios vienen de la implementación del sitio y forman parte del sistema: no son una recomendación opcional.

### Contraste

Pares verificados con WCAG 2.2:

| Par | Claro | Oscuro | Nivel |
| --- | --- | --- | --- |
| `ink` sobre `surface` | 17.4:1 | 15.9:1 | AAA |
| `muted` sobre `surface` y `surface-soft` | 7.0:1 · 6.4:1 | 7.8:1 | AA |
| `accent-ink` sobre `surface` y `surface-soft` | 6.6:1 · 6.0:1 | 7.5:1 | AA |
| `accent` sobre `surface` | 4.7:1 | 5.9:1 | AA (solo ≥ 24 px o refuerzo) |
| `on-band` sobre `surface-band` | 13.9:1 | 16.8:1 | AAA |
| `on-band-accent` y `on-band-muted` sobre `surface-band` | 8.2:1 | 11.7:1 | AA |

Reglas:

- Para texto menor de 24 px usa `accent-ink`, nunca `accent`.
- `accent` se reserva para cifras grandes, palabras sueltas y refuerzos.
- El color nunca es el único portador de información: la severidad lleva palabra.

### Foco

- `:focus-visible` con contorno de 2 px y separación de 3 px.
- Sobre `surface` y `surface-soft`, el contorno va en `accent`.
- Sobre `surface-band`, va en `on-band`: el carmesí sobre índigo solo alcanza 2.9:1.
- Nunca `outline: none` sin sustituto.

### Objetivos táctiles

- Mínimo 44 × 44 px en enlaces, botones, filtros y controles.
- Separación mínima de 8 px entre objetivos contiguos.

### Movimiento

- `prefers-reduced-motion: reduce` desactiva las animaciones de entrada, el menú y la cortina inicial; el contenido se muestra completo.
- Ninguna animación dura más de 1 s ni se repite sin control.

### Preferencias del usuario

- El menú y el pie abren un panel de accesibilidad con cuatro opciones: texto más grande (112.5 %), subrayado de enlaces, espaciado de lectura y reducción de movimiento.
- Las preferencias se guardan en el navegador y se aplican antes del primer pintado.
- «Reducir movimiento» también detiene el fondo animado del hero.

### Semántica

- Un solo `h1` por página; jerarquía sin saltos.
- Imágenes con `alt`; decorativas con `alt=""`.
- Enlaces con texto que describe el destino; "leer más" no.
- Formularios con `label` visible.
- Idioma declarado en `html` y en cada alternativa traducida.
