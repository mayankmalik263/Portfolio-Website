import Link from "next/link";

export default function NotFound() {
  return (
    <article className="shell flex min-h-[70vh] flex-col justify-center gap-8 py-24">
      <h1 className="flex flex-col font-display font-extrabold uppercase leading-[0.92] tracking-[0.005em]">
        <span className="block overflow-hidden pb-[0.04em] text-[clamp(5rem,20vw,15rem)]">
          <span className="bold-rise block">404</span>
        </span>
        <span className="bold-fade block text-[clamp(2rem,6vw,4rem)] text-hud">Page not found</span>
      </h1>
      <p className="max-w-md text-muted-foreground">
        This page does not exist. I may have moved or deleted it. Go back to the
        home page, or look at the projects.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center bg-bone px-5 font-mono text-[13px] text-graphite transition-[background-color,transform] duration-150 hover:bg-sodium active:scale-[0.97] motion-reduce:active:scale-100"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-12 items-center border border-line px-5 font-mono text-[13px] text-bone transition-[border-color,transform] duration-150 hover:border-[#4A4944] active:scale-[0.97] motion-reduce:active:scale-100"
        >
          See the projects
        </Link>
      </div>
    </article>
  );
}
