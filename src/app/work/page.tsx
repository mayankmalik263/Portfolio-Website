import Work from "@/components/notebook/Work";
import { notebookFonts } from "@/components/notebook/fonts";
import { getShots } from "@/components/notebook/shots";
import careerData from "@/data/career.json";
import educationData from "@/data/education.json";
import { PROJECTS } from "@/data/project-names";
import projectData from "@/data/projects.json";
import { ALSO, TOOLS } from "@/data/tools";
import { careerSchema, educationSchema, projectSchema } from "@/lib/schemas";
import { page } from "@/lib/seo";
import localFont from "next/font/local";

// Work page since 23 Dec 2026. Layout and motion follow jackiezhang.co.za/work; text, pictures and drawings are Mayank's own.

/** Pixel letters of the job objects (SIL OFL). */
const pixel = localFont({ src: "../../../node_modules/@fontsource/departure-mono/files/departure-mono-latin-400-normal.woff2", variable: "--nw-pixel", display: "swap" });

export const metadata = page("/work", "Work experience and skills | Mayank Malik", "Every role of Mayank Malik: Tech Intern at KASA Traders, Full Stack Intern at NewCycl, Vice President of UPES IET. With tools, education and results.");

/** Groups of the full list. A place that fits no other group goes to the first one, so no role can get lost. */
const GROUPS: [string, RegExp][] = [
  ["Internships and Startups", /(?!)/],
  ["Club leadership", /IET|IEEE|Manthan/],
  ["University and school", /^UPES$|Model School/],
  ["Club teams and memberships", /ACM|CSI|SPE|OPEN/],
];
const career = careerSchema.parse(careerData).career;
const groupOf = (name: string) => Math.max(0, GROUPS.findIndex(([, places]) => places.test(name)));

/** The projects of each tool: from the tags, then from the list in tools.ts. */
const projects = projectSchema.parse(projectData).projects;
const uses = Object.fromEntries(
  TOOLS.flatMap(([, tools]) => tools).map((t) => [
    t,
    projects.filter((p) => ALSO[t]?.includes(p.slug) || p.tags.some((tag) => tag.toLowerCase() === t.toLowerCase())).map((p): [string, string] => [p.slug, PROJECTS[p.slug].name]),
  ]),
);

export default function WorkPage() {
  return (
    <Work
      shots={getShots()}
      uses={uses}
      fonts={`${notebookFonts} ${pixel.variable}`}
      log={[
        ...GROUPS.map(([title], i): [string, typeof career] => [title, career.filter((p) => groupOf(p.name) === i)]),
        ["Education", educationSchema.parse(educationData).education],
      ]}
    />
  );
}
