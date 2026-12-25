import Comic from "@/components/notebook/Comic";
import { notebookFonts } from "@/components/notebook/fonts";
import Facts from "@/components/Facts";
import { page, PERSON, SITE } from "@/lib/seo";

export const metadata = page("/about", "About Mayank Malik, AI engineer from Dehradun, India", "The story of Mayank Malik as a comic: from school and badminton to UPES, student teams, AI agents and a team in Dubai.");

export default function AboutPage() {
  return (
    <>
      <Facts graph={[{ "@type": "ProfilePage", url: `${SITE}/about`, mainEntity: { "@id": PERSON["@id"] } }]} />
      <Comic fonts={notebookFonts} />
    </>
  );
}
