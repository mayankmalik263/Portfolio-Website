// Content of the About page. Mayank's own facts, from career.json, the blog and projects.json.
// Layout and motion of the page follow eliotbesson.com/about since 22 Dec 2026; no text comes from there.

export const HERO = {
  /** One entry per line of the big title. */
  lines: ["I’m Mayank, AI/ML engineer", "& full-stack builder", "based in Dehradun, India"],
  photo: { src: "/img/about-hero.webp", alt: "Portrait of Mayank Malik" },
};

export const SERVICES = [
  {
    title: ["AI agents", "& LLM apps"],
    text: "Multi-agent systems with LangGraph, MCP and FastAPI. Plain code checks every number before a user sees it.",
    images: ["/projects/parakh/01-home-page.webp", "/projects/agent-fleet/dashboard.png", "/projects/mass/01-home-page.webp"],
  },
  {
    title: ["Full-stack", "web apps"],
    text: "Next.js and React sites and apps, from the first layout to a live deploy that loads fast on a phone.",
    images: ["/projects/waffle-da/01-home-page.webp", "/projects/rawbin/01-home-page.webp", "/projects/zero-to-modern-ai/01-sign-in-portal.webp"],
  },
  {
    title: ["Machine learning", "& data"],
    text: "Classifiers and data pipelines, measured on a fixed test set: air quality, network traffic and airfares.",
    images: ["/projects/apix/03-the-booking-curve.webp", "/projects/aqi/01-executive-summary.webp", "/projects/mac/02-architecture.webp"],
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

/** Each group: what, then one or more [with whom, result] rows. The picture slides in on hover. */
export const RECOGNITION: { name: string; image: string; items: [string, string][] }[] = [
  {
    name: "SRIJAN Social Internship",
    image: "/logos/upesdehradun_logo.jpg",
    items: [
      ["UPES", "Changemaker badge"],
      ["UPES", "Lead Changemaker badge"],
      ["UPES", "Senior Mentor, on faculty recommendation"],
    ],
  },
  { name: "Full-stack internship", image: "/logos/newcycl_logo.jpg", items: [["NewCycl", "Top 2 interns of the batch"]] },
  { name: "Batch representative", image: "/logos/acm-logo.jpg", items: [["UPES ACM", "Best Batch Representative"]] },
  {
    name: "Hackathons",
    image: "/projects/parakh/01-home-page.webp",
    items: [
      ["BharatCode Build League 2026", "Entry: Parakh"],
      ["Smart India Hackathon 2026", "Team entry: APIx (SIH26056)"],
    ],
  },
  { name: "Certification", image: "/logos/iit.png", items: [["IIT Roorkee, E&ICT Academy", "Data Science and AI program"]] },
];

export const ROLES = [
  {
    text: "I built a 13-person PR, sponsorship and social media team from nothing. We brought in Unstop and Coffee Dose as sponsors for two flagship events.",
    role: "PR & Sponsorship Head, now Vice President",
    org: "UPES IET Community",
    logo: "/logos/upes_iet_logo.jpg",
  },
  {
    text: "I supervised the SRIJAN internship for about 60 students, and I picked the Change Makers who ran it for the first-year batches.",
    role: "Senior Mentor",
    org: "UPES",
    logo: "/logos/upesdehradun_logo.jpg",
  },
  {
    text: "I helped about 100 second-year AIML students get internships, and I mentored 3 Enablers across three batches.",
    role: "Lead Enabler",
    org: "UPES",
    logo: "/logos/upesdehradun_logo.jpg",
  },
  {
    text: "I build the internal system of the company: tasks, CRM, sales approvals and an audit log that nobody can edit, with nightly encrypted backups.",
    role: "Tech Intern",
    org: "KASA Traders",
    logo: "/logos/kasa_traders_logo.jpg",
  },
  {
    text: "I was elected Head Boy for about 1,160 students. I led the student council and the daily assemblies, and organised the big school events.",
    role: "Head Boy",
    org: "Model School, Rohtak",
    logo: "/logos/model_school_rohtak_logo.jpg",
  },
];

export const WORKS = [
  {
    slug: "parakh",
    name: "Parakh",
    tags: ["AI agents + Next.js", "BharatCode Build League 2026"],
    images: ["/projects/parakh/01-home-page.webp", "/projects/parakh/02-four-agents-one-critic.webp", "/projects/parakh/04-deck-check.webp"],
  },
  {
    slug: "agent-fleet",
    name: "Agent Fleet",
    tags: ["MCP + FastAPI", "Personal project"],
    images: ["/projects/agent-fleet/dashboard.png", "/projects/agent-fleet/network.png", "/projects/agent-fleet/01-run-history.webp"],
  },
  {
    slug: "mass",
    name: "MASS",
    tags: ["LangGraph + Groq", "Personal project"],
    images: ["/projects/mass/01-home-page.webp", "/projects/mass/02-who-writes-what.webp", "/projects/mass/05-sample-dashboard.webp"],
  },
  {
    slug: "waffle-da",
    name: "Waffle Da!",
    tags: ["React + TypeScript", "Client project"],
    images: ["/projects/waffle-da/01-home-page.webp", "/projects/waffle-da/02-menu.webp", "/projects/waffle-da/03-fresh-food-campus-delivery.webp"],
  },
];
