import Notebook from "@/components/notebook/Notebook";
import { notebookFonts } from "@/components/notebook/fonts";
import { HOME, page } from "@/lib/seo";
import { getShots } from "@/components/notebook/shots";

// Home page since 23 Dec 2026. Layout and motion follow jackiezhang.co.za; text, pictures and drawings are Mayank's own.
// It has its own menu and its own end.

export const metadata = page("/", HOME.title, HOME.text);

export default function Home() {
  return <Notebook shots={getShots()} fonts={notebookFonts} />;
}
