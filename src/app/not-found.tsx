import Link from "next/link";
import RiseText from "@/components/motion/RiseText";
import Pill from "@/components/Pill";

export default function NotFound() {
  return (
    <article className="shell flex min-h-[70vh] flex-col justify-center gap-8 py-24">
      <h1 className="flex flex-col font-display font-extrabold uppercase leading-[0.92] tracking-[0.005em]">
        <RiseText text="404" by="chars" className="block text-[clamp(5rem,20vw,15rem)]" />
        <span className="bold-fade block text-[clamp(2rem,6vw,4rem)] text-hud">Page not found</span>
      </h1>
      <p className="max-w-md text-[clamp(1.125rem,1.6vw,1.375rem)] font-medium leading-snug tracking-[-0.01em] text-paper/60">
        This page does not exist. I may have moved or deleted it. Go back to the
        home page, or look at the projects.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded outline-offset-4">
          <Pill asSpan>Back to home</Pill>
        </Link>
        <Link href="/projects" className="rounded outline-offset-4">
          <Pill asSpan>See the projects</Pill>
        </Link>
      </div>
    </article>
  );
}
