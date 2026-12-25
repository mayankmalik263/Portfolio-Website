import Shell from "@/components/notebook/projects/Shell";
import Story from "@/components/notebook/projects/Story";
import { getGroups, getStory } from "@/components/notebook/projects/data";
import { notebookFonts } from "@/components/notebook/fonts";
import Facts from "@/components/Facts";
import { page, projectFacts, short } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getGroups().flatMap((g) => g.items.map((p) => ({ slug: p.slug })));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getStory((await params).slug);
  if (!p) return {};
  return page(`/projects/${p.slug}`, `${p.name === p.long ? "" : `${p.name}: `}${p.long} | Mayank Malik`, short(p.text));
}

/** The story of a project as its own page, for a direct link. On the Projects page the same story opens as a pop-up. */
export default async function StoryPage({ params }: Props) {
  const p = getStory((await params).slug);
  if (!p) notFound();
  return (
    <Shell fonts={notebookFonts}>
      <Facts graph={projectFacts(p)} />
      <p className="ns-back"><Link href="/projects">All projects</Link></p>
      <Story p={p} />
    </Shell>
  );
}
