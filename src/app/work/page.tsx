import PageTitle from "@/components/arena/PageTitle";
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
    <article className="shell flex flex-col gap-12 pb-24 pt-14">
      <PageTitle
        title="Work"
        note="Internships, leadership, PR and education, grouped by kind of role."
      />

      <Experience />
    </article>
  );
}
