"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Pill from "@/components/Pill";
import { DESK, gsap, MOTION, useGSAP } from "@/lib/gsap";
import ProjectDetails, { type DetailsData } from "./ProjectDetails";
import MediaViewer, { type Shot } from "./MediaViewer";

export type ProjectViewData = DetailsData & {
  /** Short tags shown above the title. */
  chips: string[];
  /** One sentence under the title. */
  summary: string;
  shots: Shot[];
};

// Card widths, measured on the source at 1440 px (reanimate `ref-hover`):
// rest 217 px each; on hover the card grows to 446 px and the others shrink to 171 px.
const GROW = 446 / 217;
const SHRINK = 171 / 217;

/**
 * Project page, after the source's work page:
 * one screen with tags, the title, one sentence and a "Project details" button,
 * and a row of numbered media cards at the bottom.
 *
 * Load (reanimate `ref-load`, seconds):
 *   0.2   title letters rise 1.67× their height from the centre out, 0.9 s power3.out, ~0.06 s apart
 *   0.65  the sentence rises 80 px, 1.2 s power3.out
 *   1.45  "All projects" and "Project details" fade up 40 px, 0.8 s power3.out
 *   1.55  tags fade in; the cards rise from below the screen, 0.9 s power3.out
 * Card hover (`ref-hover`): width and height grow together in 0.5 s power4.out, the label slides in
 * 24 px from the left, and the title block dims to 20 %.
 */
