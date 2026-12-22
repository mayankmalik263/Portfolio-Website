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
