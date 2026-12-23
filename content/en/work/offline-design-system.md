---
title: "A design system that works offline"
description: "One set of parts for an app that localizes films into new languages, block by block and with no internet."
role: "UX Lead Designer · Confidential client"
year: "Published in 2024"
product: "Film localization app · Android tablet and phone"
scope:
  - "Design tokens"
  - "Component library"
  - "Templates and pages"
  - "Review workflow"
particulars:
  - "Works offline"
  - "Interface in Arabic, right to left, and Indic languages"
tags: ["Atomic Design", "Interface audit", "Design tokens", "Agile sprints"]
result: "6 stages"
result_label: "of review with a single panel"
result_detail: "Draft, script and review modes share tokens and components. Every block shows its stage, who acts next and what is locked."
learnings:
  - "**One panel, many stages.** Every review stage is a variant of the same part, not a copy."
  - "**Design for no connection.** Saved, synced or locked: the state is always shown, never assumed."
  - "**Document as you build.** Sprint reports made it clear which parts were ready for development."
behance: "https://www.behance.net/gallery/215026203/Atomic-Design-System-for-an-Offline-Localization-App"
translationKey: "sistema-de-diseno-offline"
translatedAt: 2026-12-23
layout: caso
weight: 6
---

## Situation

The teams that translate the films record in places with no internet and work with dense screens: video, audio layers, review stages, notes and key terms. Many controls had been built sprint by sprint, so the same icon worked differently from one mode to another.

{{< img src="sistema-offline/etapas-revision.png" alt="The six stages of every block: translation, back-translation, reconcile, community review, final script and final record. Below, the three roles: translator, reviewer and project admin." caption="Every block goes through six stages before it is final." >}}

## Task

Create a system for the whole app that showed clearly what is saved, who acts next and what is locked, even with no connection. The interface is translated too, so it had to work in Arabic, right to left, and in Indic languages with longer text.

## Action

I audited every screen and control. I defined tokens in three tiers (primitive, semantic and component) and built from atoms to pages with Atomic Design: an icon becomes a button, the button goes into a panel, and the panel builds the screen.

{{< img src="sistema-offline/atomo-a-pagina.png" alt="Five Atomic Design steps with the record control: atom, icon and color; molecule, record button; organism, recording panel; template, block editor; and page, draft mode." caption="How one icon makes its way to the recording screen." >}}

Every sprint I shared a report of the controls that were designed but still waiting for data, so design and development knew what could be built.

{{< img src="sistema-offline/pantallas.png" alt="Three phone screens made with the same parts: project progress by stage, draft mode with a recording in progress, and block review with the status of each stage." caption="The same parts build progress, recording and review." >}}

{{< nota >}}Project name, films and client are confidential. Screens were redesigned for this case study.{{< /nota >}}
