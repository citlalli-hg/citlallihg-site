---
title: "Screen by Screen: The Art of Not Ruining an Onboarding (and Converting While You're At It)"
description: "How we stopped treating onboarding as a signup formality and turned it into a weekly experimentation engine."
date: 2026-10-27
cover: "onboarding/cover.png"
temas: ["Onboarding", "Product"]
translationKey: "onboarding-pantalla-por-pantalla"
medium: "https://medium.com/@citlallihg/screen-by-screen-the-art-of-not-ruining-an-onboarding-and-converting-while-youre-at-it-5aefea9a0219"
---

{{< img src="onboarding/cover.png" alt="Cover with the title Screen by screen: the art of not ruining an onboarding (and converting while you are at it) next to three generic phone screens: a show picker, a paywall and a free-trial screen, with a tag that reads 3 minutes to convince." >}}

## I. The first-minute ambush

In product design, we love to fool ourselves. We like to think people open our app with the patience of a monk, ready to admire our micro-interactions and the typeface we spent three full weeks arguing over.

Reality is a lot more ruthless.

In a freemium app, onboarding isn’t a warm welcome. It’s an interrogation on the move and, let’s be honest, the exact moment that decides if we make any money. You get about three minutes for someone to get the point, feel special, and decide if pulling out their credit card is worth it. Every screen is either building trust or giving them the perfect excuse to delete the app and get back to their life.

{{< img src="onboarding/timeline.png" alt="Timeline from 0:00 to about 3:00 with seven onboarding screens in order: welcome, promise, your shows, your goal, your level, your plan and paywall. Each screen has a check mark for builds trust and a cross for gives them an excuse to delete the app." caption="Twenty screens, about three minutes. Each one has to earn its place." >}}

> Every screen is a chance to build trust. Or the perfect excuse for the user to delete the app and get on with their life.

When I took over product strategy for our English-learning app, the usual itch was right there: pitch a massive, glorious redesign. The classic “let’s burn it down and rebuild from scratch.” But big redesigns are slow, expensive, and hide a total trap: if things go south, you have no idea which shiny new screen broke the spell.

So I killed the big-redesign ego trip. Instead, I turned my job into a quiet weekly ritual: breaking the flow down into tiny, bite-sized micro-hypotheses that I could test, measure, and tweak one screen at a time. Small weekly moves that, week after week, revealed the bigger picture.

{{< img src="onboarding/comparison.png" alt="Side-by-side comparison. On the left, a massive redesign shown as one solid gray block labeled Let us rebuild everything: slow, expensive and hard to diagnose. On the right, nine small colored blocks labeled H1 to H9: micro-hypotheses tested one change at a time." >}}

## II. The weekly ritual: my weekly loop

To keep my sanity between cold metrics and wild guesses, I set up a strict work cycle — no magic spells, just honest weekly discipline. First, I stared directly at the funnel numbers without anesthesia to spot the exact screen where people quit. Next came diagnosing the offender: was the screen confusing, annoying, or just too shy with its call-to-action? From there, I wrote a clean user story without fluff, designed a single visual or copy variant, and shipped the A/B test via Remote Config — bypassing the app store review queue entirely. Finally, I accepted the verdict: keep what worked, dump what didn’t with zero sentimental attachment, and start over the following week.

{{< img src="onboarding/loop.png" alt="Circular diagram of a six-step weekly loop: look at the numbers, diagnose the drop, write the hypothesis, design the variant, launch the A/B test with Remote Config, and accept the verdict. The center reads Then start again." caption="One cycle a week. Whatever doesn’t convert goes." >}}

1. **Look at the numbers without anesthesia.** Every week we reviewed the funnel to find the exact step where people dropped off.
2. **Diagnose the drop.** Isolate the screen responsible. Not clear enough? Too much friction? A timid call to action?
3. **Write the hypothesis.** A clean user story with clear acceptance criteria. No frills.
4. **Design the variant.** A visual, narrative or micro-copy change.
5. **Launch the test.** The A/B test went live through Remote Config, with no new version sent for app store review.
6. **Accept the verdict.** Keep what converts and drop what doesn’t, with no emotional attachment. Then start again.

