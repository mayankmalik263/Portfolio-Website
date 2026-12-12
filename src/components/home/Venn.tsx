"use client";

import { Bot, Layers, Users, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { DESK, gsap, loopGlyphs, MOTION, primeGlyphs, useGSAP } from "@/lib/gsap";

const R = 150;
const LINE = 2 * Math.PI * R;
// Measured on the source with reanimate: the middle circle stays put; the outer two move
// down and inward until all three overlap.
const RINGS: { label: string; icon: LucideIcon; from: [number, number]; to: [number, number] }[] = [
  { label: "AI agents", icon: Bot, from: [-280, -70], to: [-103, 119] },
  { label: "Products", icon: Layers, from: [0, -70], to: [0, -70] },
  { label: "Teams", icon: Users, from: [280, -70], to: [103, 119] },
];

// Share of the pinned scroll for each step (measured on the source with reanimate).
const AT = {
  rise: (i: number) => 0.02 + i * 0.05, // circle rises (plays once, power4.out)
  reveal: (i: number): [number, number] => [0.04 + i * 0.05, 0.1 + i * 0.05], // icon + label out of a blur (scrubbed)
  draw: [
    [0.26, 0.45],
    [0.3, 0.5],
    [0.35, 0.54],
  ] as [number, number][], // outlines draw one after another, left first (scrubbed, linear)
  // Source code: the drop runs over "bottom 180% → bottom 120%" and the inward slide over
  // "bottom 150% → bottom 120%", so the slide starts half way through the drop and both end together.
  // Raw (before scrub lag) windows from the ref-scroll track: sticky range 1043 → 3210 px at 900 px high.
  down: [0.5, 0.75] as [number, number],
  inward: [0.62, 0.75] as [number, number],
  fill: [0.77, 0.79] as [number, number],
};

/**
 * Desktop: a sticky scene. Three circles rise in, their outlines draw, then the outer two drop
 * and slide together. Every scrubbed part uses scrub 0.5 (fill 0.75), as on the source, so the
 * scene trails the scroll by half a second and settles softly.
 * Phones (source rule below 992 px): no sticky scene. The circles already overlap; icons, outlines
 * and labels pop in once at "top 90 %", and the shared area fades in 0.6 s later.
 */
export default function Venn() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const rings = q(".venn-ring");
      const labels = q(".venn-label");
      const clips = q(".venn-clip");
      // One proxy per ring drives the SVG group, the clip circle and the HTML label together.
      const pos = RINGS.map((r) => ({ x: r.from[0], y: r.from[1] }));
      const apply = (i: number) => {
        const { x, y } = pos[i];
        gsap.set(rings[i], { x, y });
        gsap.set(labels[i], { x, y });
        if (clips[i]) gsap.set(clips[i], { attr: { cx: x, cy: y } });
      };
      const settle = () =>
        RINGS.forEach((r, i) => {
          pos[i] = { x: r.to[0], y: r.to[1] };
          apply(i);
        });
      RINGS.forEach((_, i) => apply(i));

      const mm = gsap.matchMedia();
      mm.add({ desk: DESK, motion: MOTION }, (ctx) => {
        const { desk, motion } = ctx.conditions as { desk: boolean; motion: boolean };

        if (!motion) {
          settle();
          gsap.set(".venn-line", { strokeDashoffset: 0 });
          gsap.set(".venn-lens", { opacity: 1 });
          return;
        }

        primeGlyphs(".venn-glyph");

        // Heading: rises 40 px out of transparent while the section comes up (top 90 % → top 40 %).
        gsap.from(".venn-head", {
          opacity: 0,
          y: 40,
          scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 40%", scrub: 0.5 },
        });

        if (!desk) {
          settle();
          gsap.set(".venn-line", { strokeDashoffset: 0 });
          const tl = gsap.timeline({ scrollTrigger: { trigger: ".venn-stage", start: "top 90%" } });
          tl.from(".venn-icon", { scale: 0, duration: 0.8, ease: "power4.out" }, 0)
            .from(".venn-line", { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "power4.out" }, 0.1)
            .from(".venn-text", { opacity: 0, y: 40, duration: 0.6, ease: "power4.out" }, 0.2)
            .add(() => void loopGlyphs(".venn-glyph"), 0.4);
          gsap.fromTo(
            ".venn-lens",
            { opacity: 0 },
            { opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.6, scrollTrigger: { trigger: ".venn-stage", start: "top 70%" } },
          );
          return;
        }

        // Gauge on the left: its own trigger, "top 10 %" → "bottom 70 %", scrub 0.5.
        gsap.from(".venn-gauge", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 10%", end: "bottom 70%", scrub: 0.5 },
        });

        // Circles rise once (not scrubbed), like the source: 1.2 s power4.out, icon pops, label follows,
        // and the icon loop starts at 0.4 s.
        const rises = RINGS.map((_, i) => {
          const tl = gsap.timeline({ paused: true });
          tl.from(q(".venn-rise")[i], { yPercent: 100, duration: 1.2, ease: "power4.out" }, 0)
            .from(q(".venn-icon")[i], { scale: 0, duration: 0.8, ease: "power3.out" }, 0)
            .from(q(".venn-text")[i], { opacity: 0, y: 40, duration: 0.6, ease: "power3.out" }, 0.2)
            .add(() => void loopGlyphs(q(".venn-glyph")[i]), 0.4);
          return tl;
        });
        const played = RINGS.map(() => false);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            onUpdate: (self) => {
              RINGS.forEach((_, i) => {
                if (!played[i] && self.progress >= AT.rise(i)) {
                  played[i] = true;
                  rises[i].play();
                }
              });
            },
          },
        });
        tl.set({}, {}, 1); // the timeline spans 0 → 1, so positions below are shares of the scroll

        RINGS.forEach((ring, i) => {
          const [a, z] = AT.reveal(i);
          tl.fromTo(
            q(".venn-inner")[i],
            { opacity: 0, yPercent: 150, filter: "blur(12px)" },
            { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: z - a },
            a,
          );
          const [da, dz] = AT.draw[i];
          tl.fromTo(q(".venn-line")[i], { strokeDashoffset: LINE }, { strokeDashoffset: 0, duration: dz - da }, da);
          if (i !== 1) {
            tl.to(pos[i], { y: ring.to[1], duration: AT.down[1] - AT.down[0], onUpdate: () => apply(i) }, AT.down[0]);
            tl.to(pos[i], { x: ring.to[0], duration: AT.inward[1] - AT.inward[0], onUpdate: () => apply(i) }, AT.inward[0]);
          }
        });

        gsap.fromTo(".venn-lens", { opacity: 0 }, {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: () => `top+=${AT.fill[0] * (root.current!.offsetHeight - window.innerHeight)} top`,
            end: () => `top+=${AT.fill[1] * (root.current!.offsetHeight - window.innerHeight)} top`,
            scrub: 0.75,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="relative desk:h-[341vh]" aria-label="Where I work">
      <div className="flex flex-col items-center overflow-hidden pb-20 pt-[11svh] desk:sticky desk:top-0 desk:h-[100svh] desk:pb-0">
        <h2 className="venn-head text-center font-display text-[clamp(2.5rem,4.2vw,60px)] uppercase leading-[0.9] tracking-[0.01em]">
          I work where
          <br />
          three things meet&nbsp;:
        </h2>

        {/* Left scroll gauge */}
        <div aria-hidden="true" className="absolute left-10 top-1/2 hidden h-16 w-px bg-paper/15 desk:block">
          <span className="venn-gauge block h-full w-full origin-top bg-paper" />
        </div>

        <div className="venn-stage relative mt-2 h-[600px] w-[800px] origin-top max-md:-mb-[324px] max-md:scale-[0.46] md:max-lg:-mb-[150px] md:max-lg:scale-75">
          <svg viewBox="-400 -300 800 600" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            <defs>
              {/* Start positions are set here too, so a GSAP revert never leaves cx/cy empty. */}
              <clipPath id="ring-a">
                <circle className="venn-clip" r={R} cx={RINGS[0].from[0]} cy={RINGS[0].from[1]} />
              </clipPath>
              <clipPath id="ring-b">
                <circle className="venn-clip" r={R} cx={RINGS[1].from[0]} cy={RINGS[1].from[1]} />
              </clipPath>
            </defs>
            {/* Where all three meet */}
            <g clipPath="url(#ring-a)">
              <g clipPath="url(#ring-b)">
                <circle r={R} cx={RINGS[2].to[0]} cy={RINGS[2].to[1]} fill="rgba(250,250,250,0.16)" className="venn-lens opacity-0" />
              </g>
            </g>
            {RINGS.map((ring) => (
              <g key={ring.label} className="venn-ring">
                {/* Outline draws counter-clockwise from the top, as on the source. */}
                <circle
                  className="venn-line"
                  r={R}
                  fill="none"
                  stroke="rgba(250,250,250,0.28)"
                  strokeWidth={1}
                  strokeDasharray={LINE}
                  strokeDashoffset={LINE}
                  transform="rotate(-90) scale(1 -1)"
                />
              </g>
            ))}
          </svg>
          {RINGS.map((ring) => {
            const Icon = ring.icon;
            return (
              <div key={ring.label} className="venn-label absolute left-1/2 top-1/2">
                <div className="-translate-x-1/2 -translate-y-1/2 overflow-hidden px-6 py-4">
                  <div className="venn-rise">
                    <div className="venn-inner flex flex-col items-center gap-3">
                      <span className="venn-icon grid size-9 place-items-center rounded-full border border-paper/25">
                        <Icon className="venn-glyph size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="venn-text whitespace-nowrap font-mono text-xs uppercase">{ring.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
