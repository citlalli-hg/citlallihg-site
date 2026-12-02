# Reglas visuales

Derivadas de las referencias (content.software, trent.ai, daddyyankee.com) y aplicadas a la identidad de Citlallihg. No se copia el estilo: se copian las decisiones.

## 1. Jerarquía por escala, no por peso

- El contraste entre el titular y la etiqueta más pequeña es de **8× o más**. Un display de 96–100 px convive con etiquetas de 12 px.
- El display va en serif a **peso 500**, no en negrita. La jerarquía la da el tamaño y el espacio, no el grosor.
- Solo tres pesos en pantalla: **400** (lectura), **500** (títulos) y **600** (etiquetas y énfasis). Nada de 700 salvo el logotipo.
- Cada nivel tiene un tamaño fijo de la escala; no se inventan tamaños por pieza.

| Nivel | Tamaño | Peso | Tracking |
|---|---|---|---|
| Display (hero) | `clamp(3.25rem, 7.2vw, 6.25rem)` | 500 | −0.04em |
| Título de artículo | `clamp(2.5rem, 5vw, 3.75rem)` | 500 | −0.03em |
| H2 de sección | 1.75rem | 600 | −0.01em |
| Título de entrada | 1.75rem | 500 | −0.02em |
| Entradilla | 1.1875rem | 400 | 0 |
| Cuerpo | 1.0625rem | 400 | 0 |
| Etiqueta / meta | 0.75rem mono | 500 | 0.16em |

## 2. Tres voces tipográficas

- **Serif (Newsreader):** display y lectura larga.
- **Sans (Inter):** entradillas, navegación y cuerpo de interfaz.
- **Mono (IBM Plex Mono):** etiquetas, fechas, tiempos de lectura, notas. Es lo que separa el dato del texto.

La mono nunca se usa para párrafos.

## 3. Rejilla y alineación

- Contenedor **1120 px** con 24 px de margen.
- Columna de lectura **672 px** (42rem), alineada a la izquierda del contenedor.
- En listas, la fecha ocupa una columna fija de **152 px** y el título empieza siempre en la misma vertical.
- Todo espaciado es múltiplo de **8 px**. Los medios pasos son 4 px y solo para ajustes ópticos.
- Las reglas horizontales cruzan el ancho del contenedor, no el de la columna de texto.

## 4. Un solo acento

- El rojo `#E8234F` marca: etiquetas, enlaces, el punto del logotipo y el estado activo. Nada más.
- El énfasis dentro del texto se hace con peso 600, no con color.
- Sin degradados, sin sombras, sin bordes redondeados grandes. Radio máximo 4 px.

## 5. Ritmo

- Secciones separadas por **80 px** en escritorio y **56 px** en móvil.
- Entradas de la lista con **32 px** de aire vertical y una regla fina entre cada una.
- El primer bloque después del hero nunca queda pegado: mínimo 64 px.

## 6. Detalle

- Cifras tabulares en fechas y tiempos (`font-variant-numeric: tabular-nums`).
- Comillas curvas y guion largo con espacios.
- `text-wrap: balance` en títulos, `pretty` en párrafos.
- Foco visible de 2 px con 3 px de separación.
- Transiciones de 120–160 ms; nada rebota.

## 7. Accesibilidad

- Contraste mínimo AA en texto normal y en etiquetas.
- Tamaño mínimo de etiqueta 12 px, pero con tracking amplio.
- Ningún estado se comunica solo con color.
- Respeto a `prefers-reduced-motion`.

## 8. Fondo del hero

- Un solo shader de ruido con domain warping, en la paleta de la marca. Sin imágenes ni video.
- Dos paletas: lavanda y rosa muy claros en modo claro; índigo profundo con un rescoldo carmesí en oscuro.
- Partículas tenues integradas en el shader, nunca como capa independiente con movimiento propio.
- Full-bleed: el color llega a los bordes y se desvanece arriba y abajo; nunca forma una tarjeta.
- Se renderiza a 0.6× de resolución y se escala: el degradado es suave, la GPU no sufre.
- Se pausa cuando el hero sale de pantalla o la pestaña se oculta.
- Con `prefers-reduced-motion` se dibuja un solo cuadro fijo.
- Sin WebGL, un degradado CSS equivalente ocupa su lugar.
- El texto siempre va por encima y mantiene contraste AA.

