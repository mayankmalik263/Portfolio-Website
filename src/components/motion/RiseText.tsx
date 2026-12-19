"use client";

import { useRef, type ElementType } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Display text that rises out of a mask, after the home page title intro.
 * `by="chars"` lifts each letter (short titles); `by="words"` lifts each word (long titles, wraps well).
 * `onScroll` waits until the text reaches 85 % of the screen; otherwise it plays on load.
 * Screen readers get the plain text from a hidden copy.
 */
export default function RiseText({
  text,
  as: Tag = "span",
  className,
  by = "words",
  delay = 0.1,
  onScroll = false,
  id,
}: {
  text: string;
  /** Id of the heading, for aria-labelledby. */
  id?: string;
  as?: ElementType;
  className?: string;
  by?: "chars" | "words";
  delay?: number;
  onScroll?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from(".rise-part", {
          yPercent: 110,
          duration: by === "chars" ? 1 : 0.9,
          ease: "power4.out",
          stagger: by === "chars" ? 0.035 : 0.06,
          delay,
          scrollTrigger: onScroll ? { trigger: root.current, start: "top 85%" } : undefined,
        });
      });
    },
    { scope: root },
  );

  return (
    <Tag ref={root} id={id} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            {by === "chars" ? (
              word.split("").map((c, k) => (
                <span key={k} className="rise-part inline-block">
                  {c}
                </span>
              ))
            ) : (
              <span className="rise-part inline-block">{word}</span>
            )}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
