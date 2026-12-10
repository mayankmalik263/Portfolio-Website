"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const BRIGHT_GRID =
  "linear-gradient(rgba(255,210,63,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,210,63,0.22) 1px, transparent 1px)";
const SPOT_MASK = "radial-gradient(240px circle at var(--mx) var(--my), #000, transparent 72%)";

/** The arena floor: an 80px grid, lit in sodium where the pointer is. */
export default function SiteBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ "--mx": "-500px", "--my": "-500px" } as CSSProperties}
    >
      <div className="arena-grid-bg absolute inset-0 opacity-70" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: BRIGHT_GRID,
          backgroundSize: "80px 80px",
          maskImage: SPOT_MASK,
          WebkitMaskImage: SPOT_MASK,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx) var(--my), rgba(255,210,63,0.05), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_40%,rgba(14,16,19,0.85))]" />
    </div>
  );
}
