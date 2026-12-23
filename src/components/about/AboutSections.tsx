"use client";

import { ArrowDown, ArrowDownRight, ArrowRight, Award, Users, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type RefObject } from "react";
import { Node } from "@/components/graph/GraphSection";
import type { Lane } from "@/data/home";
import { HERO, SERVICES, TEAMS } from "@/data/about";
import { DESK, gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Gallery from "./Gallery";
import Pill from "./Pill";
import RecognitionDeck from "./RecognitionDeck";
import SolarSystem from "./SolarSystem";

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
              <Link
                href={`/projects#${s.id}`}
                data-cursor="See projects"
                data-cursor-arrow=""
                className={"ab-service ab-lit flex items-start gap-6 self-start !no-underline desk:col-span-4 desk:pb-8 " + COL[i] + (i ? "" : " is-on")}
              >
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
                  <span className="ab-label mt-4 block underline underline-offset-4">See projects</span>
                </div>
              </Link>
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
          duration: 75 * (row.offsetWidth / window.innerWidth) * slow,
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
                <span className="flex items-center gap-3 px-8">
                  <span className="relative size-9 overflow-hidden rounded-full bg-paper">
                    <Image src={t.logo} alt="" fill sizes="36px" className="object-cover" />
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

/** Title and card deck of recognition. */
export function AboutRecognition() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => void riseWords(root));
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
          className="col-span-12 desk:col-span-8"
        />
      </div>
      <RecognitionDeck />
    </section>
  );
}

/** Teams as a solar system, in the place of the source's client quotes (we have no quotes). */
export function AboutRoles() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => void gsap.matchMedia().add(MOTION, () => void riseWords(root)), { scope: root });

  return (
    <section ref={root} className="ab-w overflow-x-clip pb-20 pt-20 desk:pb-[120px] desk:pt-[120px]">
      <RailNode lane="lead" className="top-[98px] desk:top-[140px]" />
      <Title words={["Teams"]} icon={Users} after={["that", "counted", "on", "me"]} />
      <SolarSystem />
    </section>
  );
}

// Picture spots around the hovered name: two at the left of the list, one at the right edge.
/** The newest projects in a hall that the visitor can walk through. */
export function AboutWork() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => void gsap.matchMedia().add(MOTION, () => void riseWords(root)), { scope: root });

  return (
    <section ref={root} className="ab-w overflow-x-clip pb-24 pt-20 desk:pb-[220px] desk:pt-[108px]">
      <RailNode lane="build" className="top-[98px] desk:top-[128px]" />
      <Title words={["Here", "is", "a", "selection", "of", "my", "most", "recent", "work"]} icon={ArrowDownRight} className="max-w-[9em]" />
      <div className="mt-10 desk:mt-14">
        <Gallery />
      </div>
    </section>
  );
}
