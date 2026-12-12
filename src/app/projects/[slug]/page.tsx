import Icon from "@/components/Icon";
import LinkWithIcon from "@/components/LinkWithIcon";
import MediaReveal from "@/components/motion/MediaReveal";
import ReadProgress from "@/components/motion/ReadProgress";
import RiseText from "@/components/motion/RiseText";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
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

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = find(params.slug);
  if (!project) notFound();

  const title = project.name.split(" — ")[0];
  const subtitle = project.name.split(" — ")[1];

  return (
    <article className="shell-narrow flex flex-col gap-8 pb-24 pt-14">
      <ReadProgress />
      <LinkWithIcon
        href="/projects"
        position="left"
        icon={<ArrowLeftIcon className="size-5" />}
        text="all projects"
      />

      <header className="flex flex-col gap-3">
        <ScrollReveal y={16} blur={4}>
          <span className="hud inline-block w-fit border border-line px-3 py-1.5">
            {project.context}
          </span>
        </ScrollReveal>
        <RiseText as="h1" text={title} by={title.length > 14 ? "words" : "chars"} className="title text-balance" />
        {subtitle && (
          <ScrollReveal y={16}>
            <p className="text-lg text-muted-foreground">{subtitle}</p>
          </ScrollReveal>
        )}
      </header>

      {project.media.length > 0 && (
        <div className="flex flex-col gap-4">
          {project.media.map((m) =>
            m.type === "video" ? (
              <MediaReveal key={m.src} className="overflow-hidden rounded-xl border">
                <video src={m.src} poster={m.poster} controls playsInline className="w-full" />
              </MediaReveal>
            ) : (
              <MediaReveal key={m.src} className="overflow-hidden rounded-xl border">
                <Image
                  src={m.src}
                  alt={m.alt ?? title}
                  width={1200}
                  height={676}
                  sizes="(max-width: 768px) 100vw, 704px"
                  className="w-full"
                  priority
                />
              </MediaReveal>
            ),
          )}
        </div>
      )}

      <div className="flex flex-col gap-6">
        <ScrollReveal className="flex flex-col gap-4" y={24}>
          {(project.details ?? [project.description]).map((para) => (
            <p key={para} className="text-pretty text-base leading-relaxed">
              {para}
            </p>
          ))}
        </ScrollReveal>

        <ScrollReveal className="flex flex-wrap gap-1.5" y={12} blur={3} stagger={0.03}>
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </ScrollReveal>

        <ScrollReveal className="flex flex-wrap gap-3" y={20}>
          {project.links.map((link, i) => (
            <Button
              key={link.href}
              asChild
              variant={i === 0 ? "default" : "outline"}
            >
              <Link href={link.href} target="_blank" rel="noopener noreferrer">
                <Icon name={link.icon} className="size-4" />
                {link.name === "Website" ? "Open live site" : "View source"}
              </Link>
            </Button>
          ))}
        </ScrollReveal>
      </div>
    </article>
  );
}