## 9. Índice de escritos (de Trent)

- Cabecera con el título de la sección y una línea de recuento en monoespaciada: «2 escritos».
- **Filtros por tema con conteo** y estado activo sólido; «Todos» siempre primero.
- **Buscador** a la derecha, con etiqueta accesible y filtrado en vivo por título y descripción.
- **Filas numeradas** (`01`, `02`) con el número en el acento y columna fija.
- Cada fila: metadatos en mono (tema · fecha · tiempo de lectura), título en serif, descripción y flecha.
- Sin JavaScript, los filtros no aparecen y se ven todas las filas: nunca se esconde contenido.
- El estado vacío dice qué pasó y cómo volver.

## 10. Navegación y movimiento (de Daddy Yankee)

- En móvil, la navegación no se apila: se abre un **menú a pantalla completa** con el color de títulos como fondo.
- Los enlaces son grandes, en serif, numerados (`01`, `02`, `03`) y aparecen **escalonados**: 480 ms con `cubic-bezier(0.7, 0, 0.3, 1)` y 70 ms entre cada uno.
- Enlaces secundarios y selector de idioma al pie, en monoespaciada.
- Accesibilidad: `aria-expanded`, foco al botón de cerrar al abrir, trampa de foco, cierre con `Escape`, bloqueo del scroll del cuerpo y retorno del foco al botón.
- La entrada del hero también es escalonada, pero más corta: 700 ms y tres pasos de 60 ms.
- Todo el movimiento se desactiva con `prefers-reduced-motion`.

## 11. Dirección editorial

- **Cabecera de edición**: la fecha de publicación va arriba a la derecha, en monoespaciada y sobre una regla fina.
- **Escrito destacado**: etiqueta «Destacado», línea de tema y fecha, titular grande, entradilla y enlace; la imagen va a la derecha, alineada al borde superior.
- **Byline con regla**: autor · fecha larga · tiempo de lectura, en monoespaciada.
- **Entradilla separada**: la descripción se muestra en sans antes del cuerpo, nunca se repite dentro del artículo.
- **Capitular** en el primer párrafo del cuerpo, en serif y alineada a la primera línea.
- **Figuras que rompen la columna**: 52 rem centradas sobre la columna de lectura; en móvil vuelven al ancho completo.
- **Citas**: reglas arriba y abajo, serif a 1.45 em, sin cursiva.
- **Marca de cierre**: un cuadrado en el acento al terminar el texto.

## 12. Elementos de marca y transición

- La marca se dibuja en **SVG en línea**, nunca como imagen: anillo carmesí intersectado con un disco del color de títulos y trama diagonal al 18 %.
- Tres escalas: **22 px** en la cabecera (lockup con el wordmark, sin el punto), **440 px** en el hero, **18 px** como cierre del artículo.
- Los colores salen de variables (`--accent`, `--heading`, `--bg`), así que la marca cambia con el tema.
- En el hero, el anillo se dibuja, el disco aparece y la trama se funde: 1.2 s en total.
- La transición inicial aparece solo en la home: un velo del color de títulos con el wordmark que se retira solo a los 0.85 s. Es CSS puro, no bloquea ni depende de JavaScript.
- Todo el movimiento se desactiva con `prefers-reduced-motion`.
- El favicon también es SVG (`favicon.svg`), con respaldo PNG.

## 13. Lo que no se hace

- Centrar texto.
- Usar más de un color de acento.
- Títulos en negrita 700.
- Sombras difusas o glassmorphism.
- Iconos decorativos.
- Animaciones de entrada por scroll.
