---
title: "A payment text people actually trust"
description: "People ignored payment texts because they looked like scams. I redesigned the product around an SMS sequence that carries real data."
role: "Senior UX · Fintech company (confidential)"
year: "Published in 2026"
product: "Fintech payments platform · Web console and mobile web"
scope:
  - "SMS automation"
  - "Payment console"
  - "Payee flow on the phone"
particulars:
  - "No app to install"
  - "Two-step verification"
  - "No bank data stored"
  - "Paper check as a fallback"
tags: ["Interviews", "Journey", "Prototyping", "Testing"]
result: "8 days"
result_label: "of automated messages, until the person gets paid"
result_detail: "A scheduled sequence replaced manual sending and follow-up calls. If nobody responds, a paper check goes out on day 8."
learnings:
  - "**The message is the product.** A digital payment only works if people trust the message that brings it."
  - "**Proof, not promises.** Real order data turned a suspicious text into a message from someone they know."
  - "**Always offer a way out.** Being able to say no, or ask for a check, builds trust too."
behance: "https://www.behance.net/gallery/257640629/Payments-by-SMS-People-Trust-UX-Case-Study"
translationKey: "pagos-por-sms"
translatedAt: 2026-12-23
layout: caso
weight: 4
---

## Situation

Many organizations still pay for outside services with paper checks: slow, expensive to mail and easy to lose. A fintech company built a platform to pay digitally, but the first launch failed. People got a text with money and a link, and nothing that tied it to the service they gave. They treated it as spam.

{{< img src="pagos-sms/antes-despues.png" alt="Two messages compared. Before: a generic text with 120 dollars and a short link, with no sender, order or date. After: a message with the person's name, the organization, the service date, the order number, the amount and the option of a paper check." caption="The technology worked. The message didn't." >}}

## Task

Understand why nobody opened the link, and redesign the product so payees recognize the message and payment staff can send and track it from one place.

## Action

I talked with payees, payment staff, operations and compliance. Everything pointed to trust. I designed templates that fill in the real sender, order, date and amount, and reminders by day that stop as soon as the person gets paid.

{{< img src="pagos-sms/plantillas.png" alt="SMS template console. On the left, the sequence from day 1 to day 8; in the center, the editor with tags such as name, service date and amount; on the right, a preview of the message as the person receives it." caption="Staff set up the sequence once. The system sends it on time." >}}

Security had to be visible too: two-step verification, a “Not me” button that freezes the payment, and the option to ask for a check. With engineering, I defined the rules so every payment reaches the right person, and only once.

{{< img src="pagos-sms/flujo-cobro.png" alt="Six phone screens in order: SMS with a secure link, confirm the payment is yours, check your details, review the summary, choose where to receive it, and payment done." caption="From text to paid in six screens, with no app to install." >}}

{{< nota >}}Client, product name and data are confidential. Screens were redesigned for this case study.{{< /nota >}}
