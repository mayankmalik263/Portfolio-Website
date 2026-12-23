import Contact from "@/components/notebook/Contact";
import { notebookFonts } from "@/components/notebook/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mayank Malik - AI/ML engineer and developer. Reach out for collaborations, opportunities, freelance work, or community initiatives.",
  keywords: [
    "contact Mayank Malik",
    "hire AI engineer",
    "hire ML engineer",
    "Mayank Malik email",
  ],
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact fonts={notebookFonts} />;
}
