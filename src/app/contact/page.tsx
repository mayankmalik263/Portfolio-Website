import PageTitle from "@/components/arena/PageTitle";
import FAQ from "@/components/FAQ";
import RiseText from "@/components/motion/RiseText";
import ScrollReveal from "@/components/motion/ScrollReveal";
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
    <article className="shell-narrow flex flex-col gap-12 pb-24 pt-14">
      <PageTitle narrow title="Contact" note="Email is the fastest way to reach me. The form below works too." />

      <a
        href="mailto:mayankmalik263@gmail.com"
        className="group flex flex-col gap-2 border-y border-line py-6 transition-colors hover:border-paper/40"
      >
        <span className="hud">Fastest: email</span>
        <RiseText
          text="mayankmalik263@gmail.com"
          by="chars"
          delay={0.5}
          className="font-display text-xl font-extrabold tracking-[0.005em] transition-colors group-hover:text-paper/60 sm:text-3xl"
        />
      </a>

      <ScrollReveal as="section" aria-label="Contact form" className="flex flex-col gap-6" y={30}>
        <span className="hud">Or send a message here</span>
        <ContactForm />
      </ScrollReveal>

      <FAQ />
    </article>
  );
}
