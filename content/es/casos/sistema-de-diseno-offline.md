---
title: "Un sistema de diseño que funciona sin conexión"
description: "Un solo juego de piezas para una app que adapta películas a nuevos idiomas, bloque por bloque y sin internet."
role: "UX Lead Designer · Cliente confidencial"
year: "Publicado en 2024"
product: "App de localización de películas · Tablet y teléfono Android"
scope:
  - "Design tokens"
  - "Biblioteca de componentes"
  - "Plantillas y páginas"
  - "Flujo de revisión"
particulars:
  - "Funciona sin conexión"
  - "Interfaz en árabe, de derecha a izquierda, e idiomas índicos"
tags: ["Atomic Design", "Auditoría de interfaz", "Design tokens", "Sprints ágiles"]
result: "6 etapas"
result_label: "de revisión con un mismo panel"
result_detail: "Los modos de borrador, guion y revisión comparten tokens y componentes. Cada bloque muestra su etapa, quién sigue y qué está bloqueado."
learnings:
  - "**Un panel, muchas etapas.** Cada etapa de revisión es una variante de la misma pieza, no una copia."
  - "**Diseñar para cuando no hay conexión.** Guardado, sincronizado o bloqueado: el estado siempre se muestra, nunca se supone."
  - "**Documentar mientras se construye.** Los reportes de cada sprint dejaron claro qué partes estaban listas para desarrollo."
behance: "https://www.behance.net/gallery/215026203/Atomic-Design-System-for-an-Offline-Localization-App"
translationKey: "sistema-de-diseno-offline"
layout: caso
weight: 6
---

## Situación

Los equipos que traducen las películas graban en lugares sin internet y trabajan con pantallas densas: video, capas de audio, etapas de revisión, notas y términos clave. Muchos controles se habían construido sprint a sprint, así que el mismo ícono funcionaba distinto de un modo a otro.

{{< img src="sistema-offline/etapas-revision.png" alt="Las seis etapas de cada bloque: traducción, retrotraducción, conciliación, revisión de la comunidad, guion final y grabación final. Debajo, los tres roles: quien traduce, quien revisa y quien administra el proyecto." caption="Cada bloque pasa por seis etapas antes de ser final." >}}

## Tarea

Crear un sistema para toda la app que mostrara con claridad qué está guardado, quién sigue y qué está bloqueado, aun sin conexión. La interfaz también se traduce, así que tenía que funcionar en árabe, de derecha a izquierda, y en idiomas índicos con textos más largos.

## Acción

Audité cada pantalla y cada control. Definí tokens en tres niveles (primitivo, semántico y de componente) y construí de átomos a páginas con Atomic Design: un ícono se vuelve botón, el botón entra a un panel y el panel arma la pantalla.

{{< img src="sistema-offline/atomo-a-pagina.png" alt="Cinco pasos de Atomic Design con el control de grabar: átomo, ícono y color; molécula, botón de grabar; organismo, panel de grabación; plantilla, editor de bloque; y página, modo borrador." caption="El camino de un ícono hasta la pantalla de grabación." >}}

En cada sprint compartí un reporte de los controles ya diseñados que seguían esperando datos, para que diseño y desarrollo supieran qué se podía construir.

{{< img src="sistema-offline/pantallas.png" alt="Tres pantallas de teléfono hechas con las mismas piezas: avance del proyecto por etapas, modo borrador con la grabación en curso y revisión de un bloque con el estado de cada etapa." caption="Las mismas piezas arman el avance, la grabación y la revisión." >}}

{{< nota >}}El nombre del proyecto, las películas y el cliente son confidenciales. Las pantallas se rediseñaron para este caso.{{< /nota >}}
