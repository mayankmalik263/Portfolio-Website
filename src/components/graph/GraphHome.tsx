import { Check, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import HoverVideo from "@/components/project/HoverVideo";
import RiseText from "@/components/motion/RiseText";
import { EMAIL, LINKS } from "@/data/site";
import {
  ACTIVITY,
  BIG_BRANCHES,
  FACTS,
  LEAD,
  RELEASES,
  SMALL_BRANCHES,
  STATEMENT,
  type Branch,
} from "@/data/home";
import CommitLog from "./CommitLog";
import GraphMotion from "./GraphMotion";
import GraphSection, { Node } from "./GraphSection";
import JobRuler from "./JobRuler";

const RESUME = "/resume.pdf";

/** Hero: a bento of the intro, the status and the commit history, on the first node of the rail. */
function Hero() {
  return (
    <section
      aria-labelledby="hero-h"
      className="grid grid-cols-[var(--g-col)_minmax(0,1fr)] pb-24 pr-5 pt-[104px] sm:pr-10 lg:pb-32 lg:pr-14 lg:pt-[112px]"
    >
      <div className="flex justify-center pt-10 lg:pt-12">
        <Node head />
      </div>
      <div className="grid min-w-0 grid-cols-12 gap-3 lg:gap-4">
        <div data-hero-tile className="g-tile col-span-12 flex flex-col gap-6 p-6 sm:p-10 lg:col-span-8">
          <code className="g-code break-all text-[13px] text-[var(--g-muted)]">$ git log --graph --author=&quot;Mayank Malik&quot;</code>
          <RiseText
            as="h1"
            id="hero-h"
            text="I build AI products end to end."
            delay={0.35}
            className="g-display m-0 max-w-[16ch] text-[clamp(44px,6vw,84px)] font-bold leading-[0.98] tracking-[-0.03em] [text-wrap:balance]"
          />
          <p className="m-0 max-w-[30rem] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-[var(--g-ink-2)]">
            The model, the backend and the interface that people use.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href="#work" className="g-btn g-btn--solid">
              See the work
            </a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className="g-btn g-btn--line">
              Resume
            </a>
          </div>
        </div>

        <aside
          data-hero-tile
          aria-label="Status"
          className="g-tile col-span-12 flex flex-col gap-6 p-6 sm:p-8 lg:col-span-4"
        >
          <p className="m-0 flex items-center gap-2.5 rounded-[4px] bg-[var(--g-ground-3)] px-3.5 py-3 text-[15px] font-medium">
            <Check aria-hidden="true" className="size-4 shrink-0 text-[var(--g-build)]" strokeWidth={2.25} />
            Open to Summer 2027 internships
          </p>
          <dl className="m-0 flex flex-col gap-4">
            {[
              ["Role", "AI engineer and full stack developer"],
              ["Based in", "Dehradun, India"],
              ["Studying", "B.Tech CSE at UPES (2028)"],
              ["Working with", "KASA Traders, Dubai (hybrid)"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5">
                <dt className="text-[13px] text-[var(--g-muted)]">{k}</dt>
                <dd className="m-0 text-base">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            <a href={`mailto:${EMAIL}`} data-contact="" className="g-btn g-btn--line">
              Email me
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="g-btn g-btn--line !px-0 size-12 justify-center"
            >
              <Linkedin aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="g-btn g-btn--line !px-0 size-12 justify-center"
            >
              <Github aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
            </a>
          </div>
        </aside>

        <div data-hero-tile className="g-tile col-span-12 overflow-hidden">
          <CommitLog />
        </div>
      </div>
    </section>
  );
}

function TagIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M2 2h6l6 6-6 6-6-6V2z" stroke="var(--g-ink-2)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="5.5" cy="5.5" r="1.2" fill="var(--g-ink-2)" />
    </svg>
  );
}

function Releases() {
  return (
    <GraphSection id="releases" title="Tagged releases" titleSize="sm">
      <ul className="m-0 grid list-none grid-cols-12 gap-3 p-0 lg:gap-4">
        {RELEASES.map((t) => (
          <li key={t.tag} data-tile className="g-tile col-span-12 flex flex-col gap-3.5 p-6 sm:col-span-6 xl:col-span-3">
            <span className="g-code flex items-center gap-2 text-xs text-[var(--g-muted)]">
              <TagIcon />
              {t.tag}
            </span>
            <strong className="g-display text-[22px] font-medium leading-[1.15] tracking-[-0.01em]">{t.name}</strong>
            <span className="text-[15px] leading-[1.5] text-[var(--g-ink-2)]">{t.line}</span>
          </li>
        ))}
      </ul>
    </GraphSection>
  );
}

function About() {
  return (
    <GraphSection id="about" label="About">
      <div className="grid grid-cols-12 gap-3 lg:gap-4">
        <div data-tile className="g-tile col-span-12 p-6 sm:p-10 lg:col-span-8">
          <h2 className="g-display m-0 text-[clamp(26px,3.1vw,42px)] font-medium leading-[1.14] tracking-[-0.02em]">{STATEMENT}</h2>
        </div>
        <div data-tile className="g-tile col-span-12 flex flex-col gap-2 p-6 sm:p-8 lg:col-span-4">
          <span className="text-sm text-[var(--g-muted)]">GitHub activity</span>
          <span className="g-display text-[clamp(56px,6vw,80px)] font-bold leading-none tracking-[-0.03em]">
            {ACTIVITY.contributions}
          </span>
          <span className="text-[15px] text-[var(--g-ink-2)]">contributions since {ACTIVITY.since}</span>
          <span className="text-[15px] text-[var(--g-ink-2)]">Longest streak: {ACTIVITY.streak}</span>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 text-[15px] underline">
            See my GitHub
          </a>
        </div>
      </div>
    </GraphSection>
  );
}

function BranchLinks({ b }: { b: Branch }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
      <Link href={`/projects/${b.slug}`} className="underline">
        Project page
      </Link>
      {b.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="underline">
          {l.label}
        </a>
      ))}
    </div>
  );
}

