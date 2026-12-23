// Content of the About page. Mayank's own facts, from career.json, the blog and projects.json.
// Layout and motion of the page follow eliotbesson.com/about since 22 Dec 2026; no text comes from there.

export const HERO = {
  /** One entry per line of the big title. */
  lines: ["I’m Mayank, AI/ML engineer", "& full-stack builder", "based in Dehradun, India"],
  photo: { src: "/img/about-hero.webp", alt: "Portrait of Mayank Malik" },
};

/** Also the categories of /projects: `id` is the `category` in projects.json and the link target. */
export const SERVICES = [
  {
    id: "agents" as const,
    title: ["AI agents", "& LLM apps"],
    text: "Multi-agent systems with LangGraph, MCP and FastAPI. Plain code checks every number before a user sees it.",
    images: ["/projects/parakh/01-home-page.webp", "/projects/agent-fleet/03-v1-dashboard.webp", "/projects/agent-fleet/04-v1-simple.webp"],
  },
  {
    id: "web" as const,
    title: ["Full-stack", "web apps"],
    text: "Next.js and React sites and apps, from the first layout to a live deploy that loads fast on a phone.",
    images: ["/projects/waffle-da/01-home-page.webp", "/projects/rawbin/01-home-page.webp", "/projects/zero-to-modern-ai/01-sign-in-portal.webp"],
  },
  {
    id: "data" as const,
    title: ["Machine learning", "& data"],
    text: "Classifiers and data pipelines, measured on a fixed test set: air quality, network traffic and airfares.",
    images: ["/projects/apix/02-when-to-book.webp", "/projects/aqi/04-results.webp", "/projects/mac/04-deliveries.webp"],
  },
];

export const TEAMS = [
  { name: "KASA Traders", logo: "/logos/kasa_traders_logo.jpg" },
  { name: "Launch7", logo: "/logos/launch7_logo.jpg" },
  { name: "SYNK", logo: "/logos/synk_logo.jpg" },
  { name: "NewCycl", logo: "/logos/newcycl_logo.jpg" },
  { name: "UPES IET Community", logo: "/logos/upes_iet_logo.jpg" },
  { name: "IEEE CIS", logo: "/logos/ieeecis_logo.jpg" },
  { name: "Manthan", logo: "/logos/manthan_the_marketing_club_of_upes_logo.jpg" },
  { name: "UPES", logo: "/logos/upesdehradun_logo.jpg" },
  { name: "UPES ACM", logo: "/logos/acm-logo.jpg" },
  { name: "UPES CSI", logo: "/logos/csi-logo.jpg" },
  { name: "UPES SPE", logo: "/logos/spe-logo.jpg" },
  { name: "OPEN Community", logo: "/logos/open_community_logo.jpg" },
  { name: "IIT Roorkee", logo: "/logos/iit.png" },
];

/** The card deck. `big` is the fact in large type; every fact is in career.json, education.json or the blog. */
export const RECOGNITION: {
  name: string;
  who: string;
  big: string;
  text: string;
  logo?: string;
  color: string;
  images?: string[];
  /** [label, page] */
  links?: [string, string][];
}[] = [
  {
    name: "Vice President, UPES IET",
    who: "UPES IET Community",
    big: "VP",
    text: "of the community now. First I built its 13-person PR and sponsorship team, and brought in two sponsors: Unstop and Coffee Dose.",
    logo: "/logos/upes_iet_logo.jpg",
    color: "var(--g-lead)",
  },
  {
    name: "SRIJAN Social Internship",
    who: "UPES",
    big: "100+",
    text: "students managed across 3 batches. Changemaker and Lead Changemaker badges, then Senior Mentor on faculty recommendation.",
    logo: "/logos/upesdehradun_logo.jpg",
    color: "var(--g-work)",
  },
  {
    name: "Full-stack internship",
    who: "NewCycl",
    big: "Top 2",
    text: "interns of the batch, for two production websites.",
    logo: "/logos/newcycl_logo.jpg",
    color: "var(--g-build)",
    images: ["/projects/rawbin/01-home-page.webp"],
    links: [["See Rawbin.in", "/projects/rawbin-in"]],
  },
  {
    name: "Best Batch Representative",
    who: "UPES ACM",
    big: "20+",
    text: "registrations from across the campus, and the award for the best representative of a batch.",
    logo: "/logos/acm-logo.jpg",
    color: "var(--g-lead)",
  },
  {
    name: "Hackathons",
    who: "BharatCode and SIH 2026",
    big: "2 entries",
    text: "Parakh at BharatCode Build League. APIx at Smart India Hackathon, with a team.",
    color: "var(--g-ink)",
    images: ["/projects/parakh/01-home-page.webp", "/projects/apix/01-index.webp"],
    links: [
      ["See Parakh", "/projects/parakh"],
      ["See APIx", "/projects/apix"],
    ],
  },
  {
    name: "Data Science and AI program",
    who: "E&ICT Academy, IIT Roorkee",
    big: "9 months",
    text: "of data science, machine learning and AI, with a capstone project at the end.",
    logo: "/logos/iit.png",
    color: "var(--g-work)",
  },
];

