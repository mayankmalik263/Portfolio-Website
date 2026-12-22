import { Project } from "@/lib/schemas";
import Image from "next/image";
import Link from "next/link";
import HoverVideo from "./project/HoverVideo";

/** One project as a tile: picture, name, description, tools. The whole tile opens the project page. */
export function ProjectCard({ project }: { project: Project }) {
  const image = project.media.find((m) => m.type === "image")?.src;
  const preview = project.media.find((m) => m.type === "video")?.preview;

  return (
    <Link href={`/projects/${project.slug}`} data-cursor="Open project" className="g-tile flex h-full flex-col overflow-hidden no-underline">
      <span className="g-shot relative block aspect-[16/10] overflow-hidden border-b border-[var(--g-line)] bg-[var(--g-ground-3)]">
        {image ? <Image src={image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover object-top" /> : null}
        {preview ? <HoverVideo src={preview} /> : null}
      </span>
      <span className="flex flex-col gap-1.5 p-6">
        <span className="g-display text-[22px] font-medium leading-[1.15] tracking-[-0.015em]">{project.name.split(" — ")[0]}</span>
        <span className="text-[15px] leading-[1.5] text-[var(--g-ink-2)]">{project.description}</span>
        <span className="flex flex-wrap gap-1.5 pt-3">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[var(--g-ground-3)] px-2.5 py-0.5 text-[13px] text-[var(--g-ink-2)]">
              {tag}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
