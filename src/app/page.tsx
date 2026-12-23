import Notebook from "@/components/notebook/Notebook";
import { notebookFonts } from "@/components/notebook/fonts";
import { getShots } from "@/components/notebook/shots";

// Home page since 23 Dec 2026. Layout and motion follow jackiezhang.co.za; text, pictures and drawings are Mayank's own.
// It has its own menu and end, so notebook.css hides the site header and footer here.

export default function Home() {
  return <Notebook shots={getShots()} fonts={notebookFonts} />;
}
