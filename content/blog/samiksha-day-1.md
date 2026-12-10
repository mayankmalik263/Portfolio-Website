---
title: "Samiksha, day 1: AI that reads the annual report"
summary: "My Arthaton 2026 entry: AI agents that read Indian stock filings and cite every claim."
publishedAt: "2026-11-12"
tags: ["ai", "agents", "samiksha", "build-in-public"]
readingTime: "1 min read"
draft: false
linkedinUrl: "https://www.linkedin.com/posts/mayankmalik263_buildinpublic-arthaton2026-ai-activity-7526735180338839552-74Fc"
---

most people buying stocks in india never open the 300-page annual report behind them.

so i’m building something that does.

day 1 of 10. samiksha (समीक्षा, “critical review”), my entry for arthaton 2026.

you enter an NSE stock.

AI agents read the filings, argue the bull and bear case, and write a plain-english briefing.

every claim cited. no buy or sell tips. on purpose.

today:

- fastapi backend talking to qwen 3.8 27b via the bharatcode api
- first agent live: fundamentals. every claim has to name its source document
- bare next.js page. type a ticker, get a briefing

what broke:

i asked qwen for json in a fixed shape.

it kept sending the shape back instead of an answer.

fix → show it a filled-in example → skip the junk → retry once

honest status: it’s reading one fake sample note, not real filings. real reports tomorrow.

would you trust a briefing more if every line pointed to its source?

---

_First posted on [LinkedIn](https://www.linkedin.com/posts/mayankmalik263_buildinpublic-arthaton2026-ai-activity-7526735180338839552-74Fc)._
