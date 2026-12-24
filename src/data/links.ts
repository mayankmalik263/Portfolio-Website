import { projectSchema } from "@/lib/schemas";
import { PROJECTS } from "./project-names";
import projectData from "./projects.json";
import { LINKS } from "./site";
import type { Opens } from "./places";

// Only for the server: it reads the large projects.json. The layout gives the short result to the guide.

/** Everything that the guide can open in a new tab, next to the pages of the site. A `-film` is a story with a demo film. */
export const getLinks = (): Opens[] => [
  { id: "resume-ai-ml", name: "AI/ML Engineer resume", href: "/resume-ai-ml.pdf" },
  { id: "resume-applied-ai", name: "Applied AI Engineer resume", href: "/resume-applied-ai.pdf" },
  { id: "resume-full-stack", name: "Full Stack Engineer resume", href: "/resume-full-stack.pdf" },
  { id: "github", name: "GitHub profile", href: LINKS.github },
  { id: "linkedin", name: "LinkedIn profile", href: LINKS.linkedin },
  ...projectSchema.parse(projectData).projects.flatMap((p) => {
    const name = PROJECTS[p.slug].name;
    const live = p.links.find((l) => /^(Website|Live demo)$/.test(l.name));
    const code = p.links.find((l) => l.name === "Source");
    return [
      ...(live ? [{ id: `${p.slug}-live`, name: `${name} (live site)`, href: live.href }] : []),
      ...(code ? [{ id: `${p.slug}-code`, name: `${name} (code)`, href: code.href }] : []),
      ...(p.media.some((m) => m.type === "video") ? [{ id: `${p.slug}-film`, name: `${name} (demo film)`, href: `/projects/${p.slug}` }] : []),
    ];
  }),
];
