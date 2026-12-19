import { promises as fs } from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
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
    <GraphPage cmd="cat PRIVACY.md" title="Privacy policy">
      <GraphSection id="policy" label="Policy">
        <div data-tile className="g-tile p-6 sm:p-10">
          <div className="prose max-w-[68ch] dark:prose-invert">
            <ReactMarkdown>{privacyContent}</ReactMarkdown>
          </div>
        </div>
      </GraphSection>
    </GraphPage>
  );
}
