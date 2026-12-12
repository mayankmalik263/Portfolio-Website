import { promises as fs } from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import PageTitle from "@/components/arena/PageTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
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
    <article className="shell-narrow flex flex-col gap-8 pb-24 pt-14">
      <PageTitle narrow title="Privacy policy" />

      <ScrollReveal className="prose dark:prose-invert" y={24} stagger={0.05}>
        <ReactMarkdown>{privacyContent}</ReactMarkdown>
      </ScrollReveal>
    </article>
  );
}
