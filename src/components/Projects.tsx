import data from "@/data/projects.json";
import { projectSchema, type Project } from "@/lib/schemas";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { ProjectCard } from "./ProjectCard";

/** The project tiles of one category. */
export default function Projects({ category }: { category: Project["category"] }) {
  const projects = projectSchema.parse(data).projects.filter((p) => p.category === category);

  return (
    // Two columns when three would leave one tile alone in the last row.
    <ScrollReveal y={60} stagger={0.1} className={"dim-list grid grid-cols-1 gap-4 sm:grid-cols-2 " + (projects.length % 3 === 1 ? "" : "lg:grid-cols-3")}>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </ScrollReveal>
  );
}
