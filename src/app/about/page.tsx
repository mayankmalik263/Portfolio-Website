import type { Metadata } from "next";
import { Big_Shoulders_Display } from "next/font/google";
import { AboutHero, AboutRecognition, AboutRoles, AboutTeams, AboutWork } from "@/components/about/AboutSections";
import "@/components/about/about.css";
import GraphMotion from "@/components/graph/GraphMotion";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mayank Malik: AI/ML engineering student and full-stack builder in Dehradun, India. What I build, who I worked with and the roles I hold.",
  alternates: { canonical: "/about" },
};

// Condensed capitals for the three big titles of this page only (free stand-in for the source's paid font).
const caps = Big_Shoulders_Display({ subsets: ["latin"], weight: "800", variable: "--ab-caps", display: "swap" });

// Layout and motion after eliotbesson.com/about, with the site's graph rail at the left and the site footer below.
export default function AboutPage() {
  return (
    <GraphMotion ownHeader>
      <div className={"ab relative " + caps.variable}>
        <div aria-hidden="true" className="g-rail">
          <span className="g-rail-fill" />
        </div>
        <AboutHero />
        <AboutTeams />
        <AboutRecognition />
        <AboutRoles />
        <AboutWork />
      </div>
    </GraphMotion>
  );
}