export default function ProjectView({ data }: { data: ProjectViewData }) {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<number | null>(null);
  const [details, setDetails] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const chars = gsap.utils.toArray<HTMLElement>(".pv-char");
        gsap
          .timeline({ delay: 0.2 })
          .from(chars, {
            yPercent: 167,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: { each: Math.min(0.06, 0.7 / chars.length), from: "center" },
          })
          .from(".pv-sum", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out" }, 0.45)
          .from(".pv-btn", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, 1.25)
          .from(".pv-chip", { opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.05 }, 1.35)
          .from(".pv-card", { y: () => window.innerHeight * 0.5, duration: 0.9, ease: "power3.out" }, 1.35);
      });
    },
    { scope: root },
  );

  // Hover: grow one card, shrink the others (desktop only; the phone row scrolls instead).
  const focus = contextSafe((i: number | null) => {
    if (!window.matchMedia(DESK).matches) return;
    const cards = gsap.utils.toArray<HTMLElement>(".pv-card", root.current);
    const base = Number(row.current?.dataset.base);
    if (!base) return;
    const reduce = !window.matchMedia(MOTION).matches;
    const d = reduce ? 0 : 0.5;
    gsap.to(cards, {
      width: (k: number) => (i === null ? base : k === i ? base * GROW : base * SHRINK),
      duration: d,
      ease: "power4.out",
      overwrite: "auto",
    });
    cards.forEach((card, k) => {
      const label = card.querySelector(".pv-label");
      const num = card.querySelector(".pv-num");
      gsap.to(label, { opacity: k === i ? 1 : 0, x: k === i ? 0 : -24, duration: d, ease: "power4.out", overwrite: "auto" });
      gsap.to(num, { opacity: k === i ? 1 : 0.6, duration: d, ease: "power4.out", overwrite: "auto" });
    });
    gsap.to(".pv-head", { opacity: i === null ? 1 : 0.2, duration: d, ease: "power4.out", overwrite: "auto" });
  });

  // The rest width of a card, from the CSS. Inline widths are cleared on resize so the CSS wins again.
  useEffect(() => {
    const measure = () => {
      const cards = gsap.utils.toArray<HTMLElement>(".pv-card", root.current);
      gsap.set(cards, { clearProps: "width" });
      gsap.set(gsap.utils.toArray(".pv-label", root.current), { x: window.matchMedia(DESK).matches ? -24 : 0, clearProps: "opacity" });
      if (row.current && cards[0]) row.current.dataset.base = String(cards[0].getBoundingClientRect().width);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const openDetails = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    opener.current = e.currentTarget;
    setDetails(true);
  };
  const closeDetails = useCallback(() => {
    setDetails(false);
    opener.current?.focus();
  }, []);

  const openView = (i: number, e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    focus(null);
    setView(i);
  };
  const closeView = useCallback(() => {
    setView(null);
    opener.current?.focus();
  }, []);

  const words = data.title.split(" ");

  return (
    <section ref={root} className="relative flex flex-col desk:h-[calc(100svh-84px)] desk:min-h-[640px]">
      <div className="pv-head relative px-5 pt-6 sm:px-10 md:px-20 desk:pt-4">
        <div className="pv-btn mb-8 desk:absolute desk:left-20 desk:top-4 desk:mb-0">
          <Pill href="/projects">All projects</Pill>
        </div>

        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <ul className="flex flex-wrap justify-center gap-1" aria-label="Tags">
            {data.chips.map((chip) => (
              <li key={chip} className="pv-chip rounded-[2px] bg-chip px-1.5 py-1 font-mono text-[11px] uppercase leading-none text-paper/80">
                {chip}
              </li>
            ))}
          </ul>

          <h1
            aria-label={data.title}
            className={
              "mt-3 text-balance font-display uppercase leading-[0.9] tracking-[0.01em] " +
              // Long names (over 20 letters) step down so they stay on two lines above the cards.
              (data.title.length > 20 ? "text-[clamp(2.5rem,4.4vw,64px)]" : "text-[clamp(3rem,6.7vw,96px)]")
            }
          >
            {words.map((word, w) => (
              <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, c) => (
                  <span key={c} className="pv-char inline-block">
                    {ch}
                  </span>
                ))}
                {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
              </span>
            ))}
          </h1>

          <p className="pv-sum mt-4 max-w-[420px] text-pretty font-mono text-[13px] uppercase leading-[1.6] text-paper/60">
            {data.summary}
          </p>

          <div className="pv-btn mt-6">
            <a href="#project-details" onClick={openDetails} aria-haspopup="dialog" className="rounded outline-offset-4">
              <Pill asSpan>Project details</Pill>
            </a>
          </div>
        </div>
      </div>

      {data.shots.length > 0 && (
        <div className="mt-12 desk:absolute desk:inset-x-0 desk:bottom-4 desk:mt-0">
          <div
            ref={row}
            onMouseLeave={() => focus(null)}
            className="flex snap-x snap-mandatory gap-0 overflow-x-auto px-3 pb-4 sm:px-8 desk:snap-none desk:items-end desk:justify-center desk:overflow-visible desk:px-[70px] desk:pb-0 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none" }}
          >
            {data.shots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                onMouseEnter={() => focus(i)}
                onFocus={() => focus(i)}
                onBlur={() => focus(null)}
                onClick={(e) => openView(i, e)}
                data-cursor="View"
                aria-label={`Open ${shot.label}, ${i + 1} of ${data.shots.length}`}
                className="pv-card group w-[72vw] shrink-0 snap-center p-2 text-left outline-offset-0 sm:w-[44vw] desk:w-[calc(min(100vw-140px,1300px)/6)] desk:p-[10px]"
              >
                <span className="relative block aspect-square overflow-hidden rounded-[2px] bg-chip">
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(min-width: 992px) 460px, 72vw"
                    className="object-cover object-top"
                    priority={i < 3}
                  />
                </span>
                <span className="mt-2 flex gap-3 whitespace-nowrap font-mono text-xs uppercase leading-[18px]">
                  <span className="pv-num opacity-60">/{String(i + 1).padStart(2, "0")}</span>
                  <span className="pv-label text-paper desk:opacity-0">{shot.label}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <ProjectDetails open={details} onClose={closeDetails} data={data} />
      <MediaViewer index={view} shots={data.shots} onClose={closeView} onIndex={setView} />
    </section>
  );
}

