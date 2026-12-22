// Content of the home page (Round 4 final: Commit Graph look, bento tiles, Cobalt ruler and facts).
// Every fact comes from Mayank's GitHub profile README, his project READMEs or his LinkedIn.
// Do not add numbers that are not in those sources.

export type Lane = "main" | "work" | "build" | "lead";

/** Lane colours of the commit graph. One colour per kind of work. */
export const LANES: Record<Lane, { x: number; name: string }> = {
  main: { x: 20, name: "main" },
  work: { x: 44, name: "work" },
  build: { x: 66, name: "build" },
  lead: { x: 88, name: "leadership" },
};

export const COMMITS: {
  hash: string;
  msg: string;
  lane: Lane;
  when: string;
  title: string;
  body: string;
}[] = [
  {
    hash: "a1f3c2e",
    msg: "ship KASA Office v1 @ KASA Traders",
    lane: "work",
    when: "Nov 2026",
    title: "KASA Office, release 1 is live",
    body: "The internal system that replaces WhatsApp groups and shared Excel sheets.",
  },
  {
    hash: "9be71d4",
    msg: "build Parakh for BharatCode",
    lane: "build",
    when: "2026",
    title: "Parakh, an AI co-founder",
    body: "Four agents plan a startup idea in rupees. A Critic finds the weak points.",
  },
  {
    hash: "3c08a9b",
    msg: "APIx @ Smart India Hackathon",
    lane: "build",
    when: "2026",
    title: "APIx, a daily airfare index",
    body: "30 fares a day, each linked to its raw data. Built with my team.",
  },
  {
    hash: "e44f190",
    msg: "Newcycl: top-2 intern",
    lane: "work",
    when: "Jun to Jul 2026",
    title: "One of the 2 top interns at Newcycl",
    body: "I delivered 2 production websites, mostly solo.",
  },
  {
    hash: "0d2b6aa",
    msg: "merge: VP @ UPES IET",
    lane: "lead",
    when: "2026",
    title: "Vice President, UPES IET",
    body: "I built a 13-member team from zero and closed two sponsors.",
  },
  {
    hash: "5f61e07",
    msg: "init: hello world (2024)",
    lane: "main",
    when: "2024",
    title: "Where it started",
    body: "B.Tech CSE at UPES Dehradun.",
  },
];

export const RELEASES = [
  { tag: "top-2-intern", name: "Top-2 intern", line: "Newcycl" },
  { tag: "bharatcode-2026", name: "BharatCode Build League 2026", line: "Parakh" },
  { tag: "sih-2026", name: "Smart India Hackathon 2026", line: "APIx, with my team" },
  { tag: "unstop-sponsor", name: "Unstop as sponsor", line: "2 UPES IET events" },
];

export const STATEMENT =
  "Multi-agent systems, shipped as full stack products.";

/** GitHub activity on 19 Dec 2026. These figures go stale: update them from the profile. */
export const ACTIVITY = { contributions: "1,215", since: "October 2024" };

export type Branch = {
  branch: string;
  name: string;
  slug: string;
  img: string;
  alt: string;
  line: string;
  links: { label: string; href: string }[];
};

export const BIG_BRANCHES: Branch[] = [
  {
    branch: "feat/parakh",
    name: "Parakh",
    slug: "parakh",
    img: "/projects/parakh/01-home-page.webp",
    alt: "Parakh home page",
    line: "An AI co-founder for student founders in India.",
    links: [
      { label: "Live demo", href: "https://parakh-xyz.vercel.app" },
      { label: "Code", href: "https://github.com/mayankmalik263/parakh" },
    ],
  },
  {
    branch: "feat/agent-fleet",
    name: "Agent Fleet",
    slug: "agent-fleet",
    img: "/projects/agent-fleet/dashboard.png",
    alt: "Agent Fleet dashboard",
    line: "Turns Claude Code into a team of agents you can watch.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/agent-fleet" }],
  },
];

export const SMALL_BRANCHES: Branch[] = [
  {
    branch: "feat/outreach-agent",
    name: "Outreach Agent",
    slug: "outreach-agent",
    img: "/projects/outreach-agent/01-readme-overview.webp",
    alt: "Outreach Agent README overview",
    line: "Finds founders and drafts one personal email for each.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/outreach-agent" }],
  },
  {
    branch: "feat/apix",
    name: "APIx",
    slug: "apix",
    img: "/projects/apix/03-the-booking-curve.webp",
    alt: "APIx booking curve chart",
    line: "A daily airfare price index for India.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/apix-airfare-index" }],
  },
  {
    branch: "feat/samiksha",
    name: "Samiksha",
    slug: "samiksha",
    img: "/projects/samiksha/03-the-analyst-council.webp",
    alt: "Samiksha analyst council diagram",
    line: "An AI research desk for Indian stocks.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/Samiksha" }],
  },
  {
    branch: "client/waffle-da",
    name: "Waffle Da!",
    slug: "waffle-da",
    img: "/projects/waffle-da/01-home-page.webp",
    alt: "Waffle Da! home page",
    line: "Ordering website and app. More than 100 live orders.",
    links: [{ label: "Live site", href: "https://waffleda.in/" }],
  },
];

/**
 * Jobs on the ruler. `s` and `e` count months from the start of June 2026 (0) to the end of December (7).
 * `open` marks the job that still runs.
 */
export const JOBS: {
  org: string;
  role: string;
  when: string;
  s: number;
  e: number;
  open?: boolean;
  points: string[];
}[] = [
  {
    org: "Newcycl",
    role: "Full Stack Intern, top-2",
    when: "Jun to Jul 2026",
    s: 0,
    e: 2,
    points: ["One of the 2 top interns. 2 production websites, mostly solo."],
  },
  {
    org: "Launch7",
    role: "CRO and Head of Internal Systems",
    when: "Aug to Sep 2026",
    s: 2,
    e: 4,
    points: ["Built launch7.in (about 15 pages), its backend and the admin panel."],
  },
  {
    org: "SYNK",
    role: "AI Intern",
    when: "Sep 2026",
    s: 3,
    e: 4,
    points: [],
  },
  {
    org: "KASA Traders",
    role: "Tech Intern, Dubai (hybrid)",
    when: "Nov 2026 to now",
    s: 5,
    e: 7,
    open: true,
    points: ["I build KASA Office, the internal system. Release 1 is live."],
  },
];

export const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const LEAD = [
  { role: "Vice President, UPES IET", impact: "Built a 13-member team from zero" },
  { role: "Lead Enabler, UPES", impact: "About 100 AIML students" },
  { role: "Senior Mentor, UPES", impact: "About 60 first-year students" },
  { role: "Class Representative, B.Tech CSE", impact: "About 60 students" },
  { role: "PR and Sponsorship Head, IEEE CIS and Manthan", impact: "National-level event" },
  { role: "Head Boy, Model School Rohtak", impact: "About 1,160 students" },
];

/** The ruled list under "Dehradun, with a team in Dubai" (after the Cobalt Ledger board). */
export const FACTS = [
  { k: "Now", v: "Tech Intern, KASA Traders" },
  { k: "Studying", v: "B.Tech CSE, UPES (2028)" },
  { k: "Languages", v: "Python, TypeScript, Java, C++" },
  { k: "AI", v: "Claude API, MCP, LangGraph, RAG, XGBoost" },
  { k: "Product", v: "Next.js, React, FastAPI, Supabase, Postgres" },
  { k: "Certificates", v: "IIT Roorkee E&ICT, Google Cloud, Goldman Sachs job simulation" },
];
