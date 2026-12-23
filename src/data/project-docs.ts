type Lane = "main" | "work" | "build" | "lead";

/** Diagram and tables of a project page, keyed by project slug. They replace pictures of a README. */
export type FlowStep = { lane: string; name: string; detail: string; tool?: string };
export type DocTable = { title: string; head: string[]; rows: string[][] };
export type ProjectDoc = {
  /** One column of the graph for each lane, left to right. */
  lanes: { id: string; label: string; color: Lane }[];
  steps: FlowStep[];
  features: DocTable;
  /** Smaller tables, shown side by side. */
  more: DocTable[];
};

export const PROJECT_DOCS: Record<string, ProjectDoc> = {
  parakh: {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "agents", label: "AI agents", color: "build" },
      { id: "code", label: "Plain Python", color: "lead" },
    ],
    steps: [
      { lane: "you", name: "Type one line", detail: "“Notes and PYQ papers for my college, sold to juniors before exams.” Then answer 5 to 7 quick questions." },
      { lane: "code", name: "Set the limits", detail: "Turns the answers into a profile: market, currency, type of founder, budget and time.", tool: "build_profile" },
      { lane: "agents", name: "Strategist", detail: "Decides who pays and why, names real competitors and cuts the scope." },
      { lane: "agents", name: "Builder", detail: "Picks the stack, the tools, the first features and the first 10 steps." },
      { lane: "code", name: "Check the prices", detail: "Writes the checked price of each known tool into the plan and adds costs that the Builder forgot.", tool: "price_build" },
      { lane: "agents", name: "Economics", detail: "Sets the price, the monthly burn, the runway, break-even and targets for Day 30, 60 and 90." },
      { lane: "agents", name: "Growth", detail: "Plans the channels, the first 10 customers and a cold message that is ready to send." },
      { lane: "code", name: "Fix the maths", detail: "Recomputes each number that has one right answer, then runs 19 checks on the whole plan.", tool: "autofix_math" },
      { lane: "agents", name: "Critic", detail: "Judges what code cannot: is the plan realistic, clear and still your idea?" },
      { lane: "code", name: "Send it back or finish", detail: "A serious problem goes back to the agent that owns it, for two rounds at most." },
      { lane: "you", name: "Get the plan", detail: "A plan with the Critic's verdict and a checklist, saved in your dashboard." },
    ],
    features: {
      title: "What it does",
      head: ["Feature", "How it works"],
      rows: [
        ["Student mode", "The default is a student in India: an MVP of ₹15,000 at most, running costs under ₹10,000 a month and about 15 hours a week."],
        ["Deck check", "Drop in up to 3 slides. Python recomputes the numbers on them and shows the formula for each wrong one."],
        ["Checked tool prices", "A list of 58 tools, each with its source page and the date of the check. Other prices are marked as unverified."],
        ["Ask the agents", "Ask a follow-up, for example “@Economics what if I charge ₹99?”, in English or Hinglish."],
        ["Your own AI", "BharatCode is the default. You can also use your own key for OpenAI, Claude, Gemini or OpenRouter."],
        ["Live progress", "You see each agent start and finish, and each number that code corrects."],
        ["Cost of each plan", "One line shows the model, the calls, the tokens and the time."],
      ],
    },
    more: [
      {
        title: "Measured on 12 ideas",
        head: ["Per plan", "Result"],
        rows: [
          ["Tokens", "24,458, down from 32,336"],
          ["Time", "136 seconds, down from 290"],
          ["Maths errors not fixed", "0, down from 0.17"],
          ["Tools with no cost line", "0, down from 2.6"],
          ["Prices that match the list", "115 of 120, up from 50 of 72 (all plans)"],
        ],
      },
      {
        title: "Built with",
        head: ["Layer", "Choice"],
        rows: [
          ["Agents", "LangGraph, with a Pydantic schema for each part of the plan"],
          ["Model", "qwen-3.8-27b on BharatCode"],
          ["API", "FastAPI, with Server-Sent Events for the live run"],
          ["App", "Next.js 16, React 19, TypeScript"],
          ["Data and sign-in", "Supabase. Each plan is private until you share it"],
        ],
      },
    ],
  },
  "agent-fleet": {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "claude", label: "Claude agents", color: "build" },
      { id: "app", label: "The app", color: "lead" },
    ],
    steps: [
      { lane: "you", name: "Give a task", detail: "Choose a project folder, describe the change and set a token budget." },
      { lane: "claude", name: "Plan", detail: "Opus reads the files that the task touches. It writes a brief for each agent and the build order.", tool: "propose_plan" },
      { lane: "you", name: "Approve the plan", detail: "Read the plan and approve it, or ask for changes. In a planned run, no code is written before this." },
      { lane: "app", name: "Start the agents", detail: "Makes a new Git branch and starts each agent as its own short Claude Code session, stage by stage." },
      { lane: "claude", name: "Build and test", detail: "Sonnet agents write the code. A Haiku agent writes and runs the tests." },
      { lane: "app", name: "Check each command", detail: "Allows it, asks you or denies it. Build and test commands run at once.", tool: "approve_tool_use" },
      { lane: "you", name: "Allow or deny", detail: "Git changes and deletes wait for you in the dashboard." },
      { lane: "claude", name: "Review", detail: "An optional reviewer reads the changes and can ask for one round of fixes." },
      { lane: "app", name: "Report the result", detail: "Lists what each agent did, the verdict, the changed files and the tokens." },
      { lane: "you", name: "Commit", detail: "Check the branch, then commit it yourself." },
    ],
    features: {
      title: "What it does",
      head: ["Feature", "How it works"],
      rows: [
        ["Live agent graph", "Agents appear under the orchestrator when they start. Open one to see its steps and file changes."],
        ["Quick or planned", "One Sonnet agent does a small change at once. A larger one gets a plan that you approve."],
        ["Token budget", "Each run has a limit, and the run stops when it reaches it."],
        ["Stop button", "One click and one confirmation end every agent of a run. The files stay."],
        ["Research runs", "Agents search the web, check the links and return files, not only a report. You can ask follow-ups."],
        ["Website pack", "Website tasks get design rules, motion recipes and 84 ready-made effects."],
        ["Works from Claude Code", "17 MCP tools write to the same event log as the dashboard."],
        ["Honest numbers", "A value that is not reported shows “Not available”, not a guess."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Layer", "Choice"],
        rows: [
          ["Dashboard", "Next.js 16, TypeScript, React Flow"],
          ["API", "FastAPI, with Server-Sent Events for live updates"],
          ["Agents", "Claude Code sessions: Opus plans, Sonnet and Haiku work"],
          ["Tools", "An MCP server with 17 tools"],
          ["Data", "SQLite, with one ordered event log"],
          ["Tests", "326 pass. No test calls a real model"],
        ],
      },
      {
        title: "What keeps it safe",
        head: ["Risk", "Protection"],
        rows: [
          ["Code you did not want", "A planned run builds nothing before you approve the plan."],
          ["Risky commands", "Git changes and deletes wait for you. With no answer, they are denied after one hour."],
          ["A push to GitHub", "git push is always denied."],
          ["Access from outside", "The API listens only on your own computer."],
          ["Leaked secrets", "Secrets are removed from the stored events and logs."],
        ],
      },
    ],
  },
  "outreach-agent": {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "claude", label: "Claude", color: "build" },
      { id: "app", label: "The app", color: "lead" },
    ],
    steps: [
      { lane: "you", name: "Ask", detail: "“Find 10 founders of small AI startups in Bengaluru and draft internship emails.”" },
      { lane: "claude", name: "Find people", detail: "Searches for people in plain language and skips duplicates.", tool: "find_leads" },
      { lane: "claude", name: "Verify emails", detail: "Tries three providers, cheapest first. Only addresses on the company's own domain pass.", tool: "find_emails" },
      { lane: "claude", name: "Read the business", detail: "Collects public evidence: site pages, job posts and the tools the company uses.", tool: "scan_business" },
      { lane: "claude", name: "Name one problem", detail: "Picks one repeated manual task and quotes the proof.", tool: "save_problems" },
      { lane: "app", name: "Check the quotes", detail: "Rejects any quote that is not word for word in the saved source." },
      { lane: "claude", name: "Write the draft", detail: "Writes one email about that one task. Claude's work stops here.", tool: "save_draft" },
      { lane: "you", name: "Approve", detail: "Read it, edit it, then approve or skip. Claude has no tool to approve or send." },
      { lane: "app", name: "Send from your Gmail", detail: "One email every 45 to 90 seconds, at most 10 a day." },
    ],
    features: {
      title: "What it does",
      head: ["Feature", "How it works"],
      rows: [
        ["Problem-first emails", "Each sales email is about one repeated task of that business, with quotes from public sources."],
        ["Draft checks", "A sales draft needs a problem card and an opt-out line, and it can hold one link at most."],
        ["Follow-ups", "One short reply in the same Gmail thread after 4 working days. It counts toward the daily limit."],
        ["Reply check", "A reply cancels the follow-up. A bounce marks the lead as failed. The app never reads the email text."],
        ["In-app chat", "Claude Code runs inside the app with the outreach tools only. It cannot open files or run commands."],
        ["Campaigns in Markdown", "The pitch and the rules of each campaign are in a text file, so I can change them without code."],
        ["More than one way in", "The tools run in Claude Code and in the app's chat. After a deploy, claude.ai and the Claude mobile app can use them too."],
        ["Stats", "Reply rate by campaign, by type of problem and by confidence."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Layer", "Choice"],
        rows: [
          ["App", "Next.js 16, React 19, TypeScript"],
          ["Agent", "Claude through MCP, so the app needs no model API key"],
          ["Database", "Supabase Postgres, which also holds the send queue"],
          ["Lead data", "Firecrawl"],
          ["Email", "Gmail API with Google OAuth"],
        ],
      },
      {
        title: "What keeps it safe",
        head: ["Risk", "Protection"],
        rows: [
          ["AI sends without you", "No send or approve tool exists. Only the signed-in owner can approve."],
          ["Double sends", "The queue locks one email at a time in the database."],
          ["Invented evidence", "The server checks every quote against the saved source."],
          ["Stolen connector link", "It needs a token, and a token needs the owner's consent (OAuth 2.1 with PKCE)."],
          ["Hidden text on websites", "Scraped pages are marked as data, not as instructions."],
        ],
      },
    ],
  },
  samiksha: {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "agents", label: "AI agents", color: "build" },
      { id: "code", label: "Plain Python", color: "lead" },
    ],
    steps: [
      { lane: "you", name: "Pick a stock", detail: "Choose one of six large Indian companies, for example TCS or Reliance." },
      { lane: "code", name: "Collect the sources", detail: "The annual report, the earnings call, five years of financials and 30 days of news." },
      { lane: "code", name: "Cut and index", detail: "Splits the text into short excerpts and finds the right ones for each question.", tool: "bge-small" },
      { lane: "agents", name: "Three analysts", detail: "Fundamentals, Earnings call and News read their own sources at the same time." },
      { lane: "code", name: "Check every quote", detail: "A finding stays only when its quote is word for word in the source.", tool: "firewall" },
      { lane: "agents", name: "Bull and Bear", detail: "Each makes the strongest case for one side. They see checked findings only." },
      { lane: "agents", name: "Replies and Risk", detail: "Each side answers the other, while Risk looks for weak points in both." },
      { lane: "agents", name: "Chief", detail: "Weighs both sides and writes one balanced briefing." },
      { lane: "code", name: "Final check", detail: "Compares the numbers with the sources and blocks buy, sell and target-price language.", tool: "guardrail" },
      { lane: "you", name: "Read the briefing", detail: "Open any number beside a claim to see the exact quote and its page." },
    ],
    features: {
      title: "What it does",
      head: ["Feature", "How it works"],
      rows: [
        ["Live council", "You see each agent start, finish and hand over its findings while the briefing is written."],
        ["A quote for each claim", "A small number beside the claim opens the quote and a link to the source page."],
        ["Both sides", "The briefing shows the case for, the case against and where each side could be wrong."],
        ["Red flags", "Falling revenue, rising debt and similar facts are at the top of the page."],
        ["Honest gaps", "It lists what the analysts looked for and did not find in the sources."],
        ["Replay", "A saved briefing plays again in seconds and does not use the AI model."],
        ["No tips", "It explains a company. It never tells you to buy or sell."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Layer", "Choice"],
        rows: [
          ["Interface", "Next.js 15, React 19, Tailwind CSS 4"],
          ["Server", "FastAPI, with live events (SSE)"],
          ["Model", "Qwen 3.8 27B through the BharatCode API"],
          ["Search", "Local bge-small embeddings and cosine search in NumPy"],
          ["Data", "BSE filings, yfinance and Google News"],
        ],
      },
      {
        title: "What keeps it honest",
        head: ["Risk", "Protection"],
        rows: [
          ["Invented quote", "Code compares each quote with the excerpt that it cites."],
          ["Wrong number", "Every number in a claim must be in the source."],
          ["Investment advice", "Words such as \"multibagger\" and \"target price\" are blocked in code."],
          ["Agents that agree too fast", "Two agents must argue opposite sides, and Risk tests both."],
        ],
      },
    ],
  },
  "delhi-ncr-aqi-classification-engine": {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "data", label: "Data", color: "build" },
      { id: "model", label: "Model", color: "lead" },
    ],
    steps: [
      { lane: "data", name: "Join two datasets", detail: "One history of Delhi NCR air and one set from 2025, both from Kaggle.", tool: "pandas" },
      { lane: "data", name: "Use the same names", detail: "Gives the same reading the same column name in both files." },
      { lane: "data", name: "Make three levels", detail: "Good is an AQI up to 100, Poor is 101 to 300, and Bad is above 300." },
      { lane: "model", name: "Train", detail: "200 small decision trees learn from 80% of the readings.", tool: "XGBoost" },
      { lane: "model", name: "Test", detail: "The other 20% checks the model: 98.7% of 50,845 readings are correct." },
      { lane: "you", name: "Enter a reading", detail: "Type seven values in the terminal, or pick a random, a smog or a clear-air example." },
      { lane: "model", name: "Give the level", detail: "Shows the level and how sure the model is of each one." },
    ],
    features: {
      title: "Try three days",
      head: ["Reading", "What the saved model says"],
      rows: [
        ["Clean monsoon day", "PM2.5 20, PM10 45, CO 0.6: Good, 100% sure."],
        ["Dusty winter day", "PM2.5 150, PM10 280, CO 1.2: Bad, 99.6% sure."],
        ["Heavy winter smog", "PM2.5 380, PM10 520, CO 3.5: Bad, 100% sure."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["Language", "Python"],
          ["Final model", "XGBoost: 200 trees, depth 7"],
          ["Data work", "pandas and scikit-learn"],
          ["Charts", "Matplotlib and Seaborn"],
          ["Interface", "Terminal"],
        ],
      },
      {
        title: "What I learned",
        head: ["Step", "Result"],
        rows: [
          ["One dataset only", "A model that learns from the first dataset is right for about 57% of the second. XGBoost and Random Forest give the same result."],
          ["The cause", "The two datasets score the same air differently. A test on later months alone still gives more than 98%."],
          ["Both datasets", "With both in the training, 98.7% of the test readings are correct."],
          ["Main signals", "PM10, CO and PM2.5 carry about 97% of the weight. The weather adds little."],
          ["Worst mistake", "In the test, no Good reading was called Bad, and no Bad reading was called Good."],
        ],
      },
    ],
  },
  "ml-enhanced-dynamic-mac-protocol-optimization": {
    lanes: [
      { id: "devices", label: "Devices", color: "work" },
      { id: "channel", label: "Radio channel", color: "build" },
      { id: "model", label: "Model", color: "lead" },
    ],
    steps: [
      { lane: "devices", name: "Place the devices", detail: "Puts each device at a random point in a field of 500 by 500 metres." },
      { lane: "devices", name: "Create traffic", detail: "Packets arrive at random. Sometimes the rate jumps to five times the normal rate." },
      { lane: "channel", name: "Send with Slotted ALOHA", detail: "Each device sends at the start of a 1 ms slot and does not listen first.", tool: "0.1 s" },
      { lane: "channel", name: "Count the collisions", detail: "Each signal needs time to travel. Two signals that overlap are lost.", tool: "SimPy" },
      { lane: "model", name: "Choose the protocol", detail: "Reads the network size, the traffic and the collision rate, then picks a protocol.", tool: "Random Forest" },
      { lane: "channel", name: "Continue with the choice", detail: "CSMA/CA listens first and waits a random time when the channel is busy." },
      { lane: "model", name: "Report", detail: "Prints the packets created, the deliveries and the collisions." },
    ],
    features: {
      title: "The two protocols",
      head: ["Protocol", "How it works"],
      rows: [
        ["Slotted ALOHA", "Send at the next slot. Simple and good for a quiet network, but busy devices collide often."],
        ["CSMA/CA", "Listen, wait, then send. The waiting time grows after each failed try. Wi-Fi uses the same idea."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["Simulator", "Python and SimPy"],
          ["Classifier", "scikit-learn Random Forest, 100 trees"],
          ["Channel", "1 Mbps, packets of 250 bytes"],
          ["Charts", "Matplotlib and Seaborn"],
          ["Interface", "Terminal"],
        ],
      },
      {
        title: "What we found",
        head: ["Question", "Answer"],
        rows: [
          ["Which one wins?", "CSMA/CA, as soon as the network gets busy. On a quiet network, both are almost equal."],
          ["What does the model choose?", "CSMA/CA, each time. It was the best choice in all 150 training examples."],
          ["What comes next?", "Training examples where ALOHA wins, so that the model has a real choice to learn."],
        ],
      },
    ],
  },
  hub: {
    lanes: [
      { id: "me", label: "Me", color: "work" },
      { id: "tablet", label: "Tablet", color: "build" },
      { id: "laptop", label: "Laptop", color: "lead" },
    ],
    steps: [
      { lane: "laptop", name: "Compile the engines", detail: "Builds llama.cpp and whisper.cpp for the 32-bit Cortex-A7 chip of the tablet.", tool: "Android NDK" },
      { lane: "laptop", name: "Install over USB", detail: "Sends the app, the page and the two models to the tablet.", tool: "adb" },
      { lane: "tablet", name: "Show the dashboard", detail: "The app is the home screen. It opens one page with the clock, the weather, the attendance and the dog." },
      { lane: "me", name: "Ask by voice", detail: "Tap the microphone and speak. The sound stays on the tablet." },
      { lane: "tablet", name: "Turn speech into text", detail: "Cuts the silence, then Whisper writes the words.", tool: "whisper.cpp" },
      { lane: "tablet", name: "Choose the model", detail: "Online it is GLM. Offline it is the small model on the tablet.", tool: "llama-server" },
      { lane: "me", name: "Read the answer", detail: "The answer has the name of the model that wrote it." },
    ],
    features: {
      title: "What is on the screen",
      head: ["Tile", "What it does"],
      rows: [
        ["AI chat", "Answers with an online or an offline model."],
        ["Attendance", "A browser extension on the laptop sends the numbers to the tablet."],
        ["Exams", "Shows the next exam and counts the days."],
        ["Desk dog", "Bit, a small 3D dog that sleeps and wakes up."],
        ["Books", "A reader that explains a word when you tap it."],
        ["Music and touch deck", "Controls the laptop from the tablet."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["App", "Java, on Android 7"],
          ["Screen", "HTML, CSS, JavaScript and Three.js"],
          ["Offline chat", "LFM2.5 350M on llama.cpp"],
          ["Offline voice", "Whisper on whisper.cpp"],
          ["Laptop helper", "Python"],
        ],
      },
      {
        title: "Kept safe",
        head: ["What", "How"],
        rows: [
          ["API key", "Only the app can read it. The page cannot."],
          ["Voice", "It never leaves the tablet."],
          ["Offline model", "Only the tablet itself can reach it."],
          ["Sync", "The laptop must send a secret code."],
        ],
      },
    ],
  },
  "momo-pool-point": {
    lanes: [
      { id: "student", label: "Student", color: "work" },
      { id: "owner", label: "Owner", color: "build" },
      { id: "app", label: "The app", color: "lead" },
    ],
    steps: [
      { lane: "owner", name: "Open the shop", detail: "One tap on Open. Students see it at once." },
      { lane: "student", name: "Scan the QR code", detail: "The poster opens the live page. No login and no install." },
      { lane: "app", name: "Show the tables", detail: "Shows the free tables, the minutes of each game and the number of people who wait.", tool: "Realtime Database" },
      { lane: "owner", name: "Start a table", detail: "A tap on the table starts its timer." },
      { lane: "app", name: "Count the bill", detail: "₹3 for each full minute." },
      { lane: "owner", name: "Take the money", detail: "Tap Paid, and the table is free again. Undo works for 15 seconds." },
      { lane: "student", name: "Walk over", detail: "Only when a table is free." },
    ],
    features: {
      title: "What it does",
      head: ["Feature", "How it works"],
      rows: [
        ["Live status", "Every phone changes at the same time when the owner taps."],
        ["Queue", "The owner sets how many people wait."],
        ["Announcement", "One line to all students."],
        ["Old status warning", "After three hours without a change, the page says that the status can be old."],
        ["Poster", "An A4 page with the QR code, ready to print."],
        ["Like an app", "Students and the owner can put it on the home screen."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["Page", "One HTML file, with plain CSS and JavaScript"],
          ["Live data", "Firebase Realtime Database"],
          ["Owner login", "Firebase Authentication"],
          ["Hosting", "Firebase Hosting"],
        ],
      },
      {
        title: "Kept safe",
        head: ["What", "How"],
        rows: [
          ["Writing", "Only the account of the owner can change the status."],
          ["Wrong data", "The database rules check every field."],
          ["Closing by mistake", "Undo brings all tables back."],
        ],
      },
    ],
  },
  "energy-forecast": {
    lanes: [
      { id: "you", label: "You", color: "work" },
      { id: "data", label: "Data", color: "build" },
      { id: "model", label: "Model", color: "lead" },
    ],
    steps: [
      { lane: "data", name: "Read the meter", detail: "One home near Paris, from December 2006 to November 2010. The minutes become hours.", tool: "pandas" },
      { lane: "data", name: "Split by time", detail: "The oldest 70% is for learning, the next 15% for tuning and the newest 15% for the test." },
      { lane: "data", name: "Make windows", detail: "24 hours go in, the next hour comes out. A window with a missing hour is left out." },
      { lane: "model", name: "Learn", detail: "Small filters move along the day and learn its shape.", tool: "1D CNN" },
      { lane: "you", name: "Pick an hour", detail: "Type the meter reading too, if you have one." },
      { lane: "model", name: "Forecast", detail: "Shows the next hour in kW, with a range that held 90% of the errors in tuning." },
      { lane: "model", name: "Give a warning", detail: "A miss above 1.86 kW is flagged. In tuning, only 1 in 100 hours missed by so much." },
    ],
    features: {
      title: "The error of each model",
      head: ["Model", "Average error on the test"],
      rows: [
        ["Same as the last hour", "0.388 kW"],
        ["NumPy network, plain steps", "0.357 kW"],
        ["NumPy network, momentum", "0.337 kW"],
        ["PyTorch network, same layers", "0.342 kW"],
        ["1D CNN without the time of day", "0.355 kW"],
        ["1D CNN, final model", "0.331 kW"],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["Language", "Python"],
          ["Networks", "NumPy and PyTorch"],
          ["Screen", "HTML and the standard Python server"],
          ["Data", "UCI household power data (CC BY 4.0), by Hébrail and Bérard"],
        ],
      },
      {
        title: "Warnings, on planted faults",
        head: ["Measure", "Result"],
        rows: [
          ["Alarms that were right", "64%"],
          ["Faults that it found", "50%"],
          ["Where the faults came from", "Spikes and drops, added to 2% of the test hours"],
        ],
      },
    ],
  },
  agenda: {
    lanes: [
      { id: "host", label: "Host", color: "work" },
      { id: "all", label: "Everyone", color: "build" },
      { id: "game", label: "The game", color: "lead" },
    ],
    steps: [
      { lane: "host", name: "Open a room", detail: "Pick a game mode and the anime, then set the money and the team size." },
      { lane: "all", name: "Join with the code", detail: "2 to 4 players, each on their own phone or laptop." },
      { lane: "game", name: "Show a character", detail: "One random card, with its role and one line about it." },
      { lane: "all", name: "Bid or pass", detail: "Bids go up live. A pass is final for that character." },
      { lane: "game", name: "Sell it", detail: "When all others pass, the top bid wins. Each move is one transaction.", tool: "Firebase" },
      { lane: "game", name: "Judge the teams", detail: "Strongest against strongest, then the team power, then the bonds." },
      { lane: "all", name: "Argue", detail: "The verdict shows every duel and every point." },
    ],
    features: {
      title: "Six ways to play",
      head: ["Mode", "How it works"],
      rows: [
        ["Anime Draft", "A live auction for each character."],
        ["Sealed Bid", "One secret bid each. All bids flip at the same time."],
        ["Squad Builder", "Buy a fighter, a tank, a support and a brain with $15."],
        ["Build Your Fighter", "One character for each skill, from $1 to $5."],
        ["Mystery Box", "Three closed boxes. Pick one, then see what you missed."],
        ["Gamble Draft", "This villain, or the next one that you cannot see?"],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Part", "Choice"],
        rows: [
          ["Screens", "Expo and React Native Web, in TypeScript"],
          ["Live rooms", "Firebase Realtime Database"],
          ["Ratings", "Python scripts"],
          ["Checks", "A test file plays the rules of the game"],
        ],
      },
      {
        title: "Credits",
        head: ["What", "From"],
        rows: [
          ["Character pictures", "AniList. They belong to their owners."],
          ["Power levels", "Compared with the VS Battles Wiki"],
          ["Idea of the draft", "The reels of @laysboys_"],
        ],
      },
    ],
  },
  jade: {
    lanes: [
      { id: "me", label: "Me", color: "work" },
      { id: "ai", label: "AI", color: "build" },
      { id: "engine", label: "Engine", color: "lead" },
    ],
    steps: [
      { lane: "me", name: "Describe the next part", detail: "I said what the engine must do next, in plain English." },
      { lane: "ai", name: "Write the Java", detail: "AI wrote the code for the window, the renderer, the editor and the physics parts." },
      { lane: "me", name: "Run it and look", detail: "I ran each build, looked at the result and sent the problems back." },
      { lane: "engine", name: "Open the window", detail: "Starts a window and an OpenGL 3.3 context.", tool: "LWJGL" },
      { lane: "engine", name: "Draw the scene", detail: "Draws up to 1,000 sprites in one batch, into a picture of 1920 by 1080.", tool: "GLSL" },
      { lane: "engine", name: "Draw the editor", detail: "Puts that picture in the middle of the editor panels.", tool: "Dear ImGui" },
      { lane: "me", name: "Edit the level", detail: "Move, scale and colour the objects, then save the level to a file.", tool: "level.json" },
    ],
    features: {
      title: "What is in it",
      head: ["Part", "What it does"],
      rows: [
        ["Scene list", "Shows every object in the level. Select one to edit it."],
        ["Inspector", "Changes the position, the size, the rotation and the colour of the object."],
        ["Game view", "Shows the level inside the editor."],
        ["Save and load", "Writes the level to a JSON file and reads it back."],
        ["Physics parts", "Bodies and colliders on JBox2D. The demo level does not use them yet."],
      ],
    },
    more: [
      {
        title: "Built with",
        head: ["Layer", "Choice"],
        rows: [
          ["Language", "Java 17"],
          ["Graphics", "LWJGL 3 and OpenGL 3.3"],
          ["Editor", "Dear ImGui"],
          ["Physics", "JBox2D"],
          ["Save files", "GSON"],
        ],
      },
      {
        title: "Who did what",
        head: ["Work", "By"],
        rows: [
          ["Java code", "AI, all of it"],
          ["Direction and testing", "Me"],
          ["Inspiration", "The GamesWithGabe engine tutorials"],
        ],
      },
    ],
  },
};

