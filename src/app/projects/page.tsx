import Walk from "@/components/notebook/projects/Walk";
import { getGroups } from "@/components/notebook/projects/data";
import { notebookFonts } from "@/components/notebook/fonts";
import { page } from "@/lib/seo";

export const metadata = page("/projects", "AI, web and machine learning projects | Mayank Malik", "15 projects by Mayank Malik: AI agents with LangGraph and MCP, live web apps, and machine learning on real data. Each has its story, pictures and code.");

export default function ProjectsPage() {
  return <Walk groups={getGroups()} fonts={notebookFonts} />;
}
