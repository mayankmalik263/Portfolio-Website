"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#*+=";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Hover and focus must confirm the target, not hide it: a short run that keeps the first letter.
const HOVER = { duration: 180, lock: 1 };

/**
 * Scrambles a string into random glyphs, then settles it from left to right.
 * `run()` uses the full duration. `run({ duration, lock })` is shorter and keeps the
 * first `lock` letters fixed.
 */
export function useScramble(text: string, duration = 550) {
  const [out, setOut] = useState(text);
  const frame = useRef(0);

  const run = useCallback((opts?: { duration?: number; lock?: number }) => {
    const time = opts?.duration ?? duration;
    const lock = Math.min(opts?.lock ?? 0, text.length);
    if (prefersReducedMotion()) {
      setOut(text);
      return;
    }
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / time);
      const settled = lock + Math.floor(progress * (text.length - lock));
      let next = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        next +=
          i < settled || char === " "
            ? char
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(next);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => setOut(text), [text]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { out, run };
}

/**
 * Text that scrambles when its link or button is hovered or focused,
 * and (with `onView`) once when it first scrolls into view.
 * Screen readers get the real text only.
 */
export default function ScrambleText({
  text,
  className,
  onView = false,
  duration,
}: {
  text: string;
  className?: string;
  onView?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { out, run } = useScramble(text, duration);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = (el.closest("a,button") as HTMLElement | null) ?? el;
    const quick = () => run(HOVER);
    host.addEventListener("mouseenter", quick);
    host.addEventListener("focus", quick);
    let observer: IntersectionObserver | undefined;
    if (onView) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            run();
            observer?.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      observer.observe(el);
    }
    return () => {
      host.removeEventListener("mouseenter", quick);
      host.removeEventListener("focus", quick);
      observer?.disconnect();
    };
  }, [run, onView]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
