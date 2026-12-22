import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import JobRuler from "@/components/graph/JobRuler";
import Experience from "@/components/Experience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Work experience, leadership roles and education of Mayank Malik, B.Tech CSE (AI/ML) student at UPES.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <GraphPage
      cmd='git log --author="Mayank Malik" -- work'
      title="Where I committed"
      note="Internships, leadership, PR and education, grouped by kind of role."
    >
      <GraphSection id="recent" lane="work" title="The last seven months" titleSize="sm">
        <div data-tile className="g-tile overflow-hidden">
          <JobRuler />
        </div>
      </GraphSection>
      <GraphSection id="roles" lane="lead" title="Every role, by kind" titleSize="sm">
        <div data-tile className="g-tile p-5 sm:p-8">
          <Experience />
        </div>
      </GraphSection>
    </GraphPage>
  );
}
