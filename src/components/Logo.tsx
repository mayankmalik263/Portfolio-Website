"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { LOGO } from "./logo-data";

/**
 * Node logo (design/logo/final/GUIDE.md): a one-line M whose meeting point is its own node.
 *
 * Hover or focus, after the eliotbesson.com logo:
 *   0.00  the lines unwind (0.55 s, power3.inOut)
 *   0.10  the node shrinks to nothing (0.35 s, power3.in)
 *   0.12  MAYANK MALIK rises letter by letter, grey to paper (0.7 s, expo.out, 0.045 s apart)
 *   0.40  the mark fades out (0.2 s)
 * Leaving plays the same timeline backwards, from where it is now.
 * Reduced motion: the mark and the name swap with no movement.
 */

const MARK = 40; // mark box in px
const CAP = 22; // name cap height in px
const K = CAP / 100;
const STEM_LEFT = ((parseFloat(LOGO.lines[0].slice(1)) - LOGO.stroke / 2) / 256) * MARK; // lines the name up with the left stem
const LAST = LOGO.letters.length - 1;
const STAGGER = 0.045;
const TOTAL = 0.12 + LAST * STAGGER + 0.7; // length of the hover timeline in s
const GREY = "#4D4D4D";
const PAPER = "#F2F0EA";

// GSAP curves as cubic-beziers.
const POWER3_IN_OUT = [0.65, 0, 0.35, 1] as const;
const POWER3_IN = [0.32, 0, 0.67, 0] as const;
const POWER3_OUT = [0.33, 1, 0.68, 1] as const;
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const EXPO_IN = [0.7, 0, 0.84, 0] as const;

/** custom = seconds of the timeline that already ran, so a reversal starts from where it is. */
type Ctx = { skip: number; reduce: boolean };
const at = (delay: number, c: Ctx) => (c.reduce ? 0 : Math.max(0, delay - c.skip));
const dur = (d: number, c: Ctx) => (c.reduce ? 0 : d);

const line: Variants = {
  rest: (c: Ctx) => ({
    pathLength: 1,
    pathOffset: 0,
    transition: { duration: dur(0.55, c), ease: POWER3_IN_OUT, delay: at(TOTAL - 0.55, c) },
  }),
  hover: (c: Ctx) => ({
    pathLength: 1,
    pathOffset: 1,
    transition: { duration: dur(0.55, c), ease: POWER3_IN_OUT, delay: at(0, c) },
  }),
};

const node: Variants = {
  rest: (c: Ctx) => ({ scale: 1, transition: { duration: dur(0.35, c), ease: POWER3_OUT, delay: at(TOTAL - 0.45, c) } }),
  hover: (c: Ctx) => ({ scale: 0, transition: { duration: dur(0.35, c), ease: POWER3_IN, delay: at(0.1, c) } }),
};

const mark: Variants = {
  rest: (c: Ctx) => ({ opacity: 1, transition: { duration: dur(0.2, c), ease: "linear", delay: at(TOTAL - 0.6, c) } }),
  hover: (c: Ctx) => ({ opacity: 0, transition: { duration: dur(0.2, c), ease: "linear", delay: at(0.4, c) } }),
};

const letter: Variants = {
  rest: ({ c, i }: { c: Ctx; i: number }) => ({
    y: "110%",
    color: GREY,
    transition: { duration: dur(0.7, c), ease: EXPO_IN, delay: at((LAST - i) * STAGGER, c) },
  }),
  hover: ({ c, i }: { c: Ctx; i: number }) => ({
    y: "0%",
    color: PAPER,
    transition: { duration: dur(0.7, c), ease: EXPO_OUT, delay: at(0.12 + i * STAGGER, c) },
  }),
};

export default function Logo() {
  const reduce = useReducedMotion() ?? false;
  const [state, setState] = useState<"rest" | "hover">("rest");
  // Where the timeline is: its progress (s) when the state last changed, and when that was.
  const clock = useRef({ progress: 0, since: 0 });
  const [skip, setSkip] = useState(0);

  const go = (next: "rest" | "hover") => {
    if (next === state) return;
    const now = performance.now() / 1000;
    const ran = now - clock.current.since;
    const { progress } = clock.current;
    // Progress of the forward timeline right now.
    const p = state === "hover" ? Math.min(TOTAL, progress + ran) : Math.max(0, progress - ran);
    clock.current = { progress: p, since: now };
    // Going forward skips what already ran; going back skips what is still left to undo.
    setSkip(next === "hover" ? p : TOTAL - p);
    setState(next);
  };

  const c: Ctx = { skip, reduce };

  return (
    <Link
      href="/"
      aria-label="Mayank Malik, home"
      onMouseEnter={() => go("hover")}
      onMouseLeave={() => go("rest")}
      onFocus={() => go("hover")}
      onBlur={() => go("rest")}
      className="relative flex h-11 items-center text-bone transition-transform duration-150 active:scale-[0.97] active:duration-75 motion-reduce:active:scale-100"
      style={{ minWidth: STEM_LEFT + LOGO.width * K }}
    >
      <motion.svg
        viewBox="0 0 256 256"
        className="block shrink-0"
        style={{ width: MARK, height: MARK }}
        aria-hidden="true"
        initial={false}
        animate={state}
        variants={mark}
        custom={c}
      >
        {LOGO.lines.map((d) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={LOGO.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={line}
            custom={c}
          />
        ))}
        <motion.circle cx={LOGO.node[0]} cy={LOGO.node[1]} r={LOGO.node[2]} className="fill-sodium" variants={node} custom={c} />
      </motion.svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 block -translate-y-1/2 overflow-hidden"
        style={{ left: STEM_LEFT, width: LOGO.width * K, height: CAP }}
      >
        {LOGO.letters.map((l, i) => (
          <motion.span
            key={i}
            className="absolute top-0 block"
            style={{ left: l.x * K, width: l.w * K, height: CAP }}
            initial={false}
            animate={state}
            variants={letter}
            custom={{ c, i }}
          >
            <svg viewBox={`0 0 ${l.w} 100`} className="block size-full" fill="currentColor">
              <path d={l.d} />
            </svg>
          </motion.span>
        ))}
      </span>
    </Link>
  );
}
