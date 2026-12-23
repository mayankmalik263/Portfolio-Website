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
  lane: Lane;
  when: string;
  title: string;
  body: string;
  /** Name in the list of the hero tree. */
  short: string;
  /** Logo, or the project picture when there is a slug. */
  img: string;
  /** Project page. */
  slug?: string;
}[] = [
  {
    hash: "a1f3c2e",
    short: "KASA Office",
    img: "/logos/kasa_traders_logo.jpg",
    lane: "work",
    when: "Nov 2026",
    title: "KASA Office, release 1 is live",
    body: "An internal business system that replaces WhatsApp groups and shared Excel sheets: roles, attendance, a task board, CRM and a sales pipeline. 82 automated tests pass.",
  },
  {
    hash: "9be71d4",
    short: "Parakh",
    img: "/projects/parakh/01-home-page.webp",
    slug: "parakh",
    lane: "build",
    when: "2026",
    title: "Parakh, an AI co-founder",
    body: "Four AI agents plan a startup idea in rupees, plain Python rechecks every number, and a Critic finds the weak points. Built for BharatCode Build League 2026.",
  },
  {
    hash: "3c08a9b",
    short: "APIx",
    img: "/projects/apix/01-index.webp",
    slug: "apix",
    lane: "build",
    when: "2026",
    title: "APIx, a daily airfare index",
    body: "A route-level airfare price index for India, built with my team for Smart India Hackathon 2026 (SIH26056). 30 fares a day, each linked to its raw data.",
  },
  {
    hash: "e44f190",
    short: "Newcycl",
    img: "/logos/newcycl_logo.jpg",
    lane: "work",
    when: "Jun to Jul 2026",
    title: "One of the 2 top interns at Newcycl",
    body: "In a cohort with students from IITs and NITs. I delivered 2 production websites, mostly solo, including live reels and an SEO rework for rawbin.in.",
  },
  {
    hash: "0d2b6aa",
    short: "UPES IET",
    img: "/logos/upes_iet_logo.jpg",
    lane: "lead",
    when: "2026",
    title: "Vice President, UPES IET",
    body: "As PR and Sponsorship Head I built a 13-member team from zero and closed Unstop and Coffee Dose as sponsors.",
  },
  {
    hash: "5f61e07",
    short: "Where it started",
    img: "/logos/upesdehradun_logo.jpg",
    lane: "main",
    when: "2024",
    title: "Where it started",
    body: "B.Tech CSE at UPES Dehradun. 1,215 contributions on GitHub since October 2024.",
  },
];

export const RELEASES = [
  { tag: "top-2-intern", lane: "work", name: "Top-2 intern", line: "Newcycl, in a cohort with students from IITs and NITs." },
  { tag: "bharatcode-2026", lane: "build", name: "BharatCode Build League 2026", line: "Built Parakh, an AI co-founder." },
  { tag: "sih-2026", lane: "build", name: "Smart India Hackathon 2026", line: "Built APIx (SIH26056) with my team." },
  { tag: "unstop-sponsor", lane: "lead", name: "Unstop as sponsor", line: "Closed “Powered By” for 2 UPES IET events." },
];

export const STATEMENT =
  "I build multi-agent systems with Claude, MCP, LangGraph and FastAPI, and I ship them as full stack products with Next.js and Supabase.";

/** GitHub activity on 23 Dec 2026. These figures go stale: update them from the profile. */
export const ACTIVITY = {
  contributions: "1,247",
  since: "October 2024",
  streak: "30 days",
  /** Contributions for each day of the last 26 weeks. The first day is a Sunday. */
  first: "2026-06-28",
  days: [24, 2, 7, 19, 9, 22, 4, 5, 4, 1, 10, 15, 11, 14, 5, 6, 14, 6, 12, 3, 8, 4, 32, 16, 1, 26, 11, 9, 0, 0, 17, 4, 0, 0, 0, 12, 7, 0, 4, 0, 0, 8, 6, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 7, 4, 0, 0, 0, 24, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 13, 0, 7, 20, 18, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 16, 6, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 44, 12, 49, 0, 0, 53, 36, 0, 0, 0, 0, 15, 0, 7, 0, 2, 0, 9, 0, 0, 0, 14, 9, 0, 0, 1, 0, 26, 5],
};

export type Branch = {
  branch: string;
  name: string;
  slug: string;
  line: string;
  proof?: string;
  links: { label: string; href: string }[];
};

