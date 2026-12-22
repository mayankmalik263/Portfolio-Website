import type { Lane } from "@/data/home";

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
};
