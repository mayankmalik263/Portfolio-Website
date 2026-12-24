import blurData from "@/data/blur.json";
import projectData from "@/data/projects.json";
import { SERVICES } from "@/data/services";
import { PROJECT_DOCS, PROJECT_JOURNEY } from "@/data/project-docs";
import { PROJECTS } from "@/data/project-names";
import { projectSchema, type Project } from "@/lib/schemas";

export type Picture = { src: string; alt: string; label: string; width: number; height: number; blur?: string };
const BLUR: Record<string, string | undefined> = blurData;
export type Item = { slug: string; name: string; long: string; category: Project["category"]; context: string; text: string; tags: string[]; links: { name: string; href: string }[]; pictures: Picture[]; video?: string };
export type Group = { id: Project["category"]; title: string; text: string; items: Item[] };

/** All projects in their four groups, for the Projects page. */
export function getGroups(): Group[] {
  const items = projectSchema.parse(projectData).projects.map((p): Item => {
    const [first, rest] = p.name.split(/\s+[–—]\s+/);
    const media = (p.media ?? []) as { type: string; src: string; alt?: string; label?: string; width?: number; height?: number; preview?: string }[];
    return {
      slug: p.slug,
      name: PROJECTS[p.slug].name,
      long: rest ?? first,
      category: p.category,
      context: p.context ?? "",
      text: p.description,
      tags: p.tags,
      links: p.links.map((l) => ({ name: l.name, href: l.href })),
      pictures: media.filter((m) => m.type === "image").map((m) => ({ src: m.src, alt: m.alt ?? `${p.name}: ${m.label}`, label: m.label!, width: m.width!, height: m.height!, blur: BLUR[m.src] })),
      video: media.find((m) => m.type === "video")?.preview,
    };
  });
  return [
    ...SERVICES.map((s) => ({ id: s.id, title: s.title.join(" "), text: s.text })),
    { id: "games" as const, title: "Game development", text: "A draft game for friends, and a 2D game engine built with AI from start to end." },
  ].map((g) => ({ ...g, items: items.filter((p) => p.category === g.id) }));
}

/** Everything about one project: write-up, demo film, stages, diagram and tables. `next` is the next building on the road. */
export function getStory(slug: string) {
  const all = getGroups().flatMap((g) => g.items);
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const project = projectSchema.parse(projectData).projects.find((p) => p.slug === slug)!;
  const film = project.media.find((m) => m.type === "video");
  return { ...all[i], details: project.details ?? [], film, journey: PROJECT_JOURNEY[slug], doc: PROJECT_DOCS[slug], next: all[(i + 1) % all.length] };
}
export type StoryData = NonNullable<ReturnType<typeof getStory>>;
