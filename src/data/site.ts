// Mayank's own content. Nothing here comes from the reference site.

export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: string;
  href: string;
  /** Slug of the project page (`/projects/<page>`). */
  page: string;
  images: { src: string; alt: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "parakh",
    page: "parakh",
    name: "Parakh",
    kind: "AI agents + Next.js",
    context: "BharatCode Build League 2026",
    href: "https://parakh-xyz.vercel.app",
    images: [{ src: "/work/parakh.png", alt: "Parakh home page" }],
  },
  {
    slug: "agent-fleet",
    page: "agent-fleet",
    name: "Agent Fleet",
    kind: "MCP + FastAPI",
    context: "Personal project",
    href: "https://github.com/mayankmalik263/agent-fleet",
    images: [
      { src: "/work/agent-fleet.png", alt: "Agent Fleet dashboard" },
      { src: "/work/agent-fleet-network.png", alt: "Agent Fleet agent network" },
    ],
  },
  {
    slug: "mass",
    page: "mass",
    name: "MASS",
    kind: "LangGraph + Groq",
    context: "Personal project",
    href: "https://mass-sim.vercel.app/",
    images: [{ src: "/work/mass.webp", alt: "MASS home page" }],
  },
  {
    slug: "waffle-da",
    page: "waffle-da",
    name: "Waffle Da!",
    kind: "React + TypeScript",
    context: "Client project",
    href: "https://waffleda.in/",
    images: [{ src: "/work/waffle-da.webp", alt: "Waffle Da! home page" }],
  },
  {
    slug: "rawbin",
    page: "rawbin-in",
    name: "Rawbin.in",
    kind: "Next.js + Framer Motion",
    context: "Built at NewCycl",
    href: "https://rawbin.in/",
    images: [{ src: "/work/rawbin.webp", alt: "Rawbin.in home page" }],
  },
];

// One tile for every screenshot, for the hero row and the stack.
export const SHOTS = PROJECTS.flatMap((p) =>
  p.images.map((img) => ({ ...img, name: p.name, kind: p.kind, href: p.href })),
);

export const EMAIL = "mayankmalik263@gmail.com";
export const LINKS = {
  github: "https://github.com/mayankmalik263",
  repos: "https://github.com/mayankmalik263?tab=repositories",
  linkedin: "https://www.linkedin.com/in/mayankmalik263/",
  posts: "https://www.linkedin.com/in/mayankmalik263/recent-activity/all/",
  source: "https://www.eliotbesson.com/",
};
