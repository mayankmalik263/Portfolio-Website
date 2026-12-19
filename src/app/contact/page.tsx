import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import { EMAIL } from "@/data/site";
import FAQ from "@/components/FAQ";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
const ContactForm = dynamic(() => import("@/components/ContactForm"), {
  ssr: false,
  loading: () => <div className="h-[26rem] w-full border border-line bg-panel/60" />,
});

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
  return (
    <GraphPage
      cmd="git remote add you"
      title="Contact"
      note="Email is the fastest way to reach me. The form below works too."
      aside={
        <div className="flex h-full flex-col gap-3 p-6 sm:p-8">
          <span className="text-sm text-[var(--g-muted)]">Fastest: email</span>
          <a href={`mailto:${EMAIL}`} className="g-display text-[clamp(17px,1.3vw,21px)] font-medium tracking-[-0.01em] underline [overflow-wrap:anywhere]">
            {EMAIL}
          </a>
          <span className="mt-auto pt-4 text-[15px] text-[var(--g-ink-2)]">Open to Summer 2027 internships.</span>
        </div>
      }
    >
      <GraphSection id="message" lane="build" title="Send a message" titleSize="sm">
        <div data-tile className="g-tile max-w-3xl p-6 sm:p-10">
          <ContactForm />
        </div>
      </GraphSection>
      <GraphSection id="faq" lane="lead" title="Questions people ask" titleSize="sm">
        <div data-tile className="g-tile max-w-3xl px-6 sm:px-10">
          <FAQ />
        </div>
      </GraphSection>
    </GraphPage>
  );
}
