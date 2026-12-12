import ArenaHeading from "@/components/arena/ArenaHeading";
import ScrollReveal from "@/components/motion/ScrollReveal";
import faqData from "@/data/faq.json";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs = faqData as FaqItem[];

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="flex flex-col gap-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArenaHeading title="FAQ" />
      <ScrollReveal className="dim-list flex flex-col border-b border-line" y={24}>
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group border-t border-line"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-bone transition-colors duration-200 marker:content-none  [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded border border-line font-mono text-bone transition-[transform,border-color] duration-300 group-open:rotate-45 group-open:border-paper/50"
              >
                +
              </span>
            </summary>
            <p className="max-w-[68ch] pb-5 pr-10 leading-relaxed text-bone/75">{faq.answer}</p>
          </details>
        ))}
      </ScrollReveal>
    </section>
  );
}
