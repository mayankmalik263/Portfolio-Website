"use client";

import { Bot, Globe, Layers, Users } from "lucide-react";
import { useRef } from "react";
import { gsap, loopGlyphs, MOTION, primeGlyphs, useGSAP } from "@/lib/gsap";
import Pill from "@/components/Pill";
import Words, { RV_FROM, type Token } from "./ScrubText";
import { LINKS } from "@/data/site";

const TOKENS: Token[] = [
  "I", "build", "AI", "agents", { icon: Bot, label: "agents" },
  "full-stack", "products", { icon: Layers, label: "products" },
  "and", "student", "teams", { icon: Users, label: "teams" },
  "that", "turn", "rough", "ideas", "into", "software", "people", "use", { icon: Globe, label: "on the web" },
];

/**
 * Source layout: a 170 vh track with the text stuck at 25 vh from the top.
 * Each word (then the button) comes out of transparent, 20 px lower and a 4 px blur:
 * 0.6 s power4.out, 0.07 s apart, scrubbed with a 1 s catch-up over track top 85 % → bottom 70 %.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        let looped = false;
        primeGlyphs(".rv-glyph");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 85%",
              end: "bottom 70%",
              scrub: 1,
              // Source: the icon loops start at the head of the reveal ("<" of the word tween).
              onEnter: () => {
                if (looped) return;
                looped = true;
                loopGlyphs(".rv-glyph");
              },
            },
          })
          .from(".rv, .about-pill", { ...RV_FROM, duration: 0.6, ease: "power4.out", stagger: { each: 0.07 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex h-[170vh] justify-center px-5 max-desk:h-[140vh]">
      <div className="sticky top-[25vh] flex h-[50vh] flex-col items-center justify-center gap-10 max-desk:top-[30vh] max-desk:h-auto">
        <Words
          tokens={TOKENS}
          className="max-w-[680px] text-center text-[clamp(2rem,3.4vw,48px)] font-medium leading-[1.1] tracking-[-0.015em]"
        />
        <div className="about-pill">
          <Pill href={LINKS.linkedin} external>
            About me
          </Pill>
        </div>
      </div>
    </section>
  );
}
