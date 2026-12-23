import Comic from "@/components/notebook/Comic";
import { notebookFonts } from "@/components/notebook/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mayank Malik: AI/ML engineering student and full-stack builder in Dehradun, India. My story as a comic, from school to AI agents and a team in Dubai.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <Comic fonts={notebookFonts} />;
}
