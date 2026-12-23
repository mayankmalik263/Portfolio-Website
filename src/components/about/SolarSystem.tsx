"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ROLES } from "@/data/about";
import { REDUCE } from "@/lib/gsap";
import type { createSolar } from "./solar-scene";

/**
 * Teams as a solar system: the sun is Mayank, each planet is a team, each dot in a ring is one person.
 * The 3D code loads only when the visitor comes near. The texts and buttons work without it.
 */
export default function SolarSystem() {
  const box = useRef<HTMLDivElement>(null);
  const solar = useRef<ReturnType<typeof createSolar> | null>(null);
  /** -1 is the view of all teams; it shows the text of the sun. */
  const [at, setAt] = useState(-1);
  const first = useRef(-1);

  const go = (i: number) => {
    first.current = i;
    setAt(i);
    solar.current?.go(i);
  };

  useEffect(() => {
    let gone = false;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        import("./solar-scene")
          .then(({ createSolar }) => {
            if (gone || !box.current) return;
            solar.current = createSolar(box.current, ROLES, window.matchMedia(REDUCE).matches, go);
            solar.current.go(first.current);
          })
          // No WebGL: hide the empty picture, keep the texts.
          .catch(() => void (box.current && (box.current.hidden = true)));
      },
      { rootMargin: "900px" },
    );
    near.observe(box.current!);
    return () => {
      gone = true;
      near.disconnect();
      solar.current?.dispose();
      solar.current = null;
    };
  }, []);

  const shown = Math.max(0, at);
  return (
    <div>
      <div ref={box} data-cursor="Drag or click" className="ab-sky" />
      <div role="group" aria-label="Teams" className="mb-10 mt-2 flex flex-wrap gap-x-6 gap-y-1">
        {["All teams", ...ROLES.map((r) => r.name)].map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i - 1 === at}
            onClick={() => go(i - 1)}
            style={{ "--c": ROLES[Math.max(0, i - 1)].color } as CSSProperties}
            className="ab-star-tab min-h-11 text-[16px] font-medium"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid" aria-live="polite">
        {ROLES.map((r, i) => (
          <div
            key={r.name}
            aria-hidden={i !== shown}
            style={{ "--c": r.color } as CSSProperties}
            className={"ab-story ab-grid content-start gap-y-4 [grid-area:1/1]" + (i === shown ? " is-on" : "")}
          >
            <p className="g-display col-span-12 m-0 whitespace-nowrap text-[clamp(52px,7vw,104px)] font-semibold leading-none tracking-[-0.03em] text-[var(--c)] desk:col-span-5">{r.big}</p>
            <div className="col-span-12 desk:col-span-7">
              <div className="flex items-center gap-4">
                {r.logo ? <Image src={r.logo} alt="" width={44} height={44} className={"size-11 shrink-0 rounded-full bg-white " + (r.wideLogo ? "object-contain p-1" : "object-cover")} /> : null}
                <h3 className="g-display m-0 text-[20px] font-medium leading-[1.25] tracking-[-0.01em]">
                  {r.role}
                  <span className="block text-[16px] font-normal tracking-normal text-[var(--g-muted)]">{r.org}</span>
                </h3>
              </div>
              <p className="m-0 mt-4 max-w-[64ch] text-pretty text-[17px] leading-[1.6] text-[var(--g-ink-2)]">{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
