/** The circuit board on the Work page: a name for each chip and the tools on it. Dicos reads it too. Only tools from the resumes (design/resume) and from the tags in projects.json. */
export const TOOLS: [string, string[]][] = [
  ["Languages", ["Python", "TypeScript", "JavaScript", "SQL", "C++", "C"]],
  ["AI agents and LLMs", ["LangGraph", "MCP", "Claude Code", "RAG", "Embeddings", "LLM evaluation", "Pydantic"]],
  ["Machine learning", ["PyTorch", "XGBoost", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Seaborn"]],
  ["Frontend", ["React", "Next.js", "Tailwind CSS", "Vite", "TanStack Query"]],
  ["Backend and data", ["FastAPI", "PostgreSQL", "Supabase", "SQLite", "Firebase"]],
  ["Testing and shipping", ["Git", "GitHub Actions", "pytest", "Playwright", "Vercel", "Render", "Netlify", "Capacitor"]],
];

/** Projects that use a tool without a tag for it. The facts are in the resumes and in project-docs.ts. The tags in projects.json are added by the page. */
export const ALSO: Record<string, string[]> = {
  Embeddings: ["samiksha"],
  NumPy: ["samiksha"],
  Pydantic: ["parakh"],
  "scikit-learn": ["delhi-ncr-aqi-classification-engine", "ml-enhanced-dynamic-mac-protocol-optimization"],
  pandas: ["delhi-ncr-aqi-classification-engine"],
  Matplotlib: ["delhi-ncr-aqi-classification-engine", "ml-enhanced-dynamic-mac-protocol-optimization"],
  Seaborn: ["delhi-ncr-aqi-classification-engine", "ml-enhanced-dynamic-mac-protocol-optimization"],
  PostgreSQL: ["waffle-da"],
  SQLite: ["apix"],
  "GitHub Actions": ["apix"],
  pytest: ["apix"],
  Render: ["apix"],
  Vercel: ["zero-to-modern-ai"],
  Netlify: ["rawbin-in"],
};
