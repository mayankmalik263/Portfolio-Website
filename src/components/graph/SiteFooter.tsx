import Link from "next/link";
import RiseText from "@/components/motion/RiseText";
import { EMAIL, LINKS } from "@/data/site";

const RESUME = "/resume.pdf";

/** Site footer on every page: the Commit Graph sign-off, then the Cobalt Ledger footer columns. */
export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="graph grid grid-cols-[var(--g-col)_minmax(0,1fr)] border-t border-[var(--g-line)] pb-12 pr-5 pt-16 sm:pr-10 lg:pb-14 lg:pr-14 lg:pt-20"
    >
      <div className="flex justify-center pt-1">
        <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="8" cy="20" r="4" stroke="var(--g-main)" strokeWidth="2" />
          <circle cx="20" cy="8" r="4" stroke="var(--g-build)" strokeWidth="2" />
          <path d="M8 16V12a4 4 0 0 1 4-4h4" stroke="var(--g-main)" strokeWidth="2" />
        </svg>
      </div>
      <div className="flex min-w-0 flex-col gap-12">
        <code className="g-code text-[13px] text-[var(--g-muted)]">$ git push origin future</code>
        <a
          href={`mailto:${EMAIL}`}
          data-contact=""
          data-cursor="Get in touch"
          className="g-display block text-[clamp(56px,9.4vw,128px)] font-bold leading-[0.92] tracking-[-0.035em] no-underline"
        >
          <RiseText text="Next commit:" onScroll className="block" />
          <RiseText text="your team." onScroll delay={0.2} className="block" />
        </a>

        <div className="grid gap-10 border-t border-[var(--g-line)] pt-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,6fr)_repeat(3,minmax(0,2fr))]">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <span className="g-display text-[clamp(30px,3.2vw,44px)] font-semibold leading-[1.05] tracking-[-0.028em]">
              If you build in AI, let’s talk.
            </span>
            <a href={`mailto:${EMAIL}`} data-contact="" className="g-display text-[clamp(18px,1.7vw,22px)] font-medium underline">
              {EMAIL}
            </a>
          </div>
          <nav aria-label="Work" className="flex flex-col gap-2.5 text-[15px]">
            <span className="g-display font-medium text-[var(--g-muted)]">Work</span>
            <Link href="/projects/parakh">Parakh</Link>
            <Link href="/projects/agent-fleet">Agent Fleet</Link>
            <Link href="/projects/samiksha">Samiksha</Link>
            <Link href="/projects">All projects</Link>
          </nav>
          <nav aria-label="Elsewhere" className="flex flex-col gap-2.5 text-[15px]">
            <span className="g-display font-medium text-[var(--g-muted)]">Elsewhere</span>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <Link href="/blog">Writing</Link>
          </nav>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="g-display font-medium text-[var(--g-muted)]">Status</span>
            <span>Open to Summer 2027 internships</span>
          </div>
        </div>

        <p className="m-0 text-[13px] text-[var(--g-muted)]">Mayank Malik © 2026</p>
      </div>
    </footer>
  );
}
