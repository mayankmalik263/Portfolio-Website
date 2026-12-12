"use client";

import { useRef } from "react";
import Words, { RV_FROM } from "@/components/home/ScrubText";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Page heading, after the home page intro:
 *   0.1  title letters rise out of their mask, 1 s power4.out, 0.035 s apart
 *   0.3  the rule draws from the left, 1.2 s expo.out
 *   0.45 note words come out of a blur, 0.8 s power4.out, 0.03 s apart
 * On scroll the title lifts and fades a little (scrubbed), so the page moves in layers.
 */
export default function PageTitle({
  title,
  note,
  narrow = false,
}: {
  title: string;
  note?: string;
  /** Set on pages in the narrow column, so long words still fit. */
  narrow?: boolean;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap
          .timeline({ delay: 0.1 })
          .from(".pt-char", { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.035 })
          .from(".pt-rule", { scaleX: 0, duration: 1.2, ease: "expo.out" }, 0.2)
          .from(".rv", { ...RV_FROM, duration: 0.8, ease: "power4.out", stagger: 0.03 }, 0.35);
        gsap.to(".pt-title", {
          yPercent: -18,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top+=84", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} className="flex flex-col gap-5">
      <h1
        className={
          (narrow
            ? "text-[clamp(2.5rem,9vw,5.5rem)] "
            : "text-[clamp(2.75rem,11vw,9rem)] ") +
          "pt-title font-display font-extrabold uppercase leading-[0.9] tracking-[0.005em]"
        }
      >
        <span className="sr-only">{title}</span>
        {title.split(" ").map((word, i) => (
          <span key={i} aria-hidden="true">
            <span className="inline-block overflow-hidden pb-[0.04em] align-bottom">
              {word.split("").map((c, k) => (
                <span key={k} className="pt-char inline-block">
                  {c}
                </span>
              ))}
            </span>{" "}
          </span>
        ))}
      </h1>
      <span aria-hidden="true" className="pt-rule h-px w-full origin-left bg-line" />
      {note && (
        <Words
          tokens={note.split(" ")}
          className="max-w-2xl text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-[1.2] tracking-[-0.015em] text-paper/60"
        />
      )}
    </header>
  );
}
