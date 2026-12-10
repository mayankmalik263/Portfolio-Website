"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE =
  "a,button,input,textarea,select,label,summary,[role=button],[role=tab]";

/**
 * A ring that trails the pointer and grows over interactive things.
 * Fine pointers only, never with reduced motion. The system cursor stays.
 */
export default function ArenaCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ringEl = ring.current;
    const dotEl = dot.current;
    if (!ringEl || !dotEl) return;

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let scale = 1;
    let target = 1;
    let shown = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const over = (e.target as Element | null)?.closest?.(INTERACTIVE);
      target = over ? 2.1 : 1;
      ringEl.dataset.hover = over ? "true" : "false";
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        ringEl.style.opacity = "1";
        dotEl.style.opacity = "1";
      }
    };
    const onDown = () => (target *= 0.7);
    const onUp = (e: PointerEvent) => onMove(e);
    const onLeave = () => {
      shown = false;
      ringEl.style.opacity = "0";
      dotEl.style.opacity = "0";
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (target - scale) * 0.2;
      ringEl.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      dotEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference"
    >
      <div
        ref={ring}
        className="absolute left-0 top-0 size-8 rounded-full border border-bone opacity-0 transition-[background-color,border-color,opacity] duration-200 data-[hover=true]:border-sodium data-[hover=true]:bg-sodium/20"
      />
      <div
        ref={dot}
        className="absolute left-0 top-0 size-1.5 rounded-full bg-sodium opacity-0"
      />
    </div>
  );
}
