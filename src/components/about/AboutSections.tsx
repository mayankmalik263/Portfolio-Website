"use client";

import { ArrowRight, Award, Users } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import Words, { RV_FROM, type Token } from "@/components/home/ScrubText";
import MediaReveal from "@/components/motion/MediaReveal";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { HERO, RECOGNITION, ROLES, SERVICES, TEAMS } from "@/data/about";
import { DESK, gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Number and arrow in front of a list row, as on the source ("01 →"). */
function Index({ i }: { i: number }) {
  return (
    <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-paper/60">
      {num(i)}
      <ArrowRight className="size-3" strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

/** A statement whose words come out of a blur when it scrolls into view (the site's word reveal). */
function Statement({ tokens, className }: { tokens: Token[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from(".rv", {
          ...RV_FROM,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.04,
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root}>
      <Words tokens={tokens} className={className} />
    </div>
  );
}

/**
 * Hero: the source shows a full-screen portrait with the title at the bottom left.
 * Our photo is small (400 × 533), so it stays a portrait frame on the right.
 * Title lines rise out of their mask (1.1 s power4.out, 0.1 s apart); the photo opens from the bottom.
 */
export function AboutHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ delay: 0.15 })
          .from(".ah-line", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.1 })
          .from(".ah-hint", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" }, 0.6);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex flex-col gap-10 px-5 pb-10 pt-6 sm:px-10 md:px-20 desk:h-[calc(100svh-84px)] desk:min-h-[640px] desk:flex-row desk:items-end desk:justify-between desk:pb-12"
    >
      <div className="order-2 flex flex-col gap-6 desk:order-1">
        <h1 className="font-display text-[clamp(2.75rem,6vw,88px)] uppercase leading-[0.9] tracking-[0.01em]">
          {HERO.lines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <span className="ah-line block">{line}</span>
            </span>
          ))}
        </h1>
        <p className="ah-hint flex items-center gap-3 font-mono text-xs uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-paper" />
          Scroll to explore
        </p>
      </div>
      <MediaReveal className="order-1 aspect-[3/4] w-full max-w-[360px] self-center overflow-hidden rounded-[2px] bg-chip desk:order-2 desk:h-[min(600px,calc(100%-24px))] desk:w-auto desk:max-w-none desk:self-start">
        <Image
          src={HERO.photo.src}
          alt={HERO.photo.alt}
          fill
          priority
          sizes="(min-width: 992px) 450px, 360px"
          className="object-cover grayscale contrast-[1.08]"
        />
      </MediaReveal>
    </section>
  );
}

/**
 * "I can help you with": on desktop a pinned scene. The three services sit on a diagonal,
 * and each one comes out of a blur in turn as you scroll; the one before it dims (scrubbed, 1 s catch-up).
 * On phones they are a plain list.
 */
