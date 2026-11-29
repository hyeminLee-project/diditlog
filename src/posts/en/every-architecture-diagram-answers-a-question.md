---
title: Every Architecture Diagram Answers a Question.
subtitle: Start with the question, not the boxes.
date: 2026-11-29
series: Engineering Log
number: "001"
category: learn
topic: System Design · Engineering Lessons
---

## I redrew the same system all week

I was asked to draw one system's architecture as three options. I submitted a draft, got feedback, revised it, and got feedback again. A week went by that way.

At first I thought my diagrams weren't good enough. I added boxes, tidied the arrows, and matched the colors. The diagrams got more polished, but the feedback kept coming.

<div class="todo">[YOUR SCENE: the question a reviewer asked that changed your thinking]</div>

Looking back, drawing skill wasn't the problem. I was drawing without having decided what the diagram was supposed to answer.

## An architecture diagram is an answer to a question

Every architecture diagram answers some question with a picture. That was the biggest lesson of this work.

People in a review don't admire the diagram. Each of them arrives with something they want to know and looks for the answer in the picture: "How is this different from what we have?", "If it fails, what stops?", "How much do we have to build from scratch?"

If the diagram answers that question, it works. If it doesn't, no amount of accuracy saves it. An accurate diagram and a useful diagram turned out to be different things.

Think of maps. A subway map answers "Where do I transfer?" and a hiking map answers "How steep is it?" Both draw the same land, yet neither can stand in for the other.

## Change the question and the diagram changes

The same system produces completely different diagrams for different questions. Take a fictional food delivery service.

| Question | Who asks | What to draw | What to leave out |
| --- | --- | --- | --- |
| How does a single order get processed? | A developer who just joined | The order in which the request flows | Server counts, cost |
| If payments go down, how much stops? | An operations engineer | Dependencies and how far a failure spreads | Screen layouts, API details |
| Where do Option A and Option B differ? | A decision maker | Shared parts faded, differences emphasized | Detail in the parts both options share |
| What is new and what is reused? | The person estimating the work | What is new, existing, or modified | The order of data flow |

<figure class="view">
<div class="label">VIEW 01 · REQUEST FLOW</div>
<div class="question">How does a single order get processed?</div>
<div class="steps">
<div class="step"><b>1 → Customer app</b><span>Places the order</span></div>
<div class="step"><b>2 → Order service</b><span>Creates and tracks the order</span></div>
<div class="step"><b>3 → Payment service</b><span>Authorizes the payment</span></div>
<div class="step"><b>4 → Restaurant system</b><span>Accepts and prepares the order</span></div>
<div class="step"><b>5 → Dispatch service</b><span>Assigns a nearby rider</span></div>
<div class="step"><b>6 → Notification service</b><span>Updates the customer on status</span></div>
</div>
</figure>

<figure class="view">
<div class="label">VIEW 02 · OPTION COMPARISON</div>
<div class="question">Where do Option A and Option B differ?</div>
<div class="shared">Shared area, identical in both options, so drawn small: Customer app · Order service · Payment service · Restaurant system · Notification service</div>
<div class="options">
<div class="option"><b>Option A · Build dispatch in-house</b><span>New to build: dispatch service, rider app</span><span>We set the rider assignment rules</span><span>We own operations and incident response</span></div>
<div class="option"><b>Option B · Outsource dispatch</b><span>New to build: delivery partner integration</span><span>Assignment follows partner policy</span><span>Lighter operations, but adds a fee</span></div>
</div>
<figcaption>A fictional example for illustration, not a real client system.</figcaption>
</figure>

Both diagrams show the same service. The first answers how an order is processed and the second answers how the two options differ; neither can replace the other.

The third row was my case. In a diagram comparing options, what the reader wants is the difference. But I had put my effort into drawing each option as a complete page of its own, so readers had to flip between three pages and find the differences themselves.

Once I separated the shared area from the parts that change, the diagrams got simpler. There were fewer boxes, and more got across.

## Symptoms of a diagram drawn without a question

- **The boxes keep multiplying.** With no rule for what to leave out, you put in everything you know.
- **The review drifts.** The diagram answers no particular question, so everyone asks a different one.
- **Revisions never end.** Each round of feedback bends the diagram toward a different question.
- **It needs a long verbal explanation.** If the explanation runs long, the diagram isn't answering.

## Now I write the question before I draw

1. **Decide who will read it.** Developers, operators, and decision makers each want to know different things.
2. **Write that person's question in one sentence.** It should fit the form "This diagram answers ___."
3. **Make that sentence the diagram's title.** Write "Where do Option A and Option B differ?" instead of "System Architecture."
4. **Remove anything that doesn't answer the question.** Even when it's correct.
5. **Two questions means two diagrams.** Try to fit both on one page and it blurs again.

Checking is simple too. Show the diagram with no explanation and ask, "What question do you think this answers?" If the reply matches the question I wrote down, it passes.

## Closing

Drawing architecture well started with choosing the question well. Boxes and arrows came after.

<p class="closing">"What question am I answering right now?" _</p>