export const BRANCHES: Branch[] = [
  {
    branch: "feat/parakh",
    name: "Parakh",
    slug: "parakh",
    line: "Your own AI co-founder for student founders in India. Four agents plan an idea in rupees, plain Python rechecks every number, and a Critic finds the weak points.",
    proof: "110 tests pass. Plan time cut by 53%. 0 unfixed math errors in the eval set.",
    links: [
      { label: "Live demo", href: "https://parakh-xyz.vercel.app" },
      { label: "Code", href: "https://github.com/mayankmalik263/parakh" },
    ],
  },
  {
    branch: "feat/agent-fleet",
    name: "Agent Fleet",
    slug: "agent-fleet",
    line: "A team of Claude Code agents that you can watch and steer. Opus plans, you approve, Sonnet and Haiku agents build, and a live dashboard shows every call.",
    proof: "326 tests pass. MCP server with 17 tools. A planned run went from 241k to 88k tokens.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/agent-fleet" }],
  },
  {
    branch: "feat/outreach-agent",
    name: "Outreach Agent",
    slug: "outreach-agent",
    line: "Finds founders, verifies their work emails and writes one personal draft each. You approve; your Gmail sends.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/outreach-agent" }],
  },
  {
    branch: "feat/apix",
    name: "APIx",
    slug: "apix",
    line: "A daily airfare price index for India: 30 fares a day over 6 routes and 5 booking windows.",
    links: [
      { label: "Live demo", href: "https://apix-fz3l.onrender.com" },
      { label: "Code", href: "https://github.com/mayankmalik263/apix-airfare-index" },
    ],
  },
  {
    branch: "feat/samiksha",
    name: "Samiksha",
    slug: "samiksha",
    line: "An AI research desk for Indian stocks. A council of analysts argues the bull and bear case and cites every claim.",
    links: [{ label: "Code", href: "https://github.com/mayankmalik263/Samiksha" }],
  },
  {
    branch: "client/waffle-da",
    name: "Waffle Da!",
    slug: "waffle-da",
    line: "Ordering web app and mobile app for a live food brand. More than 100 live orders processed.",
    links: [{ label: "Live site", href: "https://waffleda.in/" }],
  },
];

/**
 * Jobs on the ruler. `s` and `e` count months from the start of June 2026 (0) to the end of December (7).
 * `open` marks the job that still runs.
 */
export const JOBS: {
  org: string;
  logo: string;
  role: string;
  when: string;
  s: number;
  e: number;
  open?: boolean;
  points: string[];
}[] = [
  {
    org: "Newcycl",
    logo: "/logos/newcycl_logo.jpg",
    role: "Full Stack Intern, top-2",
    when: "Jun to Jul 2026",
    s: 0,
    e: 2,
    points: [
      "Named one of the 2 top-performing interns. I delivered 2 production websites, mostly solo.",
      "rawbin.in: live Instagram reels through a server API route, an SEO rework over 11 routes, a PWA and dark mode fixes.",
    ],
  },
  {
    org: "Launch7",
    logo: "/logos/launch7_logo.jpg",
    role: "CRO and Head of Internal Systems",
    when: "Aug to Sep 2026",
    s: 2,
    e: 4,
    points: [
      "Built the full launch7.in site by hand (about 15 pages) and its live Supabase backend.",
      "Built the internal admin panel end to end and led the pivot to the CapabilityPacks product.",
    ],
  },
  {
    org: "SYNK",
    logo: "/logos/synk_logo.jpg",
    role: "AI Intern",
    when: "Sep 2026",
    s: 3,
    e: 4,
    points: ["Artificial intelligence internship."],
  },
  {
    org: "KASA Traders",
    logo: "/logos/kasa_traders_logo.jpg",
    role: "Tech Intern, Dubai (hybrid)",
    when: "Nov 2026 to now",
    s: 5,
    e: 7,
    open: true,
    points: [
      "I build KASA Office, the internal system for a home textiles and furniture trading company. Release 1 is live.",
      "Every rule is checked again on the server, and every change goes to an audit log that cannot be edited.",
      "Nightly encrypted backups on GitHub Actions with a monthly restore check. 82 automated tests pass.",
    ],
  },
];

export const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const LEAD = [
  {
    role: "Vice President, UPES IET Community",
    impact:
      "As PR and Sponsorship Head, built a 13-member team from zero. Closed Unstop and Coffee Dose for System Crash and Carlsen Checkmate.",
  },
  {
    role: "Lead Enabler, UPES",
    impact: "Bridge between Career Services and about 100 AIML students in the SAMARTH internship program. Selected and led 3 Enablers.",
  },
  {
    role: "Senior Mentor, UPES",
    impact: "Supervised the SRIJAN internship cycle for about 60 first-year students. Picked by direct faculty recommendation.",
  },
  { role: "Class Representative, B.Tech CSE", impact: "Elected for a class of about 60 students (Aug 2024 to Dec 2025)." },
  {
    role: "PR and Sponsorship Head, IEEE CIS and Manthan",
    impact: "Lead point of contact for external teams at Riwaayat-e-Prastav, a national-level event.",
  },
  { role: "Head Boy, Model School Rohtak", impact: "Represented about 1,160 students." },
];

/** The list under the picture "Dehradun, with a team in Dubai". Each name has its place in `cities-scene.tsx`. */
export const FACTS = [
  { k: "Now", v: "Tech Intern at KASA Traders, Dubai (hybrid). I build their internal business system." },
  { k: "Studying", v: "B.Tech CSE at UPES Dehradun (2028), and Data Science and AI at IIT Roorkee E&ICT." },
  { k: "Languages", v: "Python, TypeScript, JavaScript, Java, C, C++" },
  { k: "AI and agents", v: "Claude API, MCP, LangGraph, RAG, XGBoost, scikit-learn, pandas" },
  { k: "Product", v: "Next.js, React, Node.js, FastAPI, Tailwind CSS, Vite" },
  { k: "Data and tools", v: "Supabase, Postgres, SQLite, MongoDB, Firebase, Git, Vercel, Linux, Figma" },
  {
    k: "Certificates",
    v: "Data Science and AI (IIT Roorkee E&ICT), Introduction to Generative AI (Google Cloud), Internal Audit Job Simulation (Goldman Sachs), AWS Summit India",
  },
];
