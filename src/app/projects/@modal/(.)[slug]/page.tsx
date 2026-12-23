import Popup from "@/components/notebook/projects/Popup";
import Story from "@/components/notebook/projects/Story";
import { getStory } from "@/components/notebook/projects/data";
import { notebookFonts } from "@/components/notebook/fonts";
import { notFound } from "next/navigation";

/** The story as a pop-up on top of the Projects page. */
export default async function StoryPopup({ params }: { params: Promise<{ slug: string }> }) {
  const p = getStory((await params).slug);
  if (!p) notFound();
  return <Popup key={p.slug} name={p.name} fonts={notebookFonts}><Story p={p} popup /></Popup>;
}