function Shot({ b, h, sizes }: { b: Branch; h: string; sizes: string }) {
  return (
    <Link
      href={`/projects/${b.slug}`}
      data-cursor="Open project"
      tabIndex={-1}
      aria-hidden="true"
      className={"g-shot relative block overflow-hidden border-b border-[var(--g-line)] bg-[var(--g-ground-3)] " + h}
    >
      <span className="g-shot-move absolute inset-0 block">
        <Image src={b.img} alt="" fill sizes={sizes} className="object-cover object-top" />
      </span>
      {b.preview ? <HoverVideo src={b.preview} /> : null}
    </Link>
  );
}

function Work() {
  return (
    <GraphSection
      id="work"
      lane="build"
      title="Branches I shipped"
      aside={
        <Link href="/projects" className="text-[15px] underline">
          All 11 projects
        </Link>
      }
    >
      <div className="grid grid-cols-12 gap-3 lg:gap-4">
        {BIG_BRANCHES.map((b, i) => (
          <article
            key={b.slug}
            data-tile
            className={"g-tile col-span-12 flex flex-col overflow-hidden " + (i === 0 ? "lg:col-span-7" : "lg:col-span-5")}
          >
            <Shot b={b} h="h-[240px] sm:h-[300px]" sizes="(min-width: 1024px) 55vw, 100vw" />
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
              <span className="g-code text-xs text-[var(--g-build)]">{b.branch}</span>
              <h3 className="g-display m-0 text-[clamp(28px,2.8vw,34px)] font-bold tracking-[-0.02em]">{b.name}</h3>
              <p className="m-0 text-[17px] leading-[1.55] text-[var(--g-ink-2)]">{b.line}</p>
              {b.proof ? <p className="m-0 text-[15px] leading-[1.5]">{b.proof}</p> : null}
              <div className="mt-auto pt-2">
                <BranchLinks b={b} />
              </div>
            </div>
          </article>
        ))}
        {SMALL_BRANCHES.map((b) => (
          <article key={b.slug} data-tile className="g-tile col-span-12 flex flex-col overflow-hidden sm:col-span-6 xl:col-span-3">
            <Shot b={b} h="h-[160px]" sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" />
            <div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
              <span className="g-code text-xs text-[var(--g-build)]">{b.branch}</span>
              <h3 className="g-display m-0 text-[22px] font-medium tracking-[-0.015em]">{b.name}</h3>
              <p className="m-0 text-[15px] leading-[1.5] text-[var(--g-ink-2)]">{b.line}</p>
              <div className="mt-auto pt-2">
                <BranchLinks b={b} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </GraphSection>
  );
}

function Experience() {
  return (
    <GraphSection id="experience" lane="work" title="Where I committed">
      <p className="-mt-4 m-0 text-[19px] text-[var(--g-ink-2)] lg:-mt-6">Seven months, four teams. Pick a job to read it.</p>
      <div data-tile className="g-tile overflow-hidden">
        <JobRuler />
      </div>
    </GraphSection>
  );
}

function Leadership() {
  return (
    <GraphSection id="leadership" lane="lead" title="People I lead">
      <div data-tile className="g-tile px-6 py-2 sm:px-10 sm:py-4">
        <ul className="g-dim m-0 grid list-none gap-x-12 p-0 lg:grid-cols-2">
          {LEAD.map((l) => (
            <li key={l.role} className="flex flex-col gap-1 border-b border-[var(--g-line)] py-5 last:border-b-0 lg:[&:nth-last-child(2)]:border-b-0">
              <strong className="text-[17px] font-medium">{l.role}</strong>
              <span className="text-[15px] leading-[1.55] text-[var(--g-ink-2)]">{l.impact}</span>
            </li>
          ))}
        </ul>
      </div>
    </GraphSection>
  );
}

/** "Dehradun, with a team in Dubai": the ruled facts of the Cobalt Ledger board, in the Commit Graph colours. */
function Facts() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-h"
      className="grid scroll-mt-24 grid-cols-[var(--g-col)_minmax(0,1fr)] pb-24 pr-5 sm:pr-10 lg:pb-32 lg:pr-14"
    >
      <div className="flex justify-center pt-3">
        <Node />
      </div>
      <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <RiseText
          as="h2"
          id="stack-h"
          text="Dehradun, with a team in Dubai"
          onScroll
          className="g-display m-0 text-[clamp(32px,3.4vw,44px)] font-medium leading-[1.05] tracking-[-0.025em]"
        />
        <dl className="g-dim m-0 flex flex-col border-t border-[var(--g-line)]">
          {FACTS.map((f) => (
            <div
              key={f.k}
              className="grid gap-1 border-b border-[var(--g-line)] py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="g-display text-[15px] font-medium text-[var(--g-muted)]">{f.k}</dt>
              <dd className="m-0 text-base leading-[1.55]">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/**
 * Home page (Round 4 final, 19 Dec 2026): the Commit Graph look with bento tiles on the right of the rail,
 * the README Bento hero idea, and the job ruler, facts and footer of the Cobalt Ledger board.
 */
export default function GraphHome() {
  return (
    <GraphMotion>
      <div className="relative">
        <div aria-hidden="true" className="g-rail">
          <span className="g-rail-fill" />
        </div>
        <Hero />
        <Releases />
        <About />
        <Work />
        <Experience />
        <Leadership />
        <Facts />
      </div>
    </GraphMotion>
  );
}
