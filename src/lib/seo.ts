import { EMAIL, LINKS, WHO } from "@/data/site";
import type { Metadata } from "next";

/* Everything that search engines, AI tools and link previews read about the site. */

export const SITE = "https://mayankmalik.is-a.dev";

/** Title and description of the home page. */
export const HOME = { title: "Mayank Malik | AI Engineer and Full-Stack Developer", text: "Mayank Malik builds AI agents, LLM apps and full-stack products. B.Tech CSE (AI/ML) student at UPES, Dehradun. See 15 projects, with demos and code." };

/** Made from design/og.html. */
const PICTURE = { url: "/og.jpg", width: 1200, height: 630, alt: "Mayank Malik, AI engineer and full-stack developer" };

/** Cuts a long text after its last full sentence (or word) that fits in a search result. */
export function short(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = cut.lastIndexOf(". ");
  return end > 70 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

/** Title, description, own address and link preview of one page. A page without its own preview shows the one of the home page. */
export function page(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Mayank Malik", locale: "en_US", type: "website", images: [PICTURE] },
    twitter: { card: "summary_large_image", title, description, images: [PICTURE] },
  };
}

const ME = `${SITE}/#mayank`;

export const PERSON = {
  "@type": "Person",
  "@id": ME,
  name: "Mayank Malik",
  url: SITE,
  image: `${SITE}/img/me-aws.webp`,
  jobTitle: "AI Engineer and Full-Stack Developer",
  description: WHO,
  // Many people have this name.
  disambiguatingDescription: "AI engineer and B.Tech Computer Science (AI/ML) student at UPES, Dehradun, India",
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressRegion: "Uttarakhand", addressCountry: "IN" },
  affiliation: { "@type": "CollegeOrUniversity", name: "UPES (University of Petroleum and Energy Studies)", url: "https://www.upes.ac.in" },
  worksFor: { "@type": "Organization", name: "KASA Traders" },
  knowsAbout: ["AI agents", "Large language models", "Retrieval-augmented generation", "Model Context Protocol", "Machine learning", "Full-stack web development", "Python", "TypeScript", "Next.js", "FastAPI"],
  sameAs: [LINKS.linkedin, LINKS.github],
};

export const WEBSITE = { "@type": "WebSite", "@id": `${SITE}/#site`, name: "Mayank Malik", url: `${SITE}/`, inLanguage: "en", publisher: { "@id": ME } };

/** One project and its place on the site. */
export function projectFacts(p: { slug: string; name: string; long: string; text: string; tags: string[]; links: { name: string; href: string }[]; pictures: { src: string }[] }) {
  const url = `${SITE}/projects/${p.slug}`;
  const code = p.links.find((l) => l.name === "Source")?.href;
  return [
    {
      "@type": code ? "SoftwareSourceCode" : "CreativeWork",
      "@id": `${url}#project`,
      name: p.name,
      headline: p.long,
      description: p.text,
      url,
      image: p.pictures.slice(0, 3).map((i) => SITE + i.src),
      keywords: p.tags.join(", "),
      author: { "@id": ME },
      ...(code && { codeRepository: code }),
      ...(p.links.length && { sameAs: p.links.map((l) => l.href) }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [["Projects", `${SITE}/projects`], [p.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    },
  ];
}
