"use client";

import Clock from "@/components/arena/Clock";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Hide on the way down, come back on the way up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-sodium focus:px-4 focus:py-3 focus:font-mono focus:text-sm focus:text-graphite"
      >
        Skip to content
      </a>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="sticky top-0 z-50 surface-graphite bg-graphite/85 backdrop-blur-md"
      >
        <div className="flex h-16 items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8 lg:px-12">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-7 font-mono text-[13px] md:flex">
            {NAV.filter((item) => item.href !== "/contact").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "py-3 underline-offset-[6px] transition-colors duration-150",
                  isActive(item.href)
                    ? "text-bone underline decoration-sodium decoration-2"
                    : "text-[#A8A59E] hover:text-bone",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              className="py-3 text-[#A8A59E] transition-colors duration-150 hover:text-bone"
            >
              Resume
            </a>
          </nav>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className="hidden h-11 items-center gap-2.5 border border-line bg-panel px-[18px] font-mono text-[13px] text-bone transition-[border-color,transform] duration-150 hover:border-[#4A4944] active:scale-[0.97] active:duration-75 motion-reduce:active:scale-100 md:flex"
          >
            <span aria-hidden="true" className="size-[7px] rounded-full bg-sodium" />
            Contact
          </Link>

          <button
            type="button"
            className="h-11 border border-line px-4 font-mono text-[13px] text-bone transition-transform duration-150 active:scale-[0.97] active:duration-75 motion-reduce:active:scale-100 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="fixed inset-x-0 bottom-0 top-16 z-40 sm:top-[72px] flex flex-col justify-between bg-graphite px-5 pb-8 pt-6 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...NAV].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "block border-b border-line py-3 font-display text-5xl font-extrabold uppercase tracking-[0.005em] transition-colors duration-75 active:text-sodium",
                      pathname === item.href ? "text-sodium" : "text-bone",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <a
                href="/resume.pdf"
                target="_blank"
                className="bg-bone py-4 text-center font-mono text-sm text-graphite"
              >
                Resume (PDF)
              </a>
              <Clock className="hud" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
