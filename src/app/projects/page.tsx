import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import Projects from "@/components/Projects";
import { SERVICES } from "@/data/about";
import type { Lane } from "@/data/home";
import type { Project } from "@/lib/schemas";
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

const SECTIONS: { id: Project["category"]; lane: Lane; title: string; text: string }[] = [
  ...SERVICES.map((s, i) => ({ id: s.id, lane: (["build", "work", "lead"] as const)[i], title: s.title.join(" "), text: s.text })),
  { id: "games", lane: "main", title: "Game development", text: "One 2D game engine, built with AI from start to end." },
];

export default async function ProjectPage() {
  return (
    <GraphPage cmd="git branch --list" title="Branches I shipped" note="AI systems, ML models and production websites.">
      {SECTIONS.map((s) => (
        <GraphSection key={s.id} id={s.id} lane={s.lane} title={s.title}>
          <p className="m-0 -mt-3 max-w-[36rem] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-[var(--g-ink-2)]">{s.text}</p>
          <Projects category={s.id} />
        </GraphSection>
      ))}
    </GraphPage>
  );
}
