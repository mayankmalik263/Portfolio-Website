"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

export type Shot = { src: string; alt: string; label: string };

/**
 * Full-screen view of one project picture. Same backdrop as "Project details".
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

  const show = contextSafe(() => {
    gsap.set(root.current, { display: "block", opacity: 1 });
    if (!window.matchMedia(MOTION).matches) return;
    gsap.fromTo(".mv-bg", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
    gsap.fromTo(".mv-pic", { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "power4.out" });
  });

  const hide = contextSafe(() => {
    const done = () => gsap.set(root.current, { display: "none" });
    if (!window.matchMedia(MOTION).matches) return done();
    gsap.to(root.current, { opacity: 0, duration: 0.3, ease: "power2.out", onComplete: done });
  });

  useEffect(() => {
    if (open && !wasOpen.current) {
      wasOpen.current = true;
      show();
      window.dispatchEvent(new Event("scroll:stop"));
      closeBtn.current?.focus({ preventScroll: true });
    } else if (!open && wasOpen.current) {
      wasOpen.current = false;
      hide();
      window.dispatchEvent(new Event("scroll:start"));
    }
  }, [open, show, hide]);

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
        data-cursor="Close"
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("button, .mv-pic")) onClose();
        }}
      >
        {shot && (
          <div className="mv-pic relative h-[min(78vh,1000px)] w-full max-w-[1300px]" data-cursor="">
            <Image key={shot.src} src={shot.src} alt={shot.alt} fill sizes="(min-width: 1300px) 1300px, 100vw" className="object-contain" />
          </div>
        )}
        <div className="flex w-full max-w-[1300px] items-center justify-between gap-4 font-mono text-xs uppercase">
          <p className="flex gap-3">
            <span className="text-paper/60">/{String((index ?? 0) + 1).padStart(2, "0")}</span>
            <span>{shot?.label}</span>
          </p>
          <div className="flex items-center gap-2">
            {n > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className="grid size-10 place-items-center rounded bg-chip transition-colors duration-200 hover:bg-[#262626]">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next picture" className="grid size-10 place-items-center rounded bg-chip transition-colors duration-200 hover:bg-[#262626]">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button ref={closeBtn} type="button" onClick={onClose} className="h-10 rounded bg-chip px-4 transition-colors duration-200 hover:bg-[#262626]">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
