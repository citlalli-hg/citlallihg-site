---
title: "Un mensaje de pago en el que la gente sí confía"
description: "La gente ignoraba los mensajes de pago porque parecían fraude. Rediseñé el producto alrededor de una secuencia de SMS con datos reales."
role: "Senior UX · Empresa fintech (confidencial)"
year: "Publicado en 2026"
product: "Plataforma fintech de pagos · Consola web y web móvil"
scope:
  - "Automatización de SMS"
  - "Consola de pagos"
  - "Flujo de cobro en el teléfono"
particulars:
  - "Sin instalar una app"
  - "Verificación en dos pasos"
  - "No guarda datos bancarios"
  - "Cheque en papel como alternativa"
tags: ["Entrevistas", "Journey", "Prototipado", "Pruebas"]
result: "8 días"
result_label: "de mensajes automáticos, hasta que la persona cobra"
result_detail: "Una secuencia programada reemplazó el envío manual y las llamadas de seguimiento. Si nadie responde, el día 8 sale un cheque en papel."
learnings:
  - "**El mensaje es el producto.** Un pago digital solo funciona si la gente confía en el mensaje que lo trae."
  - "**Pruebas, no promesas.** Los datos reales de la orden convirtieron un texto sospechoso en un mensaje de alguien conocido."
  - "**Siempre una salida.** Poder decir que no, o pedir un cheque, también construye confianza."
behance: "https://www.behance.net/gallery/257640629/Payments-by-SMS-People-Trust-UX-Case-Study"
translationKey: "pagos-por-sms"
layout: caso
weight: 4
---

## Situación

Muchas organizaciones todavía pagan servicios externos con cheques en papel: lentos, caros de enviar y fáciles de perder. Una fintech creó una plataforma para pagar en digital, pero el primer lanzamiento falló. Llegaba un texto con dinero y un enlace, sin nada que lo conectara con el servicio prestado, y la gente lo trataba como spam.

{{< img src="pagos-sms/antes-despues.png" alt="Comparación de dos mensajes. Antes: un texto genérico con 120 dólares y un enlace corto, sin remitente, sin orden y sin fecha. Después: un mensaje con el nombre de la persona, la organización, la fecha del servicio, el número de orden, el monto y la opción de recibir un cheque." caption="La tecnología funcionaba. El mensaje, no." >}}

## Tarea

Entender por qué nadie abría el enlace y rediseñar el producto para que quien cobra reconozca el mensaje, y quien paga pueda enviarlo y darle seguimiento desde un solo lugar.

## Acción

Hablé con quienes cobran, con el personal de pagos, con operaciones y con cumplimiento. Todo apuntaba a la confianza. Diseñé plantillas que se llenan con el remitente, la orden, la fecha y el monto reales, y recordatorios por día que se detienen en cuanto la persona cobra.

{{< img src="pagos-sms/plantillas.png" alt="Consola de plantillas de SMS. A la izquierda, la secuencia del día 1 al día 8; al centro, el editor con etiquetas como nombre, fecha de servicio y monto; a la derecha, la vista previa del mensaje como lo recibe la persona." caption="El personal configura la secuencia una vez. El sistema la envía a tiempo." >}}

La seguridad también tenía que verse: verificación en dos pasos, un botón de «No soy yo» que congela el pago y la opción de pedir un cheque. Con ingeniería definí las reglas para que cada pago llegue a la persona correcta, y una sola vez.

{{< img src="pagos-sms/flujo-cobro.png" alt="Seis pantallas de teléfono en orden: SMS con enlace seguro, confirmar que el pago es tuyo, revisar tus datos, ver el resumen, elegir dónde recibirlo y pago listo." caption="Del mensaje al pago en seis pantallas, sin instalar una app." >}}

{{< nota >}}El cliente, el nombre del producto y los datos son confidenciales. Las pantallas se rediseñaron para este caso.{{< /nota >}}
