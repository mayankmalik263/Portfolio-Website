"use client";

import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EASE } from "./Reveal";

const projects = projectSchema.parse(data).projects;

// Only skills that at least one project uses (its tags), so every pick has proof.
const GROUPS = [
  {
    label: "AI & machine learning",
    skills: ["Python", "LangGraph", "AI Agents", "XGBoost", "Machine Learning", "SimPy"],
  },
  {
    label: "Web & product",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
  },
  {
    label: "Data & systems",
    skills: ["FastAPI", "Playwright", "Data Engineering", "Statistics", "Networking", "Java", "OpenGL"],
  },
];

const usedIn = (skill: string) => projects.filter((p) => p.tags.includes(skill));

const groups = GROUPS.map((g) => ({
  label: g.label,
  skills: g.skills.filter((s) => usedIn(s).length > 0),
}));

/** Skill chips on the left; the projects that prove the chosen skill on the right. */
export default function SkillsExplorer() {
  const [skill, setSkill] = useState(groups[0].skills[0]);
  const matches = usedIn(skill);

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col gap-7">
        {groups.map((g) => (
          <div key={g.label} role="group" aria-label={g.label} className="flex flex-col gap-3">
            <span className="hud flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 bg-hud" />
              {g.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {g.skills.map((s) => {
                const active = s === skill;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkill(s)}
                    className={`relative min-h-10 border px-3 py-2 font-mono text-xs transition-[color,border-color,transform] duration-200 active:scale-[0.97] ${
                      active
                        ? "border-bone text-graphite"
                        : "border-line text-bone/80 hover:border-bone hover:text-bone"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skill-active"
                        className="absolute inset-0 bg-bone"
                        transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                      />
                    )}
                    <span className="relative">{s}</span>
                    <span className="relative ml-2 tabular-nums opacity-60">{usedIn(s).length}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="relative min-h-[18rem] surface-panel border border-line bg-panel/85 backdrop-blur-sm" aria-live="polite">
        <div className="hud flex items-center justify-between border-b border-line px-4 py-2.5">
          <span>Proof</span>
          <span className="text-bone">
            {matches.length} {matches.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="flex flex-col gap-4 p-4 sm:p-5"
          >
            <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-[0.005em] sm:text-3xl">
              {skill}
            </span>
            <ul className="flex flex-col">
              {matches.map((p, i) => (
                <motion.li
                  key={p.slug}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group flex items-start justify-between gap-4 border-t border-line py-3 transition-colors duration-200 hover:text-sodium"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-medium">{p.name.split(" — ")[0]}</span>
                      <span className="hud normal-case tracking-normal">{p.context}</span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-hud transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sodium"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