/** The solar system: first the sun (Mayank), then one planet for each team. `people` is the number of dots in its ring. */
export const ROLES: { name: string; big: string; role: string; org: string; logo?: string; wideLogo?: true; color: string; people: number; text: string }[] = [
  {
    name: "Me",
    big: "Mayank",
    role: "AI/ML engineering student and full-stack builder",
    org: "Dehradun, with a team in Dubai",
    color: "var(--g-work)",
    people: 0,
    text: "I am the sun here, and each planet is a team that counted on me. The first one is my school, where I was Head Boy. The last one is the company in Dubai that I build software for now. Each dot around a planet is one person. Click a planet to read its story, or drag to turn the system.",
  },
  {
    name: "Model School",
    big: "~1,160",
    role: "Head Boy",
    org: "Model School, Rohtak",
    logo: "/logos/model_school_rohtak_logo.jpg",
    color: "#eeeae3",
    people: 1160,
    text: "I was elected Head Boy for about 1,160 students, from Nursery to Grade 12. For one year, I was the link between the students and the teachers. I led the daily assemblies and the meetings of the student council. I also organised the big events of the school.",
  },
  {
    name: "UPES careers",
    big: "~100",
    role: "Lead Enabler",
    org: "UPES, SAMARTH internship program",
    logo: "/logos/upesdehradun_logo.jpg",
    color: "#7db4ff",
    people: 100,
    text: "I helped about 100 second-year AIML students to get internships. I was their link to the Career Services department, and I answered their questions. I interviewed, chose and mentored 3 Enablers. Together we followed the work of three batches at the same time.",
  },
  {
    name: "SRIJAN",
    big: "~60",
    role: "Senior Mentor",
    org: "UPES, SRIJAN social internship",
    logo: "/logos/upesdehradun_logo.jpg",
    color: "#f0a35e",
    people: 60,
    text: "I supervised the full social internship of about 60 students. I made sure that each student did the work, and that the work was good for the community. I also picked the Change Makers who ran the program for the first-year batches. The faculty recommended me for this role after my first year.",
  },
  {
    name: "UPES IET",
    big: "13",
    role: "PR & Sponsorship Head, now Vice President",
    org: "UPES IET Community",
    logo: "/logos/upes_iet_logo.jpg",
    wideLogo: true,
    color: "#c9a6ff",
    people: 13,
    text: "I built a 13-person PR, sponsorship and social media team from nothing. I trained the team, shared out the work and checked its quality. We brought in Unstop and Coffee Dose as sponsors for two flagship events, System Crash and Carlsen Checkmate. In July 2026, I became Vice President.",
  },
  {
    name: "KASA Traders",
    big: "1 system",
    role: "Tech Intern",
    org: "KASA Traders, Dubai (hybrid)",
    logo: "/logos/kasa_traders_logo.jpg",
    color: "#7db4ff",
    people: 0,
    text: "I build the internal system of the company. One app replaces its WhatsApp groups and shared Excel sheets: attendance, tasks, CRM and sales approvals. Every change goes to an audit log that nobody can edit, and encrypted backups run every night. I started in the sales team, and after 25 days the company moved me to tech.",
  },
];

/** The five newest projects, by the last work on GitHub (checked on 23 Dec 2026). Newest first. `video` plays on the main screen in the hall. Each project needs a 3D object in `gallery-objects.ts` and a place in `BAYS`. */
export const WORKS = [
  {
    slug: "outreach-agent",
    name: "Outreach Agent",
    tags: ["MCP + Next.js", "Personal project"],
    images: ["/projects/outreach-agent/04-app-review.webp", "/projects/outreach-agent/05-app-draft-evidence.webp", "/projects/outreach-agent/07-app-chat.webp"],
    video: "/projects/outreach-agent/demo.mp4",
    color: "#f0a35e",
    text: "An AI cold-email agent that you drive from Claude. It finds founders, checks their work emails and reads their sites. Then it writes one personal draft for each person. You approve each email, and your own Gmail sends at most 10 a day.",
  },
  {
    slug: "apix",
    name: "APIx",
    tags: ["Airfare data + Python", "Smart India Hackathon 2026"],
    images: ["/projects/apix/01-index.webp", "/projects/apix/02-when-to-book.webp", "/projects/apix/03-price-trail.webp"],
    color: "#7db4ff",
    text: "A daily price index of airfares in India. It records 30 fares a day, on 6 routes and in 5 booking windows. Every published value leads back to the raw answer that it came from.",
  },
  {
    slug: "agent-fleet",
    name: "Agent Fleet",
    tags: ["MCP + FastAPI", "Personal project"],
    images: ["/projects/agent-fleet/03-v1-dashboard.webp", "/projects/agent-fleet/04-v1-simple.webp", "/projects/agent-fleet/05-v1-light.webp"],
    color: "#c9a6ff",
    text: "Turns Claude Code into a team of AI agents that you can watch and steer. One model plans the task, you approve the plan, and other agents build it on a new Git branch. A live dashboard shows every step.",
  },
  {
    slug: "samiksha",
    name: "Samiksha",
    tags: ["AI agents + stock data", "Personal project"],
    images: ["/projects/samiksha/04-council.webp", "/projects/samiksha/05-sources.webp", "/projects/samiksha/06-verdict.webp"],
    video: "/projects/samiksha/demo.mp4",
    color: "#7fd6b0",
    text: "Reads the filings, earnings calls and news of a company. A council of AI analysts argues both sides, and one briefing cites its source for every claim. It gives no tips to buy or sell.",
  },
  {
    slug: "parakh",
    name: "Parakh",
    tags: ["AI agents + Next.js", "BharatCode Build League 2026"],
    images: ["/projects/parakh/01-home-page.webp", "/projects/parakh/02-four-agents-one-critic.webp", "/projects/parakh/04-deck-check.webp"],
    color: "#f5c84b",
    text: "An AI co-founder for student founders in India. Four AI agents plan an idea in rupees, and plain Python checks every number again. Then a Critic finds the weak points.",
  },
];
