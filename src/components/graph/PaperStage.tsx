"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type PaperLayer = {
  depth: number;
  art: ReactNode;
  style?: CSSProperties;
  className?: string;
};

/**
 * A picture of paper layers. At rest nothing moves. Under the mouse it gets brighter, and near layers move more than far layers.
 * An object with `data-key` is one item of the text beside the picture: `active` lights it, `onPick` tells which one is under the mouse.
 * On a phone the picture is wider than the screen and slides sideways: `view` is the x that shows first.
 */
export default function PaperStage({
  width,
  height,
  layers,
  active,
  view,
  onPick,
  onClick,
}: {
  width: number;
  height: number;
  layers: PaperLayer[];
  active: string | null;
  view: number;
  onPick?: (key: string | null) => void;
  onClick?: (key: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    root
      .current!.querySelectorAll("[data-key]")
      .forEach((o) =>
        o.classList.toggle("on", o.getAttribute("data-key") === active),
      );
  });

  useEffect(() => {
    const s = root.current!;
    s.scrollTo({ left: (view / width) * s.scrollWidth - s.clientWidth / 2 });
  }, [view, width]);

  useEffect(() => {
    const el = root.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parts = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const dim = el.querySelector<HTMLElement>(".g-paper-dim")!;
    const goal = { x: 0, y: 0, on: 0 };
    const now = { x: 0, y: 0, on: 0 };
    let id = 0;
    let last = 0;
    const frame = (t: number) => {
      const k = calm.matches ? 1 : Math.min(1, ((t - last) / 1000) * 2.4);
      last = t;
      let left = 0;
      for (const p of ["x", "y", "on"] as const) {
        now[p] += (goal[p] - now[p]) * k;
        left += Math.abs(goal[p] - now[p]);
      }
      if (left < 0.003) Object.assign(now, goal);
      dim.style.opacity = (0.22 * (1 - now.on)).toFixed(3);
      for (const l of parts) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate(${(-now.x * d).toFixed(2)}px, ${(-now.y * d * 0.4).toFixed(2)}px)`;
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
        goal.x = ((e.clientX - b.left) / b.width) * 2 - 1;
        goal.y = ((e.clientY - b.top) / b.height) * 2 - 1;
      }
      run();
    };
    const leave = () => {
      Object.assign(goal, { x: 0, y: 0, on: 0 });
      run();
    };
    // A touch screen has no mouse, so the light is always on there.
    if (window.matchMedia("(hover: none)").matches) {
      goal.on = 1;
      run();
    } else {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(id);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const key = (e: { target: EventTarget }) =>
    (e.target as Element).closest("[data-key]")?.getAttribute("data-key") ??
    null;

  return (
    <div
      ref={root}
      className="g-paper"
      style={{ "--pw": width, "--ph": height } as CSSProperties}
      aria-hidden="true"
    >
      <div
        className="g-paper-pic"
        onPointerOver={(e) => e.pointerType === "mouse" && onPick?.(key(e))}
        onPointerLeave={() => onPick?.(null)}
        onClick={(e) => {
          const k = key(e);
          if (k) onClick?.(k);
        }}
      >
        {layers.map((l, i) => (
          <div key={i} className="g-paper-layer" data-depth={l.depth}>
            <div
              className={"g-paper-in " + (l.className ?? "")}
              style={l.style}
            >
              <svg viewBox={`0 0 ${width} ${height}`}>{l.art}</svg>
            </div>
          </div>
        ))}
        <div className="g-paper-dim" />
      </div>
    </div>
  );
}
