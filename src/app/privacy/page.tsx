import { readFileSync } from "node:fs";
import ReactMarkdown from "react-markdown";
import { CookieButton } from "@/components/notebook/Cookies";
import { notebookFonts } from "@/components/notebook/fonts";
import Shell from "@/components/notebook/projects/Shell";
import "@/components/notebook/projects/story.css";
import "@/components/notebook/plain.css";
import type { Metadata } from "next";

// The page is made once, at build time.
const text = readFileSync("src/data/privacy.md", "utf8");

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for mayankmalik.vercel.app, the personal portfolio of Mayank Malik.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function Privacy() {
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
        <div className="nv-text"><ReactMarkdown>{text}</ReactMarkdown></div>
        <CookieButton />
        <p className="nv-sign">Mayank</p>
      </article>
    </Shell>
  );
}
