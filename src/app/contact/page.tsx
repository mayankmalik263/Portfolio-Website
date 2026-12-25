import Contact from "@/components/notebook/Contact";
import { notebookFonts } from "@/components/notebook/fonts";
import { page } from "@/lib/seo";

export const metadata = page("/contact", "Contact and hire Mayank Malik, AI engineer", "Write to Mayank Malik, an AI engineer and full-stack developer. Open to Summer 2027 internships. Email, LinkedIn, GitHub and common questions.");

export default function ContactPage() {
  return <Contact fonts={notebookFonts} />;
}