export function AboutServices() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(`${DESK} and ${MOTION}`, () => {
        const items = gsap.utils.toArray<HTMLElement>(".as-item");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top+=84", end: "bottom bottom", scrub: 1 },
        });
        gsap.set(items, { opacity: 0.12, filter: "blur(6px)", y: 30 });
        items.forEach((item, i) => {
          tl.to(item, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, ease: "power2.out" }, i * 1.2);
          if (i > 0) tl.to(items[i - 1], { opacity: 0.25, filter: "blur(3px)", duration: 1, ease: "power2.out" }, i * 1.2);
        });
        tl.to({}, { duration: 0.6 });
      });
    },
    { scope: root },
  );

  const SPOTS = ["desk:left-0 desk:top-[14%]", "desk:left-[34%] desk:top-[46%]", "desk:right-0 desk:top-[6%]"];

  return (
    <section ref={root} className="relative px-5 py-24 sm:px-10 md:px-20 desk:h-[260vh] desk:py-0">
      <div className="desk:sticky desk:top-[84px] desk:h-[calc(100svh-84px)] desk:py-12">
        <h2 className="font-display text-[clamp(2.25rem,3.4vw,48px)] uppercase leading-[0.9] tracking-[0.01em]">I can help you with</h2>
        <ol className="relative mt-12 flex flex-col gap-14 desk:mt-0 desk:h-[calc(100%-60px)]">
          {SERVICES.map((s, i) => (
            <li key={s.text} className={`as-item flex gap-5 desk:absolute desk:w-[420px] ${SPOTS[i]}`}>
              <Index i={i} />
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <h3 className="text-[clamp(1.5rem,2.4vw,36px)] font-medium leading-[1.02] tracking-[-0.02em]">
                    {s.title[0]}
                    <br />
                    {s.title[1]}
                  </h3>
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-[2px] bg-chip desk:size-24">
                    <Image src={s.image} alt="" fill sizes="96px" className="object-cover object-top" />
                  </span>
                </div>
                <p className="max-w-[320px] font-mono text-xs uppercase leading-[1.6] text-paper/70">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Logo row that runs on a loop, after the source's "brands and agencies" strip. Stops with reduced motion. */
export function AboutTeams() {
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {TEAMS.map((t) => (
        <li key={t.name} className="flex items-center gap-3 border-r border-paper/15 px-8">
          <span className="relative size-7 overflow-hidden rounded-full bg-paper">
            <Image src={t.logo} alt="" fill sizes="28px" className="object-cover grayscale" />
          </span>
          <span className="whitespace-nowrap text-lg font-medium tracking-[-0.01em] text-paper/80">{t.name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="flex flex-col items-center gap-8 py-16">
      <h2 className="font-mono text-xs uppercase">Teams and communities I worked with</h2>
      <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max" style={{ ["--marquee-duration" as string]: "50s" }}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

/** Table of real recognition, in the layout of the source's awards table. */
export function AboutRecognition() {
  return (
    <section className="px-5 py-24 sm:px-10 md:px-20">
      <div className="mx-auto flex max-w-[1060px] flex-col gap-16">
        <Statement
          tokens={["Programs", "and", "teams", "have", "recognised", { icon: Award, label: "awards" }, "my", "work", "since", "2024"]}
          className="max-w-[560px] text-[clamp(1.75rem,2.6vw,36px)] font-medium leading-[1.1] tracking-[-0.015em]"
        />
        <div>
          <div className="hidden grid-cols-[80px_1.2fr_1fr_1fr] gap-5 pb-6 font-mono text-[11px] uppercase text-paper/60 md:grid">
            <span />
            <span>Name</span>
            <span>With</span>
            <span>Result</span>
          </div>
          <ScrollReveal as="ol" y={30} blur={4}>
            {RECOGNITION.map((row, i) => (
              <li key={row.name} className="grid grid-cols-[48px_1fr] gap-x-5 gap-y-4 border-t border-paper/10 py-8 md:grid-cols-[80px_1.2fr_2fr]">
                <Index i={i} />
                <p className="text-lg font-medium tracking-[-0.01em]">{row.name}</p>
                <dl className="col-start-2 flex flex-col gap-3 font-mono text-[11px] uppercase leading-[1.5] md:col-start-3">
                  {row.items.map(([withWho, result]) => (
                    <div key={withWho + result} className="grid grid-cols-2 gap-5">
                      <dt>{withWho}</dt>
                      <dd className="text-paper/80">{result}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Roles, in the layout of the source's testimonials: the heading stays on the left,
 * and the entry at the middle of the screen is sharp while the others fade back (0.6 s).
 */
export function AboutRoles() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>(".ar-item");
        gsap.set(items, { opacity: 0.2, filter: "blur(2px)" });
        items.forEach((item) =>
          ScrollTrigger.create({
            trigger: item,
            start: "top 62%",
            end: "bottom 38%",
            onToggle: (self) =>
              gsap.to(item, {
                opacity: self.isActive ? 1 : 0.2,
                filter: self.isActive ? "blur(0px)" : "blur(2px)",
                duration: 0.6,
                ease: "power2.out",
                overwrite: "auto",
              }),
          }),
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grid grid-cols-1 gap-12 px-5 py-24 sm:px-10 md:px-20 desk:grid-cols-12 desk:gap-5">
      <div className="desk:col-span-4">
        <div className="desk:sticky desk:top-[40vh]">
          <Statement
            tokens={["Teams", "that", "counted", "on", "me", { icon: Users, label: "people" }]}
            className="max-w-[340px] text-[clamp(1.75rem,2.6vw,36px)] font-medium leading-[1.1] tracking-[-0.015em]"
          />
        </div>
      </div>
      <ol className="flex flex-col gap-20 desk:col-span-6 desk:col-start-7 desk:py-[20vh]">
        {ROLES.map((r, i) => (
          <li key={r.text} className="ar-item flex gap-5">
            <Index i={i} />
            <div className="flex flex-col gap-5">
              <p className="text-pretty text-[clamp(1.125rem,1.5vw,20px)] font-medium leading-[1.25] tracking-[-0.01em]">{r.text}</p>
              <div className="flex items-center gap-3">
                <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-paper">
                  <Image src={r.logo} alt="" fill sizes="32px" className="object-cover grayscale" />
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.5]">
                  {r.role}
                  <br />
                  <span className="text-paper/60">{r.org}</span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
