"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { mix, SCENES } from "./release-scenes";

/** Paper sheets, from the deepest to the nearest: how far each colour goes to the page ground. */
const SHEETS = [0.26, 0.47, 0.64, 0.78, 0.89];

function Layer({ depth, className = "", children }: { depth: number; className?: string; children: ReactNode }) {
  return (
    <svg className={`g-cut-layer ${className}`} data-depth={depth} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

/**
 * One release: a scene of layered paper above its text.
 * At rest it is dim and nothing moves. Under the mouse it lights up, and near layers move more than far layers.
 * Reduced motion: only the light changes.
 */
export default function ReleaseCard({ tag, children }: { tag: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const scene = SCENES[tag];

  useEffect(() => {
    const el = root.current!;
    const card = el.parentElement!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = Array.from(el.querySelectorAll<SVGElement>("[data-depth]"));
    const goal = { x: 0, y: 0, on: 0 };
    const now = { x: 0, y: 0, on: 0 };
    let id = 0;
    let last = 0;

    const frame = (t: number) => {
      const k = calm.matches ? 1 : Math.min(1, ((t - last) / 1000) * 2.6);
      last = t;
      let left = 0;
      for (const p of ["x", "y", "on"] as const) {
        now[p] += (goal[p] - now[p]) * k;
        left += Math.abs(goal[p] - now[p]);
      }
      if (left < 0.003) Object.assign(now, goal);
      el.style.setProperty("--on", now.on.toFixed(3));
      el.style.setProperty("--o", calm.matches ? "0" : now.on.toFixed(3));
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate(${(-now.x * d).toFixed(2)}px, ${(-now.y * d * 0.7).toFixed(2)}px) scale(${(1 + now.on * Math.max(0, d) * 0.0035).toFixed(4)})`;
      }
      id = left < 0.003 ? 0 : requestAnimationFrame(frame);
    };
    const run = () => {
      if (id) return;
      last = performance.now();
      id = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.on = 1;
      if (!calm.matches) {
        const b = el.getBoundingClientRect();
        goal.x = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
        goal.y = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
      }
      run();
    };
    const leave = () => {
      Object.assign(goal, { x: 0, y: 0, on: 0 });
      run();
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(id);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={root} className="g-cut" aria-hidden="true">
        <Layer depth={-9}>{scene.back}</Layer>
        <Layer depth={-5}>{scene.mid}</Layer>
        <Layer depth={-2}>{scene.front}</Layer>
        {SHEETS.map((t, k) => (
          <Layer key={t} depth={k * 4 + 2} className="g-cut-sheet">
            <path d={`M-60 -60H460V460H-60Z${scene.hole(k)}`} fillRule="evenodd" fill={mix(scene.color, "#141518", t)} stroke={mix(scene.color, "#ffffff", 0.25)} strokeOpacity={0.55 - k * 0.07} strokeWidth="1.4" />
            <path d={scene.hole(k + 0.42)} fill="none" stroke={mix(scene.color, "#141518", Math.min(1, t + 0.2))} strokeWidth="2.6" strokeDasharray="0 8" strokeLinecap="round" />
          </Layer>
        ))}
        <div className="g-cut-dim" />
      </div>
      {children}
    </>
  );
}
