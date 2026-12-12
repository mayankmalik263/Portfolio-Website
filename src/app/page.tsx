import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import Stack from "@/components/home/Stack";
import Venn from "@/components/home/Venn";
import WorkList from "@/components/home/WorkList";

// Home page, rebuilt from the bold-study app: the layout and motion follow eliotbesson.com,
// with Mayank's own content, fonts and icons.
// Order: hero + featured row, Venn scroll scene, pinned statement, hover project list, card stack.
// The site header and the footer card come from the root layout.
export default function Home() {
  return (
    <>
      <Hero />
      <Venn />
      <About />
      <WorkList />
      <Stack />
    </>
  );
}
