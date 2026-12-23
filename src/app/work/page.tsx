import Work from "@/components/notebook/Work";
import { notebookFonts } from "@/components/notebook/fonts";
import { getShots } from "@/components/notebook/shots";
import careerData from "@/data/career.json";
import educationData from "@/data/education.json";
import { careerSchema, educationSchema } from "@/lib/schemas";
import type { Metadata } from "next";
import localFont from "next/font/local";

// Work page since 23 Dec 2026. Layout and motion follow jackiezhang.co.za/work; text, pictures and drawings are Mayank's own.

/** Pixel letters of the job objects (SIL OFL). */
const pixel = localFont({ src: "../../../node_modules/@fontsource/departure-mono/files/departure-mono-latin-400-normal.woff2", variable: "--nw-pixel", display: "swap" });

export const metadata: Metadata = {
  title: "Work",
  description: "Work experience, leadership roles and education of Mayank Malik, B.Tech CSE (AI/ML) student at UPES.",
  alternates: { canonical: "/work" },
};

/** Groups of the full list. A place that fits no other group goes to the first one, so no role can get lost. */
const GROUPS: [string, RegExp][] = [
  ["Internships and Startups", /(?!)/],
  ["Club leadership", /IET|IEEE|Manthan/],
  ["University and school", /^UPES$|Model School/],
  ["Club teams and memberships", /ACM|CSI|SPE|OPEN/],
];
const career = careerSchema.parse(careerData).career;
const groupOf = (name: string) => Math.max(0, GROUPS.findIndex(([, places]) => places.test(name)));

export default function WorkPage() {
  return (
    <Work
      shots={getShots()}
      fonts={`${notebookFonts} ${pixel.variable}`}
      log={[
        ...GROUPS.map(([title], i): [string, typeof career] => [title, career.filter((p) => groupOf(p.name) === i)]),
        ["Education", educationSchema.parse(educationData).education],
      ]}
    />
  );
}
