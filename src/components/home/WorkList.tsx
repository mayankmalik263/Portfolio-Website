"use client";

import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { gsap, loopGlyphs, MOTION, primeGlyphs, useGSAP } from "@/lib/gsap";
import { LINKS, PROJECTS } from "@/data/site";
import Pill from "@/components/Pill";
import Words, { RV_FROM } from "./ScrubText";

// Thumbnail spots, as shares of the row width (the list starts at 33.5 % of the section):
// two left of the list and one at the right edge, centred on the hovered name.
const SPOTS = ["left-[-41.95%]", "left-[-19.25%]", "right-[8.42%]"];
const FIT = ["object-top", "object-center", "object-bottom"];

/** One project name. Hover styles live in globals.css (.work-list / .work-item), after the source's CSS. */
function Row({ i }: { i: number }) {
  const p = PROJECTS[i];
  const imgs = [p.images[0], p.images[1] ?? p.images[0], p.images[0]];
  return (
    <li className="work-item relative">
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Open project"
        data-cursor-arrow=""
        className="work-link block w-fit py-1 outline-offset-4"
      >
        <span className="work-name block">
          <span className="work-title block font-display uppercase leading-[0.9] tracking-[0.01em]">{p.name}</span>
          <span className="flex flex-wrap gap-x-4 font-mono text-xs uppercase text-paper/75">
            {[p.kind, p.context].map((meta) => (
              <span key={meta} className="work-tag">
                {meta}
              </span>
            ))}
          </span>
        </span>
      </a>
      <div aria-hidden="true" className="pointer-events-none hidden desk:block">
        {SPOTS.map((spot, k) => (
          <div key={spot} className={`work-asset absolute top-1/2 ${spot} -mt-[96px] size-[193px] overflow-hidden rounded-[2px] bg-chip`}>
            <div className="work-asset-in relative size-full">
              <Image src={imgs[k].src} alt="" fill sizes="193px" className={`object-cover ${FIT[k]}`} />
            </div>
          </div>
        ))}
      </div>
    </li>
  );
}

/**
 * Source timing (plays once when the block's top reaches 85 % of the screen):
 *   0     heading words, 0.8 s power4.out, 0.04 s apart (from transparent, 20 px lower, 4 px blur)
 *   0.25  side note rises from its mask, 1 s power4.out
 *   0.4   names slide in from 300 px right out of an 8 px blur, 0.9 s power4.out, 0.1 s apart
 */
export default function WorkList() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        primeGlyphs(".rv-glyph");
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%" } })
          .from(".rv", { ...RV_FROM, duration: 0.8, ease: "power4.out", stagger: { each: 0.04 } })
          .from(".work-note", { opacity: 0, yPercent: 100, duration: 1, ease: "power4.out" }, 0.25)
          .from(".work-link", { x: 300, filter: "blur(8px)", opacity: 0, duration: 0.9, ease: "power4.out", stagger: 0.1, clearProps: "opacity" }, 0.4)
          // Source: icon loops start with the row slide ("<" = 0.4 s).
          .add(() => void loopGlyphs(".rv-glyph"), "<");
        gsap.from(".work-more", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".work-more", start: "top 90%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="relative overflow-x-clip px-5 py-[108px] sm:px-10 md:px-20">
      <div className="flex items-start justify-between gap-8">
        <Words
          tokens={["A", "few", "things", "I", "built", "lately", { icon: ArrowDownRight, label: "below" }]}
          className="max-w-[420px] text-[clamp(2rem,3.4vw,48px)] font-medium leading-[1.1] tracking-[-0.015em]"
        />
        <p className="hidden overflow-hidden text-right font-mono text-xs uppercase opacity-60 md:block">
          <span className="work-note block">
            Point at a name
            <br />
            for a closer look
          </span>
        </p>
      </div>

      <ul className="work-list relative mt-16 flex flex-col md:pl-[33.5%]">
        {PROJECTS.map((p, i) => (
          <Row key={p.slug} i={i} />
        ))}
      </ul>

      <div className="work-more mt-16 flex justify-center md:justify-start md:pl-[33.5%]">
        <Pill href={LINKS.repos} external>
          See all projects
        </Pill>
      </div>
    </section>
  );
}
