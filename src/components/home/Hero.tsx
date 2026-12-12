"use client";

import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { DESK, gsap, MOTION, PHONE, useGSAP } from "@/lib/gsap";
import { SHOTS } from "@/data/site";

const LINES = [
  ["I", "build", "AI", "agents"],
  ["and", "their", "products"],
];
const LABEL = LINES.map((line) => line.join(" ")).join(" ");
const SUB = ["I'm Mayank, an AI/ML engineering", "student and builder since 2023.", "Based in Dehradun, India"];

const EASE = "cubic-bezier(.16,1,.3,1)";
// Source hover rule: the card under the pointer takes 260 % of a normal width,
// its neighbours 180 / 160 / 140 / 120 %, so the whole row moves like a wave.
const WIDTH = [260, 180, 160, 140, 120];
const widthFor = (i: number, active: number | null) => (active === null ? 100 : (WIDTH[Math.abs(i - active)] ?? 100));

/**
 * Intro, with the source's own timeline values (seconds from page start):
 *   0     page fades in (0.2 s); words rise from a mask, 1 s expo.out, 0.15 s apart
 *   0.6   heading shrinks from 3× (opacity 0.2 → 1), 1.6 s expo.inOut, by animating font-size
 *   1.2   cards rise 200 % out of a 12 px blur while their images grow from 20 %, middle first
 *   1.4   logo flies in from the left, links drop from above, contact flies in from the right
 *   1.5   scroll arrow, 1.6 subtitle lines and the "featured work" label
 * Phones skip the shrink: the heading block rises 25 vh instead, and the cards slide in from the left.
 */
