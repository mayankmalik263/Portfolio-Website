import {
  AboutHero,
  AboutRecognition,
  AboutRoles,
  AboutServices,
  AboutTeams,
} from "@/components/about/AboutSections";
import WorkList from "@/components/home/WorkList";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mayank Malik: AI/ML engineering student and full-stack builder in Dehradun, India. What I build, who I worked with and the roles I hold.",
  alternates: { canonical: "/about" },
};

// About page. Section order follows eliotbesson.com/about: portrait hero, services scene,
// logo strip, recognition table, statements (here: real roles, not testimonials), then the work list.
// The site header and the footer card come from the root layout.
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutServices />
      <AboutTeams />
      <AboutRecognition />
      <AboutRoles />
      <WorkList />
    </>
  );
}
