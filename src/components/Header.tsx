"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
];

/** The current page link is dimmed, as on the source. */
const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Phone menu, measured on the source with reanimate (375 px):
 *   the backdrop (ink at 75 %) fades in over 0.3 s, and a paper card grows down from the top,
 *   height 0 → full in about 0.55 s (power4.out). The links do not move; the card uncovers them.
 *   The burger lines turn into a cross. Closing plays the same timeline backwards.
 */
function useMenu(open: boolean) {
  const tl = useRef<gsap.core.Timeline>();
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(".menu-layer", { display: "block" }, 0)
        .fromTo(".menu-shade", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0)
        .fromTo(".menu-card", { height: 0 }, { height: "auto", duration: 0.55, ease: "power4.out" }, 0)
        .to(".burger-a", { y: 3.5, rotate: 45, duration: 0.4, ease: "power3.inOut" }, 0)
        .to(".burger-b", { y: -3.5, rotate: -45, duration: 0.4, ease: "power3.inOut" }, 0);
      return () => {
        tl.current = undefined;
      };
    });
  });
  useEffect(() => {
    const t = tl.current;
    if (t) {
      if (open) t.play();
      else t.reverse();
    } else {
      // Reduced motion: no animation, just show or hide.
      document.querySelectorAll<HTMLElement>(".menu-layer").forEach((el) => (el.style.display = open ? "block" : "none"));
    }
    window.dispatchEvent(new Event(open ? "scroll:stop" : "scroll:start"));
  }, [open]);
}

/**
 * Fixed bar, as on the source: hidden while you scroll down, back when you scroll up,
 * and at the top of the page. The move is a plain 0.35 s transform transition.
 */
export default function Header() {
  const pathname = usePathname();
  // Pages whose hero starts under the bar and whose load motion brings the bar in.
  const overHero = pathname === "/" || pathname === "/about";
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenu(menu);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const bottom = y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (y <= 0) setHidden(false);
      else if (bottom) setHidden(true);
      else if (y > last) setHidden(true);
      else if (y < last) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded focus:bg-paper focus:px-4 focus:py-3 focus:text-sm focus:text-ink"
    >
      Skip to content
    </a>
    <header
      className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink to-transparent transition-transform duration-[350ms]"
      style={{ transform: hidden && !menu ? "translateY(-100%)" : "translateY(0%)" }}
    >
      {/* Phone menu layer (below 992 px) */}
      <div className="menu-layer hidden desk:!hidden">
        <div className="menu-shade fixed inset-0 h-[100lvh] bg-ink/75" onClick={() => setMenu(false)} aria-hidden="true" />
        <div id="phone-menu" className="menu-card absolute inset-x-2 top-2 overflow-hidden rounded bg-paper text-ink">
          <nav aria-label="Phone" className="flex flex-col items-center gap-4 pb-[3.75em] pt-[5.5em]">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenu(false)}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className={"font-display text-[48px] leading-[0.98] tracking-[-0.025em] " + (isCurrent(pathname, item.href) ? "opacity-40" : "")}
              >
                {item.label}
              </Link>
            ))}
            <a href="/contact" data-contact="" onClick={() => setMenu(false)} className="font-display text-[48px] leading-[0.98] tracking-[-0.025em]">
              Contact
            </a>
          </nav>
        </div>
      </div>

      <div className={(overHero ? "intro-hidden " : "") + "relative flex h-[84px] items-center justify-between px-5 transition-colors duration-300 sm:px-10 " + (menu ? "text-ink" : "")}>
        <button
          type="button"
          onClick={() => setMenu((m) => !m)}
          aria-expanded={menu}
          aria-controls="phone-menu"
          aria-label={menu ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded border border-paper/15 bg-ink text-paper desk:hidden"
        >
          <span aria-hidden="true" className="relative block h-2 w-4">
            <span className="burger-a absolute inset-x-0 top-0 h-px bg-current" />
            <span className="burger-b absolute inset-x-0 bottom-0 h-px bg-current" />
          </span>
        </button>
        <nav aria-label="Main" className="nav-links hidden items-center gap-7 text-[15px] desk:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className={"nav-link inline-block py-1 transition-opacity duration-[250ms] " + (isCurrent(pathname, item.href) ? "text-paper/50" : "text-paper")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="/contact"
          data-contact=""
          className={"g-btn g-btn--solid !min-h-10 !px-5 " + (menu ? "pointer-events-none opacity-0" : "")}
        >
          Contact
        </a>
      </div>
    </header>
    {/* The bar is fixed: inner pages get its height as space; the home and About heroes start under it. */}
    {!overHero && <div aria-hidden="true" className="h-[84px] shrink-0" />}
    </>
  );
}
