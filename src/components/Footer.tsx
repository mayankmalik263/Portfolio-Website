"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { DESK, gsap, MOTION, useGSAP } from "@/lib/gsap";
import { EMAIL, LINKS } from "@/data/site";
import Pill from "@/components/Pill";

const SITEMAP = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/contact", label: "Contact", contact: true },
];

const SOCIAL = [
  { href: LINKS.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: LINKS.github, label: "GitHub", icon: Github },
  { href: `mailto:${EMAIL}`, label: "Email", icon: Mail },
];

const CALLOUT_FIRST = "Building with AI?";
const CALLOUT_LEAD = "Let's";
const CALLOUT_REST = ["talk", "about", "it!"];
const CALLOUT_SWAP = ["get", "in", "touch!"];

/**
 * Big call-out, after the source footer. On hover (desktop):
 *   - the second line slides 2.5 rem to the right (0.5 s, CSS in globals.css);
 *   - its end rolls up word by word ("talk about it!") while a new phrase ("get in touch!") rolls in
 *     from below: 0.55 s expo.out, 0.03 s apart; back in 0.5 s;
 *   - a faint shade grows up from the bottom.
 */
function Callout() {
  const root = useRef<HTMLAnchorElement>(null);
  const { contextSafe } = useGSAP({ scope: root });

  const roll = contextSafe((on: boolean) => {
    if (!window.matchMedia(`${DESK} and ${MOTION}`).matches) return;
    const vars = { duration: on ? 0.55 : 0.5, ease: "expo.out", stagger: { each: 0.03, from: "start" as const }, overwrite: true };
    gsap.to(".callout-word", { y: on ? "-1em" : "0em", ...vars });
    gsap.to(".callout-copy", { y: on ? "0em" : "1em", ...vars });
  });

  return (
    <a
      ref={root}
      href={`mailto:${EMAIL}`}
      data-contact=""
      data-cursor="Get in touch"
      onMouseEnter={() => roll(true)}
      onMouseLeave={() => roll(false)}
      aria-label="Building with AI? Let's talk about it! Open the contact panel."
      className="callout relative block font-display text-[clamp(3.25rem,7.6vw,110px)] uppercase leading-[0.88] tracking-[0.01em]"
    >
      <span aria-hidden="true" className="callout-shade absolute inset-0 origin-bottom bg-ink/[0.04]" />
      <span aria-hidden="true" className="relative block">
        {CALLOUT_FIRST}
      </span>
      <span aria-hidden="true" className="callout-line relative flex overflow-hidden">
        <span className="mr-[0.22em]">{CALLOUT_LEAD}</span>
        <span className="relative flex">
          {CALLOUT_REST.map((word) => (
            <span key={word} className="callout-word mr-[0.22em] inline-block">
              {word}
            </span>
          ))}
          <span className="absolute left-0 top-0 hidden whitespace-nowrap desk:flex">
            {CALLOUT_SWAP.map((word) => (
              <span key={word} className="callout-copy mr-[0.22em] inline-block translate-y-[1em]">
                {word}
              </span>
            ))}
          </span>
        </span>
      </span>
    </a>
  );
}

/** A light card inset from the page edge, as the source ends its pages. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Source [fade-in]: each block rises 40 px out of transparent, 1 s expo.out, when it reaches 90 % of the screen.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>(".fade-in").forEach((el) => {
          gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} id="contact" className="p-3 sm:p-6">
      <div className="noise relative grid overflow-hidden rounded-md bg-sheet text-ink lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col justify-between gap-16 p-6 sm:p-10">
          <div className="fade-in">
            <Callout />
          </div>

          <div className="fade-in flex flex-wrap items-start justify-between gap-8">
            <div className="flex gap-10 font-mono text-xs uppercase">
              <span className="opacity-50">Sitemap</span>
              <ul className="foot-links flex flex-col gap-1.5">
                {SITEMAP.map((item) => (
                  <li key={item.label}>
                    {"contact" in item ? (
                      <a href={item.href} data-contact="" className="foot-link transition-opacity duration-[250ms]">
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={"foot-link transition-opacity duration-[250ms] " + (pathname === item.href ? "text-ink/50" : "")}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex gap-2">
              {SOCIAL.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="social relative grid size-9 place-items-center rounded-full border border-ink/15"
                  >
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    <span aria-hidden="true" className="social-tag pointer-events-none absolute bottom-full mb-2 whitespace-nowrap rounded bg-ink px-2 py-1 font-mono text-[10px] uppercase text-paper">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap justify-between gap-4 font-mono text-[11px] uppercase opacity-60">
            <span>Mayank Malik © 2026</span>
            <a href={LINKS.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Layout and motion after eliotbesson.com
            </a>
          </div>
        </div>

        <Link
          href="/projects"
          data-cursor="Open projects"
          className="next-card relative flex flex-col gap-8 border-t border-ink/10 p-6 sm:p-10 lg:border-l lg:border-t-0"
        >
          <span aria-hidden="true" className="next-shade absolute inset-0 origin-bottom bg-ink/[0.05]" />
          <span className="relative font-mono text-xs uppercase opacity-50">Next page</span>
          <span className="relative flex items-center justify-between gap-4">
            <span className="next-title text-[40px] font-medium leading-none tracking-[-0.02em]">Projects</span>
            <Pill light asSpan>
              Discover
            </Pill>
          </span>
          <span aria-hidden="true" className="relative grid flex-1 place-items-center py-6 [perspective:900px]">
            <span className="turn-y block font-display text-[180px] leading-none [-webkit-text-stroke:2px_#0d0d0d] [color:transparent]">
              MM
            </span>
          </span>
        </Link>
      </div>
    </footer>
  );
}
