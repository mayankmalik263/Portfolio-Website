import { promises as fs } from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import { CookieButton } from "@/components/notebook/Cookies";
import { notebookFonts } from "@/components/notebook/fonts";
import Shell from "@/components/notebook/projects/Shell";
import "@/components/notebook/projects/story.css";
import "@/components/notebook/plain.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for mayankmalik.vercel.app, the personal portfolio of Mayank Malik.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

async function getPrivacyContent() {
  const filePath = path.join(process.cwd(), "src/data/privacy.md");
  const content = await fs.readFile(filePath, "utf-8");
  return content;
}

export default async function PrivacyPage() {
  const privacyContent = await getPrivacyContent();

  return (
    <Shell fonts={notebookFonts}>
      <article className="ns-sheet">
        <div className="ns-top">
          <h1>Privacy policy</h1>
          <svg aria-hidden="true" viewBox="0 0 160 150" className="nb-ink nv-lock">
            <path d="M46 72V48C46 8 114 8 114 48V72" strokeWidth={7} />
            <path className="no-blue" d="M28 70L133 68 136 142 25 140Z" />
            <path className="nb-f" d="M80 92a10 10 0 1 1-1 0M80 111V126" strokeWidth={5} />
          </svg>
        </div>
        <div className="nv-text"><ReactMarkdown>{privacyContent}</ReactMarkdown></div>
        <CookieButton />
        <p className="nv-sign">Mayank</p>
      </article>
    </Shell>
  );
}
