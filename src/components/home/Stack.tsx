"use client";

import { ChevronDown, ChevronUp, PenLine, Users } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { DESK, gsap, loopGlyphs, MOTION, primeGlyphs, useGSAP } from "@/lib/gsap";
import { LINKS, SHOTS } from "@/data/site";
import Pill from "@/components/Pill";
import Words, { RV_FROM } from "./ScrubText";

// Source stack positions (1 em = 16 px). Slot 0 is the card that has just left: it drops below
// the clip edge and tips back 20° (the source uses 45 em on a taller card; here it is 160 % of
// the card height, so it always clears the clip). Slot 1 is the front card; each slot behind
// sits 1 em higher and 4 % smaller.
const SLOT = [
  "scale(0.9) rotateX(-20deg) translateY(160%)",
  "scale(1) translateY(-16px)",
  "scale(0.96) translateY(-32px)",
  "scale(0.92) translateY(-48px)",
  "scale(0.88) translateY(-64px)",
  "scale(0.84) translateY(-80px)",
];

type Dir = "next" | "prev";

/** Arrow button with the source hover: the icon leaves through a blur and a copy comes in (0.5 s). */
function Arrow({ dir, onClick }: { dir: Dir; onClick: () => void }) {
  const Icon = dir === "prev" ? ChevronUp : ChevronDown;
  return (
    <button type="button" onClick={onClick} aria-label={dir === "prev" ? "Previous card" : "Next card"} className={`stack-arrow stack-arrow-${dir} relative grid size-11 place-items-center overflow-hidden rounded border border-paper/15`}>
      <Icon className="stack-arrow-icon size-4" aria-hidden="true" />
      <Icon className="stack-arrow-copy absolute size-4" aria-hidden="true" />
    </button>
  );
}

export default function Stack() {
  const root = useRef<HTMLElement>(null);
  const count = SHOTS.length;
  // order[k] = shot index in slot k. Start with shot 0 in front (slot 1).
  const [order, setOrder] = useState(() => [count - 1, ...SHOTS.map((_, i) => i).slice(0, count - 1)]);
  const [dir, setDir] = useState<Dir>("next");

  const go = (d: Dir) => {
    setDir(d);
    setOrder((o) => (d === "next" ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, -1)]));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, desk: DESK }, (ctx) => {
        const { motion, desk } = ctx.conditions as { motion: boolean; desk: boolean };
        if (!motion) return;
        primeGlyphs(".rv-glyph");
        gsap
          .timeline({ scrollTrigger: { trigger: ".stack-head", start: "top 90%" } })
          .from(".rv", { ...RV_FROM, duration: 0.8, ease: "power4.out", stagger: { amount: 0.5 } })
          .from(".stack-btn", { opacity: 0, y: 40, duration: 0.8, ease: "power4.out" }, 0.45)
          // Source: icon loops start with the button ("<" = 0.45 s).
          .add(() => void loopGlyphs(".rv-glyph"), "<");
        gsap.from(".stack-nav > *", {
          opacity: 0,
          x: 80,
          duration: 0.7,
          ease: "power4.out",
          stagger: { each: 0.1 },
          scrollTrigger: { trigger: ".stack-nav", start: desk ? "top 40%" : "top 90%" },
        });
        gsap.from(".stack-in", {
          scale: 0.2,
          y: "70%",
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.08, from: "end" },
          delay: 0.15,
          clearProps: "transform",
          scrollTrigger: { trigger: ".stack-cards", start: "top 90%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="writing" className="relative flex flex-col items-center overflow-x-clip px-5 pb-40 pt-[140px]">
      <div className="stack-head flex flex-col items-center">
        <Words
          tokens={[
            "Outside", "client", "work", "I", "lead", "the", "UPES", "IET", "chapter", { icon: Users, label: "and" },
            "and", "write", "about", "building", "agents", { icon: PenLine, label: "in public" },
          ]}
          className="max-w-[720px] text-center text-[clamp(2rem,3.4vw,48px)] font-medium leading-[1.1] tracking-[-0.015em]"
        />
        <div className="stack-btn mt-8">
          <Pill href={LINKS.posts} external>
            Read the posts
          </Pill>
        </div>
      </div>

      <div className="relative mt-32 w-full max-w-[520px]">
        {/* The clip hides the card that has just dropped out; the padding leaves room for the cards behind. */}
        <div className="-mt-28 overflow-hidden pt-28">
        <div className="stack-cards relative aspect-[4/3] [perspective:1200px]" aria-live="polite">
          {order.map((shotIndex, slot) => {
            const shot = SHOTS[shotIndex];
            const front = slot === 1;
            const delay = dir === "next" ? slot * 0.05 : 0;
            return (
              <div
                key={shot.src}
                className="stack-slide absolute inset-0"
                style={{
                  zIndex: count - slot + (slot === 0 ? count : 0),
                  transform: SLOT[slot] ?? SLOT[SLOT.length - 1],
                  transition: `transform ${dir === "next" ? "0.5s cubic-bezier(.16,1,.3,1.2)" : "0.35s cubic-bezier(.16,1,.3,1)"} ${delay}s`,
                }}
              >
                <a
                  href={shot.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={front ? 0 : -1}
                  aria-hidden={!front}
                  data-cursor="Open project"
                  data-cursor-arrow=""
                  className="stack-in group block size-full overflow-hidden rounded-md border border-paper/10 bg-chip"
                >
                  <span className="relative block size-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-95">
                    <Image src={shot.src} alt={shot.alt} fill sizes="520px" className="object-cover object-top" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-ink/90 to-transparent p-4 font-mono text-xs uppercase">
                    <span className={"stack-tag stack-tag-a " + (front ? "is-front" : "")}>{shot.name}</span>
                    <span className={"stack-tag stack-tag-b " + (front ? "is-front" : "")}>{shot.kind}</span>
                  </span>
                </a>
              </div>
            );
          })}
        </div>
        </div>

        <div className="stack-nav absolute -right-4 top-1/2 flex -translate-y-1/2 translate-x-full flex-col gap-2 max-sm:static max-sm:mt-6 max-sm:translate-x-0 max-sm:translate-y-0 max-sm:flex-row max-sm:justify-center">
          <Arrow dir="prev" onClick={() => go("prev")} />
          <Arrow dir="next" onClick={() => go("next")} />
        </div>
      </div>
    </section>
  );
}
