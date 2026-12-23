"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** The sheet with a story, on top of the Projects page. Escape, the button and a click next to the sheet close it. */
export default function Popup({ name, fonts, children }: { name: string; fonts: string; children: ReactNode }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const page = document.querySelector<HTMLElement>(".np");
    // The page behind can not get the keyboard, and it does not scroll.
    page?.setAttribute("inert", "");
    window.dispatchEvent(new Event("scroll:stop"));
    box.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      // With a picture on the full screen, Escape closes only the picture.
      if (e.key === "Escape" && !box.current?.querySelector('[role="dialog"][aria-hidden="false"]')) router.back();
    };
    window.addEventListener("keydown", key, true);
    return () => {
      window.removeEventListener("keydown", key, true);
      page?.removeAttribute("inert");
      window.dispatchEvent(new Event("scroll:start"));
      opener?.focus({ preventScroll: true });
    };
  }, [router]);

  return (
    <div ref={box} data-story data-lenis-prevent tabIndex={-1} role="dialog" aria-modal="true" aria-label={`The full story of ${name}`} className={"nb ns-pop " + fonts} onClick={(e) => e.target === e.currentTarget && router.back()}>
      <button type="button" className="ns-close" onClick={() => router.back()}>Close<span aria-hidden="true">×</span></button>
      {children}
    </div>
  );
}
