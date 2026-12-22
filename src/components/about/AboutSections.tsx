"use client";

import { ArrowDown, ArrowDownRight, ArrowRight, Award, Users, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type RefObject } from "react";
import { Node } from "@/components/graph/GraphSection";
import type { Lane } from "@/data/home";
import { HERO, RECOGNITION, ROLES, SERVICES, TEAMS, WORKS } from "@/data/about";
import { DESK, gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Pill from "./Pill";

// Layout and motion after eliotbesson.com/about. Times are in seconds and come from the source.

const PHONE = "(max-width: 991px)";

/** Number and arrow in front of a row ("01 →"). */
function Num({ i, className = "" }: { i: number; className?: string }) {
  return (
    <span aria-hidden="true" className={"ab-num ab-label flex shrink-0 items-center gap-2 text-[var(--g-muted)] sm:gap-4 " + className}>
      <span>{String(i + 1).padStart(2, "0")}</span>
      <ArrowRight className="size-4 shrink-0" strokeWidth={1.5} />
    </span>
  );
}

function RailNode({ lane, className }: { lane: Lane; className: string }) {
  return (
    <span className={"ab-node " + className}>
      <Node lane={lane} />
    </span>
  );
}

/** Section title: separate words and one round icon, revealed one by one by `riseWords`. */
function Title({ words, icon: Icon, after = [], className = "" }: { words: string[]; icon: LucideIcon; after?: string[]; className?: string }) {
  const word = (w: string) => (
    <Fragment key={w}>
      <span className="rv inline-block">{w}</span>{" "}
    </Fragment>
  );
  return (
    <h2 className={"ab-title " + className}>
      <span className="sr-only">{[...words, ...after].join(" ")}</span>
      <span aria-hidden="true">
        {words.map(word)}
        <span className="rv inline-grid size-[1em] place-items-center rounded-full border border-[var(--g-line)] align-middle">
          <Icon className="rv-icon size-[0.46em]" strokeWidth={1.75} />
        </span>{" "}
        {after.map(word)}
      </span>
    </h2>
  );
}

/** Title words out of a blur when the block reaches 85 % of the screen; then the icon draws on and off in a loop. */
function riseWords(root: RefObject<HTMLElement>) {
  const parts = gsap.utils.toArray<Element>(".rv-icon > *");
  // Set directly: a GSAP revert would leave an empty `pathLength`, which the browser reports as an error.
  parts.forEach((el) => el.setAttribute("pathLength", "100"));
  gsap.set(parts, { strokeDasharray: 100, strokeDashoffset: 100 });
  const loop = gsap
    .timeline({ paused: true, repeat: -1, yoyo: true })
    .to(parts, { strokeDashoffset: 0, duration: 0.65, ease: "sine.inOut" }, 0.3)
    .to({}, { duration: 0.5 });
  return gsap
    .timeline({ scrollTrigger: { trigger: root.current!.querySelector(".ab-title"), start: "top 85%", onEnter: () => void loop.play() } })
    .from(".rv", { opacity: 0, y: 20, filter: "blur(4px)", duration: 0.8, ease: "power4.out", stagger: 0.04 });
}

/** The round mark of the hero: a ring with a git branch in it. */
function Mark() {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="11" className="size-full">
      <ellipse cx="100" cy="100" rx="76" ry="86" transform="rotate(18 100 100)" />
      <path d="M82 60v63M118 85c0 24-36 12-36 34" />
      <circle cx="82" cy="136" r="13" />
      <circle cx="118" cy="72" r="13" />
    </svg>
  );
}

