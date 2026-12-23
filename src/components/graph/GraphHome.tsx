import { Check, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import RiseText from "@/components/motion/RiseText";
import { EMAIL, LINKS } from "@/data/site";
import {
  ACTIVITY,
  RELEASES,
  STATEMENT,
  type Branch,
} from "@/data/home";
import GraphMotion from "./GraphMotion";
import GraphSection, { Node } from "./GraphSection";
import HeroTree from "./HeroTree";
import { JobRailway, LeadHall, TwoCities } from "./PaperSections";
import AboutDesk from "./AboutDesk";
import ReleaseCard from "./ReleaseCard";
import WorkBook from "./WorkBook";

const RESUME = "/resume.pdf";

/** Hero: the intro beside the commit history as a 3D tree, then the status. */
function Hero() {
  return (
    <section aria-labelledby="hero-h" className="relative grid grid-cols-[var(--g-col)_minmax(0,1fr)] pb-24 pr-5 pt-[104px] sm:pr-10 lg:pb-32 lg:pr-14 lg:pt-[112px]">
      <div className="flex justify-center pt-10 lg:pt-12">
        <Node head />
      </div>
      <div className="min-w-0">
        <HeroTree>
          <code className="g-code break-all text-[13px] text-[var(--g-muted)]">$ git log --graph --author=&quot;Mayank Malik&quot;</code>
          <RiseText
            as="h1"
            id="hero-h"
            text="I build AI products end to end."
            delay={0.35}
            className="g-display m-0 text-[clamp(44px,5.8vw,84px)] font-bold leading-[0.98] tracking-[-0.03em]"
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
        </HeroTree>
        <aside
          data-hero-tile
          aria-label="Status"
          className="g-tile relative z-[3] mt-6 flex flex-col gap-6 p-6 sm:p-8"
        >
          <p className="m-0 flex items-center self-start gap-2.5 rounded-[4px] bg-[var(--g-ground-3)] px-3.5 py-3 text-[15px] font-medium">
            <Check aria-hidden="true" className="size-4 shrink-0 text-[var(--g-build)]" strokeWidth={2.25} />
            Open to Summer 2027 internships
          </p>
          <dl className="m-0 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
          <div className="flex flex-wrap items-center gap-2">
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
          <li key={t.tag} data-tile className="g-tile col-span-12 flex flex-col overflow-hidden sm:col-span-6 xl:col-span-3" style={{ "--lane": `var(--g-${t.lane})` } as CSSProperties}>
            <ReleaseCard tag={t.tag}>
              <div className="flex flex-col gap-3 p-6">
                <span className="g-code flex items-center gap-2 text-xs text-[var(--lane)]">
                  <TagIcon />
                  {t.tag}
                </span>
                <strong className="g-display text-[22px] font-medium leading-[1.15] tracking-[-0.01em]">{t.name}</strong>
                <span className="text-[15px] leading-[1.5] text-[var(--g-ink-2)]">{t.line}</span>
              </div>
            </ReleaseCard>
          </li>
        ))}
      </ul>
    </GraphSection>
  );
}

function About() {
  return (
    <GraphSection id="about" label="About">
      <div data-tile>
        <AboutDesk>
          <div className="grid gap-1">
            <span className="text-sm text-[var(--g-muted)]">GitHub activity</span>
            <span className="g-display text-[clamp(56px,6vw,80px)] font-bold leading-none tracking-[-0.03em]">{ACTIVITY.contributions}</span>
            <span className="mt-1 text-[15px] text-[var(--g-ink-2)]">contributions since {ACTIVITY.since}</span>
            <span className="text-[15px] text-[var(--g-ink-2)]">Longest streak: {ACTIVITY.streak}</span>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="justify-self-start pt-2 text-[15px] underline">
              See my GitHub
            </a>
          </div>
        </AboutDesk>
      </div>
    </GraphSection>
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
      <WorkBook />
    </GraphSection>
  );
}

function Experience() {
  return (
    <GraphSection id="experience" lane="work" title="Where I committed">
      <p className="-mt-4 m-0 text-[19px] text-[var(--g-ink-2)] lg:-mt-6">Seven months, four teams. Pick a job to read it.</p>
      <JobRailway />
    </GraphSection>
  );
}

function Leadership() {
  return (
    <GraphSection id="leadership" lane="lead" title="People I lead">
      <LeadHall />
    </GraphSection>
  );
}

function Facts() {
  return (
    <GraphSection id="stack" title="Dehradun, with a team in Dubai">
      <TwoCities />
    </GraphSection>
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
