"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const FEEDS = [
  { src: "/img/me-1.webp", label: "Stage / UPES IET", alt: "Mayank speaking at a UPES IET session" },
  { src: "/img/me-2.webp", label: "AWS User Group Dehradun", alt: "Mayank wearing his AWS User Group Dehradun badge" },
  { src: "/img/me-3.webp", label: "Suited up / event day", alt: "Mayank in a suit with his event badges" },
  { src: "/img/me-4.webp", label: "Certificate handover", alt: "Mayank at a certificate handover" },
];

const CYCLE_MS = 3800;

function useTimecode(active: boolean) {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const id = setInterval(
      () => setFrames(Math.floor(((performance.now() - start) / 1000) * 24)),
      1000 / 12,
    );
    return () => clearInterval(id);
  }, [active]);
  const ff = String(frames % 24).padStart(2, "0");
  const s = Math.floor(frames / 24);
  const ss = String(s % 60).padStart(2, "0");
  const mm = String(Math.floor(s / 60) % 60).padStart(2, "0");
  return `00:${mm}:${ss}:${ff}`;
}

/** Real event photos shown as a live camera feed that cuts between channels. */
export default function CameraFeed({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const timecode = useTimecode(!reduce);

  useEffect(() => {
    if (reduce || !auto) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % FEEDS.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [reduce, auto]);

  const feed = FEEDS[index];

  return (
    <figure
      className={cn(
        "group/feed relative overflow-hidden border border-line bg-panel",
        className,
      )}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={feed.src}
          className="absolute inset-0"
          initial={{ clipPath: "inset(0 0 100% 0)", filter: "brightness(2.2)" }}
          animate={{ clipPath: "inset(0 0 0% 0)", filter: "brightness(1)" }}
          exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.35 } }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image
            src={feed.src}
            alt={feed.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-[50%_25%] contrast-125 grayscale transition-[filter] duration-500 group-hover/feed:grayscale-0"
          />
        </motion.div>
      </AnimatePresence>

      {/* Scan bar that sweeps on every cut. */}
      {!reduce && (
        <motion.span
          key={`scan-${index}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-sodium/25 to-transparent"
          initial={{ y: "-100%" }}
          animate={{ y: "1400%" }}
          transition={{ duration: 0.9, ease: "linear" }}
        />
      )}

      <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(14,16,19,0.75))]"
      />

      {/* Viewfinder corners. */}
      {[
        "left-3 top-3 border-l-2 border-t-2",
        "right-3 top-3 border-r-2 border-t-2",
        "bottom-3 left-3 border-b-2 border-l-2",
        "bottom-3 right-3 border-b-2 border-r-2",
      ].map((pos) => (
        <span key={pos} aria-hidden="true" className={cn("absolute size-5 border-sodium", pos)} />
      ))}

      <div aria-hidden="true" className="hud absolute left-5 top-5 flex items-center gap-2 text-bone">
        Cam {index + 1}
      </div>
      <div aria-hidden="true" className="hud absolute right-5 top-5 flex items-center gap-2 text-bone">
        <span className="animate-blink size-2 rounded-full bg-[#FF4D3D]" />
        Rec
      </div>
      <figcaption className="hud absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-bone">
        <span className="truncate">{feed.label}</span>
        <span aria-hidden="true" className="hidden shrink-0 tabular-nums text-hud sm:inline">
          {timecode}
        </span>
      </figcaption>

      <div className="absolute bottom-12 left-5 flex gap-1.5">
        {FEEDS.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => {
              setAuto(false);
              setIndex(i);
            }}
            aria-label={`Show camera ${i + 1}: ${f.label}`}
            aria-pressed={i === index}
            className={cn(
              "h-6 min-w-8 border px-1.5 font-mono text-[10px] transition-colors",
              i === index
                ? "border-sodium bg-sodium text-graphite"
                : "border-line bg-graphite/70 text-hud hover:border-bone hover:text-bone",
            )}
          >
            CH{i + 1}
          </button>
        ))}
      </div>
    </figure>
  );
}