/** Full-screen photo with the title, then the services. The photo gets darker and the mark turns while you scroll. */
export function AboutHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const contact = document.querySelector("header a.g-btn");
      // The button has its own CSS transition on transform; it must not smooth this move.
      const bar = { scale: 1.2, x: "50vw", opacity: 0, duration: 1.2, ease: "expo.out", clearProps: "transform,opacity,transition" };
      const out = (duration: number) => ({ opacity: 0, duration, ease: "expo.out" });

      mm.add(`${DESK} and ${MOTION}`, () => {
        const title = root.current!.querySelector<HTMLElement>(".ab-h1")!;
        gsap.set(contact, { transition: "none" });
        gsap
          .timeline()
          .from(".ab-word", { yPercent: 100, duration: 1.2, ease: "expo.out", stagger: 0.05 }, 0)
          .from(title, { y: () => -0.3 * window.innerHeight, duration: 1.4, ease: "expo.inOut" }, 0.5)
          .from(
            ".ab-line",
            {
              x: (_, line: HTMLElement) => (title.offsetWidth - line.offsetWidth) / 2,
              opacity: 0.2,
              duration: 1.4,
              ease: "expo.inOut",
              stagger: 0.05,
            },
            0.7,
          )
          .from(".ab-mark-in", { scale: 0.4, x: 300, ...out(1) }, 1.3)
          .from(document.querySelectorAll("header .nav-link"), { y: "-10vw", duration: 1.2, ease: "expo.out", stagger: 0.05, clearProps: "transform" }, 1.4)
          .from(contact, bar, 1.4)
          .from(".ab-hint", { y: 80, scale: 1.2, ...out(1) }, 1.5)
          .from(".ab-photo", { scale: 1.2, ...out(1.4) }, 1.6);

        // The mark lands beside the services title at half size, after one full turn.
        const scrub = { trigger: ".ab-services", start: "top bottom", end: "top center", scrub: 0.1, invalidateOnRefresh: true };
        const mid = (el: Element) => {
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2;
        };
        gsap.to(".ab-mark", { y: () => mid(root.current!.querySelector(".ab-help")!) - mid(root.current!.querySelector(".ab-mark-slot")!), scrollTrigger: scrub });
        gsap.to(".ab-mark-size", { scale: 0.5, transformOrigin: "100% 50%", scrollTrigger: scrub });
        gsap
          .timeline({ scrollTrigger: scrub, defaults: { ease: "none" } })
          .to(".ab-mark-turn", { rotationY: 90, duration: 0.2 })
          .to(".ab-mark-turn", { rotationY: 270, duration: 0.49 })
          .to(".ab-mark-turn", { rotationY: 360, duration: 0.31 });

        const items = gsap.utils.toArray<HTMLElement>(".ab-service");
        const light = (on: HTMLElement) => items.forEach((el) => el.classList.toggle("is-on", el === on));
        items.forEach((item) =>
          ScrollTrigger.create({
            // The middle one is sticky, so its row is the trigger.
            trigger: item.parentElement,
            start: "top 70%",
            end: "bottom 70%",
            onEnter: () => light(item),
            onEnterBack: () => light(item),
          }),
        );
      });

      mm.add(`${PHONE} and ${MOTION}`, () => {
        gsap.set(contact, { transition: "none" });
        gsap
          .timeline()
          .from(".ab-line-in", { yPercent: 100, stagger: 0.1, ...out(1) }, 0.15)
          .from(".ab-hint", { y: 80, scale: 1.2, ...out(1) }, 0.5)
          .from(contact, bar, 0.6)
          .from("header button", { x: "-50vw", scale: 1.2, ...out(1.2), clearProps: "transform,opacity" }, 0.6)
          .from(".ab-photo", { scale: 1.2, ...out(1) }, 0.7);
        gsap.utils.toArray<HTMLElement>(".ab-service").forEach((el) =>
          gsap.from(el, { x: 120, ...out(1), scrollTrigger: { trigger: el, start: "top 90%" } }),
        );
      });

      mm.add(MOTION, () => {
        gsap.to(".ab-shade", {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom center", scrub: 0.1 },
        });
      });
    },
    { scope: root },
  );

  // Each service starts four columns further right.
  const COL = ["desk:col-start-1", "desk:col-start-5 desk:sticky desk:top-[20dvh]", "desk:col-start-9"];

  return (
    <section ref={root} aria-labelledby="page-h" className="relative overflow-x-clip pb-16 desk:pb-[88px]">
      <div className="intro-hidden absolute inset-x-0 top-0 h-[100svh] overflow-hidden">
        <div className="ab-photo absolute inset-0">
          <Image src={HERO.photo.src} alt={HERO.photo.alt} fill priority sizes="max(100vw, 160vh)" className="object-cover object-[50%_75%] grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
        </div>
        <div className="ab-shade absolute inset-0 bg-ink opacity-0" />
      </div>

      <div aria-hidden="true" className="ab-mark ab-mark-slot intro-hidden pointer-events-none absolute right-20 top-[calc(100svh-264px)] z-[1] hidden size-[200px] text-[#b4b1ac] desk:block">
        <div className="ab-mark-in size-full">
          <div className="ab-mark-size size-full">
            <div className="ab-mark-turn size-full">
              <Mark />
            </div>
          </div>
        </div>
      </div>

      <div className="ab-w intro-hidden flex h-[100svh] flex-col items-start justify-end pb-8">
        <h1 id="page-h" className="ab-h1 ab-caps m-0 w-full text-[clamp(24px,min(7.7vw,7svh),64px)]">
          <span className="sr-only">{HERO.lines.join(" ")}</span>
          {HERO.lines.map((line) => (
            <span key={line} aria-hidden="true" className="ab-line block w-fit overflow-hidden">
              <span className="ab-line-in block whitespace-nowrap">
                {line.split(" ").map((w, i) => (
                  <Fragment key={i}>
                    {i ? " " : null}
                    <span className="ab-word inline-block">{w}</span>
                  </Fragment>
                ))}
              </span>
            </span>
          ))}
        </h1>
        <div className="ab-hint mt-4">
          <Pill href="#services">Scroll to explore</Pill>
        </div>
      </div>

      <div id="services" className="ab-services ab-w scroll-mt-0 pt-[120px]">
        <RailNode lane="build" className="top-[142px]" />
        <h2 className="ab-help ab-caps m-0 text-[clamp(40px,4.45vw,64px)]">I can help you with</h2>
        <ol className="m-0 mt-14 flex list-none flex-col gap-14 p-0 desk:mb-32 desk:mt-20 desk:gap-0">
          {SERVICES.map((s, i) => (
            <li key={s.text} className="desk:grid desk:min-h-[245px] desk:grid-cols-12 desk:gap-x-5">
              <div className={"ab-service ab-lit flex items-start gap-6 self-start desk:col-span-4 desk:pb-8 " + COL[i] + (i ? "" : " is-on")}>
                <Num i={i} className="pt-2.5" />
                <div className="relative min-w-0 grow">
                  <h3 className="g-display m-0 pr-[92px] text-[28px] font-medium leading-[1.1] tracking-[-0.02em]">
                    {s.title[0]}
                    <br />
                    {s.title[1]}
                  </h3>
                  <span aria-hidden="true" className="ab-thumb absolute right-2 top-0 block size-20 overflow-hidden rounded-[2px] border border-[var(--g-line)] bg-chip">
                    {s.images.map((src) => (
                      <Image key={src} src={src} alt="" fill sizes="80px" className="object-cover object-top" />
                    ))}
                  </span>
                  <p className="ab-label m-0 mt-6 text-[var(--g-ink-2)]">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <ArrowDown aria-hidden="true" className="mx-auto hidden size-4 desk:block" strokeWidth={1.5} />
      </div>
    </section>
  );
}

/** Logo strip on a loop. It follows the direction of the scroll and slides a little extra with it. */
export function AboutTeams() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const row = root.current!.querySelector<HTMLElement>(".ab-row-logos")!;
        const slow = window.innerWidth < 479 ? 0.25 : window.innerWidth < 991 ? 0.5 : 1;
        const loop = gsap.to(".ab-row-logos", {
          xPercent: -100,
          repeat: -1,
          ease: "none",
          duration: 50 * (row.offsetWidth / window.innerWidth) * slow,
        });
        // Far from the start, so the loop can also run backwards.
        loop.totalTime(loop.duration() * 100.5);
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => void loop.timeScale(self.direction),
        });
        gsap.fromTo(
          ".ab-strip",
          { x: "10vw" },
          { x: "-10vw", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="teams-h" className="relative overflow-x-clip py-10">
      <RailNode lane="lead" className="top-[45px]" />
      <h2 id="teams-h" className="ab-label m-0 pl-[var(--g-col)] pr-5 text-center !text-[13px] font-normal desk:pr-[var(--g-col)]">
        Teams and communities I worked with
      </h2>
      <div className="ab-strip ml-[-10%] mt-8 flex w-[120%]">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy ? true : undefined} className="ab-row-logos m-0 flex shrink-0 list-none items-center p-0">
            {TEAMS.map((t) => (
              <li key={t.name} className="flex items-center">
                <span className="flex items-center gap-3 px-8 opacity-60">
                  <span className="relative size-9 overflow-hidden rounded-full bg-paper">
                    <Image src={t.logo} alt="" fill sizes="36px" className="object-cover grayscale" />
                  </span>
                  <span className="g-display whitespace-nowrap text-[22px] font-medium tracking-[-0.02em]">{t.name}</span>
                </span>
                <span aria-hidden="true" className="h-5 w-px bg-paper/25" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

/** Table of recognition. Every row slides in from the right, its name furthest. */
export function AboutRecognition() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        riseWords(root);
        const slide = { opacity: 0, duration: 1, ease: "expo.out" };
        gsap.from(".ab-head", { x: 100, ...slide, stagger: 0.1, scrollTrigger: { trigger: ".ab-heads", start: "top 85%" } });
        gsap.utils.toArray<HTMLElement>(".ab-row").forEach((row) => {
          const q = gsap.utils.selector(row);
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 85%" } })
            .from(q(".ab-num-in"), { x: 50, ...slide }, 0)
            .from(q(".ab-name-in"), { x: 200, ...slide }, 0.05)
            .from(q(".ab-cell-in"), { x: 100, ...slide, stagger: 0.05 }, 0.2);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ab-w overflow-x-clip pb-20 pt-24 desk:pb-[120px] desk:pt-40">
      <RailNode lane="work" className="top-[114px] desk:top-[180px]" />
      <div className="ab-grid">
        <Title
          words={["My", "work", "has", "been", "recognised"]}
          icon={Award}
          after={["by", "programs", "and", "teams", "since", "2024"]}
          className="col-span-12 desk:col-span-6 desk:col-start-5"
        />
      </div>
      <div aria-hidden="true" className="ab-heads ab-grid ab-label mb-8 mt-20 text-[var(--g-muted)] max-[991px]:!hidden">
        <span className="ab-head col-span-4 col-start-5">Name</span>
        <span className="ab-head col-span-2">With</span>
        <span className="ab-head col-span-2">Result</span>
      </div>
      <ol className="m-0 mt-12 list-none p-0 desk:mt-0">
        {RECOGNITION.map((group, i) => (
          <li key={group.name} className="ab-group relative">
            {i ? <div aria-hidden="true" className="my-10 h-px bg-paper/[0.08] desk:my-[60px] desk:ml-[17%]" /> : null}
            <span aria-hidden="true" className="ab-pic absolute left-0 top-1/2 -mt-[72px] hidden size-36 overflow-hidden rounded-[2px] bg-chip desk:block">
              <Image src={group.image} alt="" fill sizes="144px" className="object-cover object-top" />
            </span>
            {group.items.map(([who, result], k) => (
              <div key={who + result} className="ab-row ab-grid items-start gap-y-2 py-2.5">
                {k ? null : (
                  <>
                    <span className="ab-num-in col-span-2 desk:col-start-3">
                      <Num i={i} className="pt-1.5" />
                    </span>
                    <h3 className="ab-name-in g-display col-span-10 m-0 text-[clamp(20px,1.6vw,23px)] font-medium leading-[1.35] tracking-[-0.01em] desk:col-span-4">
                      {group.name}
                    </h3>
                  </>
                )}
                <p className="ab-cell ab-label col-span-5 col-start-3 m-0 pt-1.5 desk:col-span-2 desk:col-start-9">
                  <span className="ab-cell-in block">{who}</span>
                </p>
                <p className="ab-cell ab-label col-span-5 m-0 pt-1.5 desk:col-span-2">
                  <span className="ab-cell-in block">{result}</span>
                </p>
              </div>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Roles, in the place of the source's client quotes (we have no quotes). The title stays while the roles pass. */
export function AboutRoles() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        riseWords(root);
        gsap.from(".ab-roles", {
          x: 300,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.5,
          ease: "expo.out",
          clearProps: "transform,filter",
          scrollTrigger: { trigger: ".ab-roles", start: "top 80%" },
        });
        const items = gsap.utils.toArray<HTMLElement>(".ab-role");
        const light = (on: HTMLElement) => items.forEach((el) => el.classList.toggle("is-on", el === on));
        items.forEach((item) =>
          ScrollTrigger.create({ trigger: item, start: "top 60%", end: "bottom center", onEnter: () => light(item), onEnterBack: () => light(item) }),
        );
      });
      mm.add(`${DESK} and ${MOTION}`, () => {
        gsap.utils.toArray<HTMLElement>(".ab-role-in").forEach((el) =>
          gsap.from(el, {
            x: 300,
            filter: "blur(8px)",
            duration: 1,
            ease: "expo.out",
            clearProps: "transform,filter",
            scrollTrigger: { trigger: el.parentElement, start: "top 80%" },
          }),
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ab-w overflow-x-clip pb-12 pt-20 desk:pt-[120px]">
      <RailNode lane="lead" className="top-[98px] desk:top-[140px]" />
      <div className="ab-grid gap-y-12">
        <div className="col-span-12 desk:col-span-4">
          <Title words={["Teams"]} icon={Users} after={["that", "counted", "on", "me"]} className="max-w-[8em] desk:sticky desk:top-32" />
        </div>
        <ol className="ab-roles col-span-12 m-0 list-none p-0 desk:col-span-6 desk:col-start-7 desk:mt-4">
          {ROLES.map((r, i) => (
            <li key={r.text} className={"ab-role ab-lit relative min-h-[17em] pb-16 desk:pb-20" + (i ? "" : " is-on")}>
              <div className="ab-role-in">
                <Num i={i} className="mb-3 desk:absolute desk:left-0 desk:top-1.5 desk:mb-0 desk:-translate-x-[140%]" />
                <p className="m-0 text-pretty text-[clamp(19px,1.67vw,24px)] font-medium leading-[1.25] tracking-[-0.01em]">{r.text}</p>
                <div className="ab-by mt-6 flex items-center gap-5">
                  <span className="ab-face relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    <Image src={r.logo} alt="" width={40} height={40} className="size-10 max-w-none object-cover grayscale" />
                  </span>
                  <p className="ab-label m-0">
                    {r.role}
                    <br />
                    <span className="text-[var(--g-muted)]">{r.org}</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Picture spots around the hovered name: two at the left of the list, one at the right edge.
const SPOTS = ["left-0", "left-[17.5%]", "right-0"];

/** Four project names. A hovered name grows, the others fade back, and three pictures pop in. */
export function AboutWork() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        riseWords(root)
          .from(".work-note", { opacity: 0, yPercent: 100, duration: 1, ease: "power4.out" }, 0.25)
          .from(".work-link", { x: 300, filter: "blur(8px)", opacity: 0, duration: 0.9, ease: "power4.out", stagger: 0.1, clearProps: "all" }, 0.4);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ab-w overflow-x-clip pb-24 pt-20 desk:pb-[220px] desk:pt-[108px]">
      <RailNode lane="build" className="top-[98px] desk:top-[128px]" />
      <div className="flex items-end justify-between gap-8">
        <Title words={["Here", "is", "a", "selection", "of", "my", "most", "recent", "work"]} icon={ArrowDownRight} className="max-w-[9em]" />
        <p className="ab-label m-0 hidden overflow-hidden pb-2 text-right text-[var(--g-muted)] desk:block">
          <span className="work-note block">
            Point at a name
            <br />
            for a closer look
          </span>
        </p>
      </div>
      <ul className="work-list relative m-0 mt-10 flex list-none flex-col p-0 desk:mt-12">
        {WORKS.map((p) => (
          <li key={p.slug} className="work-item relative">
            <Link href={`/projects/${p.slug}`} data-cursor="View project" data-cursor-arrow="" className="work-link relative z-[1] block w-fit py-1 !no-underline desk:ml-[33.87%]">
              <span className="work-name block">
                <span className="work-title ab-caps block">{p.name}</span>
                <span className="ab-label flex flex-wrap gap-x-4 text-[var(--g-ink-2)]">
                  {p.tags.map((tag) => (
                    <span key={tag} className="work-tag">
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
            <div aria-hidden="true" className="pointer-events-none hidden desk:block">
              {SPOTS.map((spot, k) => (
                <div key={spot} className={`work-asset absolute top-1/2 ${spot} -mt-[96px] aspect-square w-[15.6%] overflow-hidden rounded-[2px] border border-[var(--g-line)] bg-chip`}>
                  <div className="work-asset-in relative size-full">
                    <Image src={p.images[k]} alt="" fill sizes="193px" className="object-cover object-top" />
                  </div>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-12 desk:ml-[33.87%] desk:mt-16">
        <Pill href="/projects" chip>
          See all projects
        </Pill>
      </div>
    </section>
  );
}
