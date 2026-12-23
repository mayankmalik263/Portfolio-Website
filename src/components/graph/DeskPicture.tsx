"use client";

import { memo, useEffect, useRef, type ReactNode } from "react";
import { Glow, Me, Sill, Table, View, Wall, WALL } from "./desk-scene";
import { mix } from "./release-scenes";

/** Paper sheets around the desk, from the deepest to the nearest: how far each colour goes to the page ground. */
const SHEETS = [0.2, 0.42, 0.6, 0.76, 0.88];

const opening = (k: number) => {
  const m = 78 - k * 15;
  const t = 52 - k * 10;
  const r = 46 - k * 6;
  return `M${m + r} ${t}H${1240 - m - r}Q${1240 - m} ${t} ${1240 - m} ${t + r}V${700 - t - r}Q${1240 - m} ${700 - t} ${1240 - m - r} ${700 - t}H${m + r}Q${m} ${700 - t} ${m} ${700 - t - r}V${t + r}Q${m} ${t} ${m + r} ${t}Z`;
};

/** The div moves, not the svg: then the browser does not draw the svg again on each frame. */
const Layer = ({
  depth,
  className = "",
  children,
}: {
  depth: number;
  className?: string;
  children: ReactNode;
}) => (
  <div className={`g-desk-layer ${className}`} data-depth={depth}>
    <svg viewBox="0 0 1240 700">{children}</svg>
  </div>
);

function DeskPicture() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const desk = el.closest<HTMLElement>(".g-desk") ?? el;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const glow = el.querySelector<HTMLElement>(".g-desk-glow")!;
    const dim = el.querySelector<HTMLElement>(".g-desk-dim")!;
    const goal = { x: 0, y: 0, on: 0 };
    const now = { x: 0, y: 0, on: 0 };
    let id = 0;
    let last = 0;

    // The clocks show the time now. They are set when the picture appears and when the mouse enters it.
    const clocks = () =>
      el.querySelectorAll<SVGElement>("[data-zone]").forEach((hand) => {
        const [h, m] = new Date()
          .toLocaleTimeString("en-GB", {
            timeZone: hand.dataset.zone,
            hour: "2-digit",
            minute: "2-digit",
          })
          .split(":")
          .map(Number);
        hand.setAttribute(
          "transform",
          `rotate(${hand.dataset.hand === "h" ? (h % 12) * 30 + m / 2 : m * 6})`,
        );
      });
    clocks();

    const frame = (t: number) => {
      const k = calm.matches ? 1 : Math.min(1, ((t - last) / 1000) * 2.4);
      last = t;
      let left = 0;
      for (const p of ["x", "y", "on"] as const) {
        now[p] += (goal[p] - now[p]) * k;
        left += Math.abs(goal[p] - now[p]);
      }
      if (left < 0.003) Object.assign(now, goal);
      glow.style.opacity = (0.3 + 0.7 * now.on).toFixed(3);
      dim.style.opacity = (0.24 * (1 - now.on)).toFixed(3);
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate(${(-now.x * d).toFixed(2)}px, ${(-now.y * d * 0.5).toFixed(2)}px)`;
      }
      id = left < 0.003 ? 0 : requestAnimationFrame(frame);
    };
    const run = () => {
      if (id) return;
      last = performance.now();
      id = requestAnimationFrame(frame);
    };
    const enter = () => clocks();
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.on = 1;
      if (!calm.matches) {
        const b = el.getBoundingClientRect();
        goal.x = Math.max(
          -1,
          Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1),
        );
        goal.y = Math.max(
          -1,
          Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1),
        );
      }
      run();
    };
    const leave = () => {
      Object.assign(goal, { x: 0, y: 0, on: 0 });
      run();
    };
    // A touch screen has no mouse, so the light is always on there.
    if (window.matchMedia("(hover: none)").matches) {
      goal.on = now.on = 1;
      run();
    } else {
      desk.addEventListener("pointerenter", enter);
      desk.addEventListener("pointermove", move);
      desk.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(id);
      desk.removeEventListener("pointerenter", enter);
      desk.removeEventListener("pointermove", move);
      desk.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="absolute inset-0">
      <Layer depth={-8}>
        <View />
      </Layer>
      <Layer depth={-5}>
        <Wall />
      </Layer>
      <Layer depth={-4}>
        <Sill />
      </Layer>
      <Layer depth={-2}>
        <Table />
      </Layer>
      <Layer depth={-2} className="g-desk-glow">
        <Glow />
      </Layer>
      <Layer depth={2}>
        <Me />
      </Layer>
      <div className="g-desk-dim" />
      {SHEETS.map((t, k) => (
        <Layer key={t} depth={k * 3 + 3} className="g-desk-sheet">
          {/* The shadow of the sheet: wide, weak lines. They cost much less than a filter. */}
          {[26, 18, 11, 5].map((w) => (
            <path
              key={w}
              d={opening(k)}
              transform="translate(0 5)"
              fill="none"
              stroke="#000"
              strokeOpacity="0.13"
              strokeWidth={w}
            />
          ))}
          <path
            fillRule="evenodd"
            d={`M-60 -60H1300V760H-60Z${opening(k)}`}
            fill={mix(WALL, "#141518", t)}
            stroke={mix(WALL, "#ffffff", 0.3)}
            strokeOpacity={0.55 - k * 0.07}
            strokeWidth="1.4"
          />
          <path
            d={opening(k + 0.45)}
            fill="none"
            stroke={mix(WALL, "#141518", Math.min(1, t + 0.22))}
            strokeWidth="2.4"
            strokeDasharray="0 8"
            strokeLinecap="round"
          />
        </Layer>
      ))}
    </div>
  );
}

export default memo(DeskPicture);
