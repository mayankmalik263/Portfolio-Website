import blurData from "@/data/blur.json";
import projectData from "@/data/projects.json";
import { PROJECTS } from "@/data/project-names";
import { projectSchema } from "@/lib/schemas";
import type { Shot } from "./Notebook";

const BLUR: Record<string, string | undefined> = blurData;

/** Name, page and size of each project picture. The key is the start of its file path, for example "parakh/01". */
export function getShots() {
  const shots: Record<string, Shot> = {};
  for (const p of projectSchema.parse(projectData).projects)
    for (const m of p.media ?? [])
      if ("width" in m && m.width && m.height && PROJECTS[p.slug])
        shots[m.src.replace("/projects/", "").replace(/-[^/]*$/, "")] = { src: m.src, width: m.width, height: m.height, blur: BLUR[m.src], name: PROJECTS[p.slug].name, href: `/projects/${p.slug}` };
  return shots;
}