/** How a project grew, oldest stage first. Shown as a small bento on its page. */
export type Stage = { when: string; name: string; text: string; points: string[]; image?: { src: string; alt: string } };

export const PROJECT_JOURNEY: Record<string, Stage[]> = {
  "agent-fleet": [
    {
      when: "25 Nov 2026",
      name: "Only a researcher",
      text: "The first agents could read and research. They sent back a short summary and changed nothing.",
      points: ["Read only", "3 agents", "Live graph"],
      image: { src: "/projects/agent-fleet/00-first-version.webp", alt: "The first Agent Fleet dashboard: an orchestrator, a researcher and a reviewer" },
    },
    {
      when: "1 Dec 2026",
      name: "Real output",
      text: "Runs began to end with a full answer and real files, such as Markdown reports that you can open and download.",
      points: ["Final report", "Markdown files", "Web research", "Follow-up questions"],
    },
    {
      when: "17 Dec 2026",
      name: "Works in your code",
      text: "Version 1 opens a project on your computer, plans the change, waits for your approval and builds it on a new Git branch.",
      points: ["Local projects", "Plan approval", "Token budget", "Stop button"],
      image: { src: "/projects/agent-fleet/03-v1-dashboard.webp", alt: "Agent Fleet version 1: a finished coding run with nine agents" },
    },
  ],
};
