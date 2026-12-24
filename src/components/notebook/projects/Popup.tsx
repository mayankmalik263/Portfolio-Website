"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { lockScroll } from "@/lib/scroll-lock";

/** The sheet with a story, on top of the Projects page. Escape, the button and a click next to the sheet close it. */
export default function Popup({ name, fonts, children }: { name: string; fonts: string; children: ReactNode }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  // Only the first click or key goes back. A second one would leave the Projects page.
  const closing = useRef(false);
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    router.back();
  }, [router]);

  useEffect(() => {
    closing.current = false;
    const opener = document.activeElement as HTMLElement | null;
    const page = document.querySelector<HTMLElement>(".np");
    // The page behind can not get the keyboard, and it does not scroll.
    page?.setAttribute("inert", "");
    const release = lockScroll();
    box.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      // With a picture on the full screen, Escape closes only the picture.
      if (e.key === "Escape" && !box.current?.querySelector('[role="dialog"][aria-hidden="false"]')) close();
    };
    window.addEventListener("keydown", key, true);
    return () => {
      window.removeEventListener("keydown", key, true);
      page?.removeAttribute("inert");
      release();
      opener?.focus({ preventScroll: true });
    };
  }, [close]);

  return (
    <div ref={box} data-story data-lenis-prevent tabIndex={-1} role="dialog" aria-modal="true" aria-label={`The full story of ${name}`} className={"nb ns-pop " + fonts} onClick={(e) => e.target === e.currentTarget && close()}>
      <button type="button" className="ns-close" onClick={close}>Close<span aria-hidden="true">×</span></button>
      {children}
    </div>
  );
}
