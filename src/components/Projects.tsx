import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { ProjectCard } from "./ProjectCard";

interface Props {
  limit?: number;
}

export default function Projects({ limit }: Props) {
  let projects = projectSchema.parse(data).projects;
  if (limit) {
    projects = projects.slice(0, limit);
  }

  return (
    <ScrollReveal as="section" y={60} stagger={0.1} className="dim-list grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, id) => (
        <ProjectCard key={id} project={project} />
      ))}
    </ScrollReveal>
  );
}
