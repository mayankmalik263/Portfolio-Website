import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import ProjectDocs from "@/components/project/ProjectDocs";
import ProjectJourney from "@/components/project/ProjectJourney";
import ProjectShots from "@/components/project/ProjectShots";
import { PROJECT_DOCS, PROJECT_JOURNEY } from "@/data/project-docs";
import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import type { Metadata } from "next";
import Link from "next/link";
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

const LINK_LABEL: Record<string, string> = { Website: "See it live", Source: "Code" };

/** Project page: title tile, links and tools beside it, then the write-up and the pictures. */
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = find(params.slug);
  if (!project) notFound();

  const title = project.name.split(" — ")[0];
  const shots = project.media
    .filter((m) => m.type === "image")
    .map((m, i) => ({ src: m.src, alt: m.alt ?? title, label: m.label ?? `Picture ${i + 1}`, ratio: (m.width ?? 16) / (m.height ?? 10) }));

  const doc = PROJECT_DOCS[project.slug];
  const journey = PROJECT_JOURNEY[project.slug];
  const demo = project.media.find((m) => m.type === "video");

  return (
    <GraphPage
      cmd={`git show ${project.slug}`}
      title={title}
      note={project.description}
      aside={
        <div className="flex h-full flex-col gap-4 p-6 sm:p-8">
          <span className="text-sm text-[var(--g-muted)]">{project.context}</span>
          <ul aria-label="Built with" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-[var(--g-ground-3)] px-3 py-1 text-sm">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={"g-btn " + (i === 0 ? "g-btn--solid" : "g-btn--line")}
              >
                {LINK_LABEL[link.name] ?? link.name}
              </a>
            ))}
          </div>
        </div>
      }
    >
      {demo ? (
        <GraphSection id="demo" lane="build" title="Demo" titleSize="sm">
          <figure data-tile className="m-0">
            <video
              controls
              muted
              loop
              playsInline
              preload="metadata"
              poster={demo.poster}
              aria-label={demo.alt}
              className="block aspect-video w-full rounded-[6px] bg-[var(--g-ground-3)]"
            >
              <source src={demo.src} type="video/mp4" />
            </video>
            {demo.label ? (
              <figcaption className="pt-3 text-[15px] text-[var(--g-ink-2)]">{demo.label}</figcaption>
            ) : null}
          </figure>
        </GraphSection>
      ) : null}
      {project.details ? (
        <GraphSection
          id="story"
          title="About the project"
          titleSize="sm"
          aside={
            <Link href="/projects" className="text-[15px] underline">
              All projects
            </Link>
          }
        >
          <div data-tile className="g-tile grid gap-6 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
            <p className="g-display m-0 text-pretty text-[clamp(20px,1.9vw,26px)] font-medium leading-[1.35] tracking-[-0.01em]">
              {project.details[0]}
            </p>
            <div className="flex max-w-[68ch] flex-col gap-5">
              {project.details.slice(1).map((para) => (
                <p key={para} className="m-0 text-pretty text-[17px] leading-[1.65] text-[var(--g-ink-2)]">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </GraphSection>
      ) : null}
      {journey ? <ProjectJourney stages={journey} /> : null}
      <GraphSection id="pictures" lane="build" label="Pictures">
        <ProjectShots shots={shots} />
      </GraphSection>
      {doc ? <ProjectDocs doc={doc} /> : null}
    </GraphPage>
  );
}