## III. Anatomy of the flow: give before you ask

Learning a language is a drag. Paying to learn one is even worse. That’s why onboarding had one primary psychological job: deliver real value and get the user invested before showing them a single dollar sign.

{{< img src="onboarding/value.png" alt="Line chart of perceived value rising across the onboarding: welcome, promise, your shows, your level and your plan. It peaks at the first paywall, which comes right after the personal plan, then dips slightly at the soft landing." caption="Promise and personalization first. The price comes later." >}}

> Promise and personalization first. The price comes later.

Right from screen two, we made our core promise loud and clear: **you’re going to learn with the content you actually love**. Before mentioning subscriptions, users picked their go-to shows (House, Suits, Futurama), set their level, and chose a daily goal. Grounding the setup in their favorite media gave users an immediate sense that the app understood them.

**Welcome and the first promise.** First impressions can’t be shy. From the second screen on, we made the core promise clear: you’ll learn with the content you actually love.

**Personalization as an emotional anchor.** Before any mention of subscriptions, users pick their favorite shows (House, Suits, Futurama), set their level and choose a daily goal. This isn’t data collection for the sake of it. The goal is for them to feel: “this app already knows who I am.”

**The first paywall.** The ask comes right after we show users their personalized learning plan, when perceived value is at its peak. We cut the cognitive load down to three simple options (Lifetime, Annual and Monthly), highlighted the main one and removed the fear with a direct message: no commitment, cancel anytime.

**The warm off ramp.** And if they didn’t buy on the first attempt? No hard feelings. We gave them a soft landing with free lessons and coupons so the app could keep proving its worth across their first week.

## IV. Testing in the Dark (and Resisting Dark Patterns)

The best part about running tests every week is that you get permission to question everything — even the tiny details that usually trigger holy wars in design meetings.

{{< img src="onboarding/paywall.png" alt="Generic paywall screen with three plans, Lifetime, Annual and Monthly, the first one tagged Most popular. Two callouts point to less cognitive load and to the line No commitment. Cancel anytime. under the button." caption="The paywall shows up right after the user sees a plan made for them." >}}

**The close button on the paywall.** Take the paywall exit button (the little ‘X’). The constant internal struggle in design is avoiding the temptation to fool ourselves with dark patterns — hiding the exit, obscuring the ‘X’, or trying to trick the user into staying. It’s easy to confuse accidental conversion with genuine intent.

We pinned the ‘X’ right at the top, completely visible, all the time. You’d think giving people a clear, honest way out would ruin conversion, but transparency actually lowered rejection. When you stop trying to deceive users, they stop feeling trapped, and they explore with real confidence.

**Conversational onboarding.** We also tried throwing out standard forms for a chat-style setup where the app’s character asked about your goals in a quick back-and-forth. Turning setup into a conversation made the whole thing feel way less like homework.

{{< img src="onboarding/chat.png" alt="Before and after. A checkbox form asking why you want to learn, next to two chat screens where a tutor avatar asks the same questions and the user answers by tapping options. Labeled as concept screens." caption="The character asks, the user answers. And before the paywall, a three-month plan." >}}

## V. What’s Left After the Dust Settles

Measuring design with metrics can sound a bit cold, but people’s actions on a screen don’t lie.

If I had to distill this whole journey into three simple truths I live by now, they’d be these:

1. **Every screen has one single job.** If it doesn’t add value, personalize the setup, or ask for a decision, it’s just pretty noise. Cut it.
2. **Speed of experimentation beats design intuition every time.** Running live tests quickly cures the arrogance of thinking you know what people want before you see them use it.
3. **Onboarding is just a continuous conversation.** It doesn’t stop when someone lands on the home screen; that’s just chapter one.

Citlallihg designs digital products with a focus on strategy and UX. More case studies on Behance: [@citlallihg](https://www.behance.net/citlallihg).