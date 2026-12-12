"use client";

import { useEffect, useRef } from "react";
import Pill from "@/components/Pill";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

export type DetailsData = {
  title: string;
  /** Paragraphs: the first is the large statement, the rest are body text. */
  paragraphs: string[];
  context: string;
  tags: string[];
  links: { name: string; href: string }[];
};

const LINK_LABEL: Record<string, string> = { Website: "See live", Source: "Source code" };

/**
 * "Project details" overlay, after the source's work modal (reanimate `ref-details`):
 *   open   the backdrop (ink at 50 %, 40 px backdrop blur) fades in, 0.6 s power2.out;
 *          each info block rises 160 px and fades in, 1 s power4.out, 0.1 s apart from 0.08 s;
 *          the statement words come out of a blur (the site's word reveal).
 *   close  everything fades out in 0.35 s.
 * The backdrop closes it (cursor label "Close"), as do Escape and the Close button.
 */
export default function ProjectDetails({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: DetailsData;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const shown = useRef(false);

  const { contextSafe } = useGSAP({ scope: root });

  const show = contextSafe(() => {
    const el = root.current!;
    gsap.killTweensOf(el.querySelectorAll("*"));
    gsap.set(el, { display: "block", opacity: 1 });
    el.querySelector<HTMLElement>(".pd-scroll")!.scrollTop = 0;
    if (!window.matchMedia(MOTION).matches) {
      gsap.set(".pd-bg, .pd-piece, .pd-word", { clearProps: "all" });
      return;
    }
    gsap
      .timeline()
      .fromTo(".pd-bg", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
      .fromTo(".pd-piece", { y: 160, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power4.out", stagger: 0.1 }, 0.08)
      .fromTo(
        ".pd-word",
        { opacity: 0, y: 20, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power4.out", stagger: 0.012 },
        0.15,
      );
  });

  const hide = contextSafe(() => {
    const el = root.current!;
    gsap.killTweensOf(el.querySelectorAll("*"));
    const done = () => gsap.set(el, { display: "none" });
    if (!window.matchMedia(MOTION).matches) return done();
    gsap.to(el, { opacity: 0, duration: 0.35, ease: "power2.out", onComplete: done });
  });

  useEffect(() => {
    if (open) {
      shown.current = true;
      show();
      window.dispatchEvent(new Event("scroll:stop"));
      closeBtn.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (shown.current) {
      hide();
      window.dispatchEvent(new Event("scroll:start"));
    }
  }, [open, show, hide, onClose]);

  const [statement, ...rest] = data.paragraphs;

  return (
    <div
      ref={root}
      id="project-details"
      role="dialog"
      aria-modal="true"
      aria-label={`${data.title}: project details`}
      aria-hidden={!open}
      className="fixed inset-0 z-[1100] hidden"
    >
      <div className="pd-bg absolute inset-0 bg-ink/50 backdrop-blur-[40px]" aria-hidden="true" />
      <div
        className="pd-scroll relative h-full overflow-y-auto overscroll-contain"
        data-lenis-prevent=""
        data-cursor="Close"
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("a, button, .pd-text")) onClose();
        }}
      >
        <div className="grid min-h-full grid-cols-1 content-center gap-12 px-5 py-24 sm:px-10 md:px-20 desk:grid-cols-12 desk:gap-5">
          <div className="pd-piece pd-text flex flex-col gap-6 desk:col-span-5" data-cursor="">
            <p className="text-pretty text-[clamp(1.25rem,1.9vw,26px)] font-medium leading-[1.15] tracking-[-0.015em]">
              {statement.split(" ").map((w, i) => (
                <span key={i} className="pd-word inline-block">
                  {w}&nbsp;
                </span>
              ))}
            </p>
            {rest.map((para) => (
              <p key={para} className="max-w-[60ch] text-pretty text-[15px] leading-relaxed text-paper/70">
                {para}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {data.links.map((link) => (
                <Pill key={link.href} href={link.href} external>
                  {LINK_LABEL[link.name] ?? link.name}
                </Pill>
              ))}
            </div>
          </div>

          <div className="flex items-start justify-center desk:col-span-2 desk:items-center">
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              className="rounded font-mono text-xs uppercase text-paper/80 underline-offset-4 outline-offset-4 hover:underline"
            >
              Close
            </button>
          </div>

          <dl className="pd-text flex flex-col gap-10 font-mono text-[13px] uppercase leading-[1.6] desk:col-span-4 desk:col-start-9" data-cursor="">
            <div className="pd-piece">
              <dt className="text-paper/60">Built with</dt>
              <dd className="mt-3">
                <ul>
                  {data.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="pd-piece">
              <dt className="text-paper/60">Context</dt>
              <dd className="mt-3">{data.context}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