function useIntro(section: React.RefObject<HTMLElement>) {
  useGSAP(() => {
    const show = () => gsap.set(".intro-hidden", { visibility: "visible" });
    const mm = gsap.matchMedia();

    mm.add({ desk: DESK, phone: PHONE, motion: MOTION }, (ctx) => {
      const { desk, motion } = ctx.conditions as { desk: boolean; phone: boolean; motion: boolean };
      if (!motion) {
        show();
        return;
      }

      const tl = gsap.timeline();
      // Source page fade: page and menu 0 → 1 in 0.2 s at load.
      tl.fromTo(["main", "footer", "header > div"], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out", clearProps: "opacity" }, 0)
        .from(".hero-word", { yPercent: 100, duration: 1, ease: "expo.out", stagger: 0.15 }, 0)
        .from(".hero-sub-line", { yPercent: 100, opacity: 0, duration: 0.8, ease: "power4.out", stagger: 0.1 }, 1.6)
        .from("[data-intro=logo]", { x: "-50vw", scale: 1.2, opacity: 0, duration: 1.2, ease: "expo.out" }, 1.4)
        .from("[data-intro=contact]", { x: "50vw", scale: 1.2, opacity: 0, duration: 1.2, ease: "expo.out" }, 1.4);

      if (desk) {
        const title = section.current!.querySelector<HTMLElement>(".hero-title")!;
        const guide = section.current!.querySelector<HTMLElement>(".hero-guide")!;
        const final = parseFloat(getComputedStyle(guide).fontSize);
        // 3× like the source (12em → 4em). The lines wrap while they are big.
        const start = final * 3;

        tl.fromTo(
          title,
          { fontSize: start, opacity: 0.2 },
          { fontSize: final, opacity: 1, duration: 1.6, ease: "expo.inOut", clearProps: "fontSize,opacity" },
          0.6,
        )
          .from("[data-intro=arrow]", { opacity: 0, yPercent: 100, duration: 0.8, ease: "power4.out" }, 1.5)
          .from("[data-intro=divider]", { scale: 0.6, filter: "blur(12px)", opacity: 0, duration: 0.8, ease: "expo.out" }, 1.6)
          .from("[data-intro=nav]", { y: "-10vw", duration: 1.2, ease: "expo.out", stagger: { each: 0.05, from: "start" } }, 1.4)
          .from(".hero-card-img", { scale: 0.2, opacity: 0, duration: 1, ease: "expo.out", stagger: { amount: 0.2, from: "center" }, clearProps: "transform,opacity" }, 1.2)
          .from(".hero-card-inner", { y: "200%", filter: "blur(12px)", duration: 1, ease: "expo.out", stagger: { amount: 0.2, from: "center" }, clearProps: "transform,filter" }, 1.2)
          .fromTo(section.current, { cursor: "progress" }, { cursor: "auto", duration: 0 }, 2.2)
          .fromTo(".hero-works", { pointerEvents: "none" }, { pointerEvents: "auto", duration: 0 }, 2);
      } else {
        tl.from("[data-intro=title-w]", { y: "25vh", opacity: 0.2, duration: 1, ease: "expo.inOut" }, 0.8)
          .from("[data-intro=divider-mob]", { scale: 0.6, filter: "blur(12px)", opacity: 0, duration: 0.8, ease: "expo.out" }, 1.6)
          .from(".hero-mob-card", { x: "-100vw", opacity: 0, scale: 0.4, filter: "blur(12px)", duration: 1, ease: "expo.out", stagger: { each: 0.05, from: "end" } }, 1.2)
          .from("[data-intro=prev]", { x: "-100%", scale: 0, duration: 0.9, ease: "expo.out" }, 1.2)
          .from("[data-intro=next]", { x: "100%", scale: 0, duration: 0.9, ease: "expo.out" }, 1.3);
      }
      // The from-values are in place before this paint, so nothing flashes.
      show();
    });
  });
}

function Card({ shot, i, active, onHover }: { shot: (typeof SHOTS)[number]; i: number; active: number | null; onHover: (i: number) => void }) {
  return (
    <div
      className="min-w-0 px-2.5 transition-[width] duration-500"
      style={{ width: `${widthFor(i, active)}%`, transitionTimingFunction: EASE }}
      onMouseEnter={() => onHover(i)}
    >
      <a
        href={shot.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Open project"
        data-cursor-arrow=""
        onFocus={() => onHover(i)}
        className="hero-card-inner group flex flex-col gap-2"
      >
        <span className="hero-card-img relative block aspect-square overflow-hidden rounded-[2px] border border-paper/10 bg-chip">
          <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 992px) 420px, 70vw" className="object-cover object-top" />
        </span>
        <span className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase">
          <span className="truncate opacity-60 transition-opacity duration-[400ms] group-hover:opacity-100" style={{ transitionTimingFunction: EASE }}>
            {shot.name}
          </span>
          <span
            className="truncate text-right opacity-0 transition-[opacity,transform] duration-[400ms] [transform:translateX(-2em)] group-hover:opacity-100 group-hover:[transform:translateX(0)]"
            style={{ transitionTimingFunction: EASE }}
          >
            {shot.kind}
          </span>
        </span>
      </a>
    </div>
  );
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useIntro(section);

  const scroll = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  const hovering = active !== null;

  return (
    <section
      ref={section}
      id="top"
      className="intro-hidden relative flex flex-col items-center overflow-hidden px-5 pt-[180px] max-desk:pt-[26svh] desk:h-[100svh] desk:min-h-[720px]"
    >
      {/* Content block: on card hover it fades to 20 % and shrinks to 90 % (source: 0.4 s, expo-like out). */}
      <div
        className="flex w-full origin-top flex-col items-center gap-4 transition-[opacity,transform] duration-[400ms]"
        style={{ opacity: hovering ? 0.2 : 1, transform: `scale(${hovering ? 0.9 : 1})`, transitionTimingFunction: EASE }}
      >
        <div data-intro="title-w" className="relative w-full">
          {/* Guide: an invisible copy at the final size keeps the space, so the shrinking heading moves nothing. */}
          <span aria-hidden="true" className="hero-guide invisible flex flex-col items-center font-display text-[clamp(2.75rem,4.45vw,64px)] uppercase leading-[0.9] tracking-[0.01em]">
            {LINES.map((line, l) => (
              <span key={l} className="hero-guide-line whitespace-nowrap pb-[0.06em]">
                {line.join(" ")}
              </span>
            ))}
          </span>
          <h1
            aria-label={LABEL}
            className="hero-title absolute inset-x-0 top-0 flex flex-col items-center text-center font-display text-[clamp(2.75rem,4.45vw,64px)] uppercase leading-[0.9] tracking-[0.01em]"
          >
            {LINES.map((line, l) => (
              <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                {line.map((word, w) => (
                  <span key={word}>
                    {w > 0 && " "}
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <p className="text-center font-mono text-xs uppercase leading-relaxed">
          {SUB.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span className={"hero-sub-line block " + (i === 2 ? "opacity-50" : "")}>{line}</span>
            </span>
          ))}
        </p>
      </div>

      {/* Scroll arrow (desktop) */}
      <div className="mt-6 hidden transition-opacity duration-[400ms] desk:block" style={{ opacity: hovering ? 0 : 1, transitionTimingFunction: EASE }}>
        <span data-intro="arrow" className="block overflow-hidden">
          <ArrowDown className="hero-bob size-4 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      {/* Desktop: a row of six at the bottom of the first screen. */}
      <div className="absolute inset-x-[60px] bottom-6 z-10 hidden desk:block">
        <div className="mb-5 text-center transition-opacity duration-200" style={{ opacity: hovering ? 0 : 1, transitionTimingFunction: EASE }}>
          <p data-intro="divider" className="inline-block font-mono text-xs uppercase opacity-60">
            Featured work
          </p>
        </div>
        <div className="hero-works flex items-end [perspective:2000px]" onMouseLeave={() => setActive(null)}>
          {SHOTS.slice(0, 6).map((shot, i) => (
            <Card key={shot.src} shot={shot} i={i} active={active} onHover={setActive} />
          ))}
        </div>
      </div>

      {/* Phone: a swipe row with arrows. */}
      <div className="mt-16 w-full pb-16 desk:hidden">
        <p data-intro="divider-mob" className="mb-5 text-center font-mono text-xs uppercase opacity-60">
          Featured work
        </p>
        <div ref={row} className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none]">
          {SHOTS.map((shot) => (
            <a key={shot.src} href={shot.href} target="_blank" rel="noopener noreferrer" className="hero-mob-card flex w-[70vw] shrink-0 snap-center flex-col gap-2">
              <span className="relative block aspect-square overflow-hidden rounded-[2px] border border-paper/10 bg-chip">
                <Image src={shot.src} alt={shot.alt} fill sizes="70vw" className="object-cover object-top" />
              </span>
              <span className="font-mono text-xs uppercase opacity-60">{shot.name}</span>
            </a>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" data-intro="prev" onClick={() => scroll(-1)} aria-label="Previous project" className="grid size-11 place-items-center rounded border border-paper/15">
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" data-intro="next" onClick={() => scroll(1)} aria-label="Next project" className="grid size-11 place-items-center rounded border border-paper/15">
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
