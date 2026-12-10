"use client";

import ScrambleText from "@/components/arena/ScrambleText";
import { cn } from "@/lib/utils";
import {
  motion,
  useReducedMotion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type RibbonProject = {
  slug: string;
  title: string;
  context: string;
  description: string;
  tags: string[];
  image?: string;
};

// Flat colour blocks for projects that have no screenshot yet.
const BLOCKS: [string, string][] = [
  ["#F26B2A", "#0E1013"],
  ["#2B3A55", "#ECEBE6"],
  ["#3D4A2A", "#ECEBE6"],
  ["#FFD23F", "#0E1013"],
  ["#ECEBE6", "#0E1013"],
];

const CARD = 400;
const GAP = 28;

function CardBody({ p, i }: { p: RibbonProject; i: number }) {
  const [bg, ink] = BLOCKS[i % BLOCKS.length];
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group relative flex h-[360px] flex-col border border-line bg-panel transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-sodium active:translate-y-0 active:scale-[0.99] active:duration-75 motion-reduce:active:scale-100"
    >
      <div className="relative h-[190px] overflow-hidden border-b border-line">
        {p.image ? (
          <Image
            src={p.image}
            alt=""
            fill
            sizes="400px"
            className="object-cover object-top grayscale transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        ) : (
          <div
            className="flex h-full items-end p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{ background: bg }}
          >
            <span
              className={cn(
                "font-display font-extrabold uppercase leading-[0.95] tracking-[0.005em]",
                p.title.length > 16 ? "text-2xl" : "text-4xl",
              )}
              style={{ color: ink }}
            >
              {p.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="scanlines absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-0"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="hud line-clamp-1">{p.context}</span>
        <h3 className="flex items-start justify-between gap-3 font-display text-lg font-extrabold uppercase leading-tight tracking-[0.005em]">
          <ScrambleText text={p.title} />
          <ArrowRight
            className="mt-1 size-4 shrink-0 -rotate-45 text-hud transition-[transform,color] duration-300 group-hover:rotate-0 group-hover:text-sodium"
            aria-hidden="true"
          />
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {p.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {p.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="border border-line px-1.5 py-0.5 font-mono text-[11px] uppercase text-hud"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

function RibbonCard({
  p,
  i,
  rowX,
  vw,
}: {
  p: RibbonProject;
  i: number;
  rowX: MotionValue<number>;
  vw: number;
}) {
  const center = i * (CARD + GAP) + CARD / 2;
  const offset = (v: number) => (v + center - vw / 2) / vw;
  const rotateY = useTransform(rowX, (v) =>
    Math.max(-58, Math.min(58, -offset(v) * 85)),
  );
  const scale = useTransform(rowX, (v) => 1 - Math.min(Math.abs(offset(v)), 1) * 0.2);
  const opacity = useTransform(rowX, (v) => 1 - Math.min(Math.abs(offset(v)), 1) * 0.55);
  const z = useTransform(rowX, (v) => -Math.min(Math.abs(offset(v)), 1) * 160);

  return (
    <motion.div
      style={{ rotateY, scale, opacity, z, width: CARD }}
      className="shrink-0"
    >
      <CardBody p={p} i={i} />
    </motion.div>
  );
}

function Heading({ count }: { count: number }) {
  return (
    <div className="shell flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-3">
        <p className="hud">{count} projects: AI systems, ML models, live sites</p>
        <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[0.005em] sm:text-5xl">
          <ScrambleText text="The project ribbon" onView />
        </h2>
      </div>
      <Link
        href="/projects"
        className="hud group flex items-center gap-2 border border-line px-3 py-2.5 text-bone transition-[color,border-color,transform] duration-150 hover:border-sodium hover:text-sodium active:scale-[0.97] active:duration-75 motion-reduce:active:scale-100"
      >
        All projects
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  );
}

/**
 * Desktop: the section pins and the cards swing past on a curved ribbon as you scroll.
 * Mobile and reduced motion: a plain sideways-swipe row.
 */
export default function ProjectRibbon({ projects }: { projects: RibbonProject[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [vw, setVw] = useState(1280);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setPinned(mq.matches && !reduce);
      setVw(window.innerWidth);
    };
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const total = projects.length * (CARD + GAP) - GAP;
  // 1:1 with the scroll: no spring here, so the cards never trail the wheel.
  const rowX = useTransform(
    scrollYProgress,
    [0, 1],
    [vw / 2 - CARD / 2, vw / 2 - (total - CARD / 2)],
  );
  const [current, setCurrent] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setCurrent(Math.round(v * (projects.length - 1)) + 1),
  );

  if (!pinned) {
    return (
      <section id="projects" ref={ref} className="flex scroll-mt-20 flex-col gap-8 py-20">
        <Heading count={projects.length} />
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8">
          {projects.map((p, i) => (
            <div key={p.slug} className="w-[82vw] max-w-[360px] shrink-0 snap-start">
              <CardBody p={p} i={i} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="relative"
      style={{ height: `${Math.max(260, projects.length * 48)}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden">
        <Heading count={projects.length} />
        <div className="relative h-[380px] [perspective:1400px]">
          <motion.div
            style={{ x: rowX, gap: GAP }}
            className="absolute left-0 top-0 flex [transform-style:preserve-3d]"
          >
            {projects.map((p, i) => (
              <RibbonCard key={p.slug} p={p} i={i} rowX={rowX} vw={vw} />
            ))}
          </motion.div>
        </div>
        <div className="shell flex items-center gap-4">
          <span className="hud">Scroll</span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div
              className="absolute inset-0 origin-left bg-sodium"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
          <span className="hud tabular-nums">{String(current).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
