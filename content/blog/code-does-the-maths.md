---
title: "Code does the maths"
summary: "Five rules I use so that an AI app never gets the last word on a number."
publishedAt: "2026-12-03"
tags: ["ai", "llm", "parakh", "samiksha"]
readingTime: "2 min read"
draft: false
linkedinUrl: "https://www.linkedin.com/posts/mayankmalik263_code-does-the-math-activity-7534119264153382912-ZWgx"
---

if an AI tool does the maths in your pitch deck, your runway can be wrong and still look perfect.

₹8,000 in savings. ₹2,500 a month in costs.

that's 3.2 months of runway.

simple division. a model can still write "12 months" with total confidence, and nothing in the sentence looks off.

so in the 2 AI apps i built this november, the model never gets the last word on a number.

here's the setup. steal it for your next build.

- the model writes words. code does the maths.

in Parakh, 4 agents plan a startup in rupees. then plain Python recomputes runway, break-even, monthly revenue and cost per customer, and overwrites every number they got wrong.

- every claim needs a source.

in Samiksha, each line about a stock carries the exact quote and page number from the annual report.

- check that quote in code.

if it isn't in the document, the claim's gone.

- block what the app must never say.

a firewall catches buy, sell and target-price language, plus any number the model made up.

- give it one filled-in example.

i asked qwen for json in a fixed shape. it sent the empty shape back. very confident. very empty. one real example and one retry fixed it.

boring code around a smart model. that's the part i'd trust with money.

if your team needs a tool where the numbers have to be right, i build these. DM me.

---

_First posted on [LinkedIn](https://www.linkedin.com/posts/mayankmalik263_code-does-the-math-activity-7534119264153382912-ZWgx)._
