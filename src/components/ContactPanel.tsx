"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EMAIL, LINKS } from "@/data/site";

const ROWS = [
  { href: `mailto:${EMAIL}`, label: "Email", value: EMAIL },
  { href: LINKS.linkedin, label: "LinkedIn", value: "in/mayankmalik263" },
  { href: LINKS.github, label: "GitHub", value: "mayankmalik263" },
];

/**
 * Side panel for "Contact", with the source's own timeline values.
 *   Open:  backdrop 0 → 1 in 0.4 s; panel slides in from the right, 0.8 s power4.out at 0.1 s;
 *          close button grows from 0, 0.8 s power4.out at 0.15 s. Smooth scroll stops.
 *   Close: button shrinks (0.4 s power4.out), panel slides out (0.5 s power4.out at 0.1 s),
 *          backdrop fades (0.3 s power2.out at 0).
 * Any element with `data-contact` opens it. Its href stays as the no-JavaScript fallback.
 */
export default function ContactPanel() {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  const { contextSafe } = useGSAP({ scope: root });

  const show = contextSafe(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf([".contact-bg", ".contact-main", ".contact-close"]);
    gsap.set(root.current, { display: "block" });
    if (reduce) {
      gsap.set(".contact-bg", { opacity: 1 });
      gsap.set(".contact-main", { xPercent: 0 });
      gsap.set(".contact-close", { scale: 1 });
    } else {
      gsap
        .timeline()
        .fromTo(".contact-bg", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut" }, 0)
        .fromTo(".contact-main", { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "power4.out" }, 0.1)
        .fromTo(".contact-close", { scale: 0 }, { scale: 1, duration: 0.8, ease: "power4.out" }, 0.15);
    }
    window.dispatchEvent(new Event("scroll:stop"));
    setOpen(true);
  });

  const hide = contextSafe(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => {
      gsap.set(root.current, { display: "none" });
      opener.current?.focus();
    };
    gsap.killTweensOf([".contact-bg", ".contact-main", ".contact-close"]);
    if (reduce) done();
    else
      gsap
        .timeline({ onComplete: done })
        .to(".contact-close", { scale: 0, duration: 0.4, ease: "power4.out" }, 0)
        .to(".contact-main", { xPercent: 100, duration: 0.5, ease: "power4.out" }, 0.1)
        .to(".contact-bg", { opacity: 0, duration: 0.3, ease: "power2.out" }, 0);
    window.dispatchEvent(new Event("scroll:start"));
    setOpen(false);
  });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-contact]");
      if (!trigger) return;
      e.preventDefault();
      opener.current = trigger;
      show();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hide]);

  return (
    <div ref={root} className="fixed inset-0 z-[1100] hidden" role="dialog" aria-modal="true" aria-labelledby="contact-title" aria-hidden={!open}>
      <div className="contact-bg absolute inset-0 bg-ink/40" onClick={hide} aria-hidden="true" />
      <div className="contact-main absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col bg-ink p-3 sm:p-4">
        <div className="flex flex-1 flex-col justify-between rounded border border-paper/10 bg-chip p-6 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <h2 id="contact-title" className="font-display text-[clamp(2.5rem,5vw,64px)] uppercase leading-[0.9] tracking-[0.01em]">
              Let&apos;s talk
              <br />
              about it
            </h2>
            <button
              ref={closeBtn}
              type="button"
              onClick={hide}
              aria-label="Close contact panel"
              className="contact-close grid size-11 shrink-0 place-items-center rounded border border-paper/15 transition-[border-color] duration-200 hover:border-paper/25"
            >
              <X className="size-4 transition-opacity duration-300" aria-hidden="true" />
            </button>
          </div>

          <ul className="flex flex-col">
            {ROWS.map((row) => (
              <li key={row.label} className="border-t border-paper/10 last:border-b">
                <a
                  href={row.href}
                  {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="font-mono text-xs uppercase text-paper/60">{row.label}</span>
                  <span className="flex items-center gap-2 text-base transition-transform duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-x-1">
                    {row.value}
                    <ArrowUpRight className="size-4 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
