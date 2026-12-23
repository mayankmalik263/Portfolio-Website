/** The categories of /projects: `id` is the `category` in projects.json and the link target. */
export const SERVICES = [
  {
    id: "agents" as const,
    title: ["AI agents", "& LLM apps"],
    text: "Multi-agent systems with LangGraph, MCP and FastAPI. Plain code checks every number before a user sees it.",
  },
  {
    id: "web" as const,
    title: ["Full-stack", "web apps"],
    text: "Next.js and React sites and apps, from the first layout to a live deploy that loads fast on a phone.",
  },
  {
    id: "data" as const,
    title: ["Machine learning", "& data"],
    text: "Classifiers and data pipelines, measured on a fixed test set: air quality, electricity, network traffic and airfares.",
  },
];
