import ProjectView from "@/components/project/ProjectView";
import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const projects = projectSchema.parse(data).projects;
const find = (slug: string) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = find(params.slug);
  if (!project) return {};
  return {
    title: project.name.split(" — ")[0],
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

/** The first sentence of the description, for the line under the title. */
const firstSentence = (text: string) => text.split(/(?<=[.!?])\s+/)[0];

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = find(params.slug);
  if (!project) notFound();

  const title = project.name.split(" — ")[0];

  return (
    <ProjectView
      data={{
        title,
        chips: project.tags.slice(0, 3),
        summary: firstSentence(project.description),
        paragraphs: project.details ?? [project.description],
        context: project.context,
        tags: project.tags,
        links: project.links.map(({ name, href }) => ({ name, href })),
        shots: project.media
          .filter((m) => m.type === "image")
          .map((m, i) => ({
            src: m.src,
            alt: m.alt ?? title,
            label: m.label ?? `Picture ${i + 1}`,
          })),
      }}
    />
  );
}
