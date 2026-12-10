---
title: "MASS: five AI agents that argue like a founding team"
summary: "Why I built a multi-agent startup simulator, and how it taught me system design."
publishedAt: "2026-06-13"
tags: ["ai", "agents", "langgraph", "mass"]
readingTime: "2 min read"
draft: false
linkedinUrl: "https://www.linkedin.com/posts/mayankmalik263_i-realized-something-frustrating-this-summer-activity-7471530155954401280-YSHJ"
---

I realized something frustrating this summer.

Everyone says:

"Build a startup."

But nobody tells you what to do after the idea.

As a student, I don't have a CEO sitting next to me.

I don't have a product manager.

I don't have a finance advisor.

I don't have a marketing team.

And while ChatGPT, Claude, and Gemini are great, they're built for everyone.

I wanted something that felt like it was built specifically for startup thinking.

So I decided to build it myself.

Over the last month, I built MASS.

A Multi Agent Startup Simulator.

You give it a startup idea.

Something like:

"Launch a fitness app."

Then five AI agents start acting like a founding team.

The CEO creates the vision.

Finance challenges the budget.

Marketing questions the acquisition strategy.

Product cuts unnecessary features.

Sales pushes back on unrealistic assumptions.

A Supervisor agent watches the debate and forces them to reach consensus before moving forward.

What started as a side project quickly became an obsession.

I thought I was building an AI application.

Turns out I was learning system design.

The hardest part wasn't prompting the agents.

It was figuring out:

How should agents communicate?

How do they share memory?

How do you track disagreements?

How do you stop five LLMs from producing five completely different realities?

The best part?

I killed two birds with one stone.

I got to build something I genuinely wanted for myself.

And I finally had an excuse to dive deep into LangGraph and multi agent architectures.

Right now MASS is only a CLI application.

My next goal is to turn it into a complete product with a proper UI, API, and evaluation framework so anyone can use it to pressure test startup ideas.

As I move from my 2nd year into my 3rd year of Computer Science, this has easily been one of the most interesting things I've built so far.

GitHub link in the comments.

If you had access to a team of AI founders, what startup idea would you make them debate first?

---

_First posted on [LinkedIn](https://www.linkedin.com/posts/mayankmalik263_i-realized-something-frustrating-this-summer-activity-7471530155954401280-YSHJ)._
