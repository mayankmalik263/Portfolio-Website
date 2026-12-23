import Walk from "@/components/notebook/projects/Walk";
import { getGroups } from "@/components/notebook/projects/data";
import { notebookFonts } from "@/components/notebook/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore projects by Mayank Malik - AI/ML systems, LLM-powered applications, and full-stack web builds spanning machine learning, automation, and modern web development.",
  keywords: [
    "Mayank Malik projects",
    "AI projects",
    "machine learning projects",
    "LLM projects",
    "full stack projects portfolio",
  ],
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <Walk groups={getGroups()} fonts={notebookFonts} />;
}
