"use client";

import Socials from "@/components/Socials";
import ArenaSim from "@/components/arena/ArenaSim";
import CameraFeed from "@/components/arena/CameraFeed";
import Magnetic from "@/components/arena/Magnetic";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, FileDown } from "lucide-react";
import Link from "next/link";

const EASE = [0.23, 1, 0.32, 1] as const;
const LINES = ["AI systems", "that argue", "back."];

export default function ArenaHero({
  description,
  status,
}: {
  description: string;
  status: string;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const titleX = useTransform(sx, (v) => v * -14);
  const titleY = useTransform(sy, (v) => v * -8);
  const camX = useTransform(sx, (v) => v * 18);
  const camY = useTransform(sy, (v) => v * 12);

  return (
    <section
      className="relative overflow-hidden border-b border-line/70"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col px-5 pb-10 pt-5 sm:px-8">
        <motion.div
          className="hud flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <span>Role: AI/ML engineer + VP, UPES IET</span>
          <span className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#6FE08A]" />
              <span className="relative size-2 rounded-full bg-[#6FE08A]" />
            </span>
            Live demo: MASS
          </span>
        </motion.div>

        <div className="relative mt-6 grid flex-1 gap-8 md:grid-cols-2 xl:flex xl:flex-col">
          <motion.h1
            style={reduce ? undefined : { x: titleX, y: titleY }}
            className="relative z-10 font-display text-[clamp(2.25rem,9.2vw,9rem)] md:col-span-2 font-extrabold uppercase leading-[0.92] tracking-[0.005em] text-bone xl:mix-blend-difference"
          >
            <span className="sr-only">AI systems that argue back.</span>
            {LINES.map((line, i) => (
              <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%", rotate: 3 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            style={reduce ? undefined : { x: camX, y: camY }}
            className="relative w-full md:max-xl:col-start-1 md:max-xl:row-start-2 xl:absolute xl:bottom-0 xl:right-0 xl:w-[min(24vw,340px)] xl:max-w-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
          >
            <CameraFeed className="aspect-[4/3] w-full xl:aspect-[3/4]" />
          </motion.div>

          <div className="contents xl:relative xl:z-10 xl:mt-auto xl:grid xl:grid-cols-[minmax(0,36rem)_minmax(0,16rem)] xl:items-end xl:gap-8">
            <motion.div
              className="md:max-xl:col-span-2 md:max-xl:row-start-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            >
              <ArenaSim />
            </motion.div>

            <motion.div
              className="flex flex-col gap-5 md:max-xl:col-start-2 md:max-xl:row-start-2 md:max-xl:self-end"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
            >
              <p className="text-pretty text-base leading-relaxed text-bone/85">
                {description}
              </p>
              <p className="hud flex items-center gap-2 text-bone">
                <span className="size-1.5 bg-[#6FE08A]" aria-hidden="true" />
                {status}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Link
                    href="/projects"
                    className="inline-flex h-12 items-center gap-2 bg-sodium px-5 font-mono text-[13px] uppercase tracking-[0.06em] text-graphite transition-colors hover:bg-bone"
                  >
                    See the projects
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    className="inline-flex h-12 items-center gap-2 border border-line px-5 font-mono text-[13px] uppercase tracking-[0.06em] text-bone transition-colors hover:border-sodium hover:text-sodium"
                  >
                    Resume <FileDown className="size-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Socials />
              </div>
            </motion.div>
          </div>
        </div>

        <motion.a
          href="#projects"
          className="hud absolute bottom-4 right-5 hidden items-center gap-2 transition-colors hover:text-sodium sm:right-8 lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          Scroll
          <motion.span
            animate={reduce ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
