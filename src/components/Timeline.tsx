"use client";

import { useRef } from "react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { Experience } from "@/lib/schemas";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import TimelineItem from "./TimelineItem";

interface Props {
  experience: Experience[];
}

/**
 * Rows and their bullet lines come out of a blur as they scroll in;
 * the rail under each logo draws down with the scroll (scrubbed).
 */
export default function Timeline({ experience }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>(".tl-rail").forEach((rail) => {
          gsap.from(rail, {
            scaleY: 0,
            ease: "none",
            scrollTrigger: { trigger: rail.parentElement, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <ScrollReveal as="ul" items=":scope > li, :scope > li ul > li" className="flex flex-col border-b border-line">
        {experience.map((exp, id) => (
          <TimelineItem key={id} experience={exp} />
        ))}
      </ScrollReveal>
    </div>
  );
}
