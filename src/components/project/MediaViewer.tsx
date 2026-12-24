"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { lockScroll } from "@/lib/scroll-lock";

export type Shot = { src: string; alt: string; label: string };

/**
 * Full-screen view of one project picture. 
 * Open: backdrop 0.4 s; picture settles from 96 % scale, 0.6 s power4.out.
 * Arrow keys and the side buttons step through the pictures; Escape, the backdrop or Close shut it.
 */
export default function MediaViewer({
  index,
  shots,
  onClose,
  onIndex,
}: {
  index: number | null;
  shots: Shot[];
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const open = index !== null;
  const shot = open ? shots[index] : null;

  const { contextSafe } = useGSAP({ scope: root });

  useEffect(() => {
    const el = root.current;
    const moves = window.matchMedia(MOTION).matches;
    if (open && !wasOpen.current) {
      wasOpen.current = true;
      contextSafe(() => {
        gsap.killTweensOf(el);
        gsap.set(el, { display: "block", opacity: 1 });
        if (!moves) return;
        gsap.fromTo(".mv-bg", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
        gsap.fromTo(".mv-pic", { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "power4.out" });
      })();
      closeBtn.current?.focus({ preventScroll: true });
    } else if (!open && wasOpen.current) {
      wasOpen.current = false;
      contextSafe(() => {
        const done = () => gsap.set(el, { display: "none" });
        if (moves) gsap.to(el, { opacity: 0, duration: 0.3, ease: "power2.out", onComplete: done });
        else done();
      })();
    }
  }, [open, contextSafe]);

  // Also opens the lock when the page changes while a picture is open.
  useEffect(() => (open ? lockScroll() : undefined), [open]);

  useEffect(() => {
    if (!open) return;
    const n = shots.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index! + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index! - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, shots.length, onClose, onIndex]);

  const n = shots.length;
  const step = (d: number) => index !== null && onIndex((index + d + n) % n);

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={shot ? `${shot.label}, picture ${index! + 1} of ${n}` : "Picture"}
      aria-hidden={!open}
      className="fixed inset-0 z-[1100] hidden"
    >
      <div className="mv-bg absolute inset-0 bg-ink/80 backdrop-blur-[40px]" aria-hidden="true" />
      <div
        className="relative flex h-full flex-col items-center justify-center gap-4 px-5 py-6 sm:px-10"
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("button, .mv-pic")) onClose();
        }}
      >
        {shot && (
          <div className="mv-pic relative h-[min(78vh,1000px)] w-full max-w-[1300px]">
            <Image key={shot.src} src={shot.src} alt={shot.alt} fill sizes="(min-width: 1300px) 1300px, 100vw" className="object-contain" />
          </div>
        )}
        <div className="flex w-full max-w-[1300px] items-center justify-between gap-4 text-sm">
          <p className="flex gap-3">
            <span className="text-paper/60">
              {(index ?? 0) + 1} / {n}
            </span>
            <span>{shot?.label}</span>
          </p>
          <div className="flex items-center gap-2">
            {n > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className="grid size-11 place-items-center rounded-full bg-chip transition-colors duration-200 hover:bg-[#262626]">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next picture" className="grid size-11 place-items-center rounded-full bg-chip transition-colors duration-200 hover:bg-[#262626]">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button ref={closeBtn} type="button" onClick={onClose} className="h-11 rounded-full bg-chip px-5 transition-colors duration-200 hover:bg-[#262626]">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
