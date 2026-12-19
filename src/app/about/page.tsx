import Image from "next/image";
import type { Metadata } from "next";
import { AboutRecognition, AboutRoles, AboutServices, AboutTeams } from "@/components/about/AboutSections";
import GraphPage from "@/components/graph/GraphPage";
import { HERO } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mayank Malik: AI/ML engineering student and full-stack builder in Dehradun, India. What I build, who I worked with and the roles I hold.",
  alternates: { canonical: "/about" },
};

// About page in the home page look (20 Dec 2026): title tile with the photo beside it,
// then services, teams, recognition and roles as bento tiles on the rail.
export default function AboutPage() {
  return (
    <GraphPage
      cmd="git show --stat mayank"
      title={HERO.title}
      note={HERO.note}
      aside={
        <span className="relative block aspect-[3/4] w-full lg:h-full lg:aspect-auto">
          <Image src={HERO.photo.src} alt={HERO.photo.alt} fill priority sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </span>
      }
    >
      <AboutServices />
      <AboutTeams />
      <AboutRecognition />
      <AboutRoles />
    </GraphPage>
  );
}
