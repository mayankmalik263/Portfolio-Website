"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { WORKS } from "@/data/about";
import { REDUCE } from "@/lib/gsap";
import type { createGallery } from "./gallery-scene";
import Pill from "./Pill";

type Hall = Awaited<ReturnType<typeof createGallery>>;

/**
 * The recent work as a hall in first person: walk with W A S D or a thumb, look around, open the project in view.
 * The 3D code loads only when the visitor comes near. The buttons, texts and links work without it.
 */
export default function Gallery() {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLCanvasElement>(null);
  const hall = useRef<Hall | null>(null);
  const first = useRef(-1);
  /** The project where the visitor stands. -1 is the entrance; it shows the text of the first project. */
  const [at, setAt] = useState(-1);
  /** The project in view: 0 to 4, 5 is the door to all projects. */
  const [aim, setAim] = useState(-1);
  const [walking, setWalking] = useState(false);
  const [ready, setReady] = useState(false);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  const open = (i: number) => router.push(WORKS[i] ? `/projects/${WORKS[i].slug}` : "/projects");
  const go = (i: number) => {
    first.current = i;
    setAt(i);
    hall.current?.go(i);
  };

  useEffect(() => {
    let gone = false;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        import("./gallery-scene")
          .then(({ createGallery }) =>
            gone || !box.current || !map.current
              ? null
              : createGallery(box.current, { works: WORKS, map: map.current, calm: window.matchMedia(REDUCE).matches, onNear: setAt, onAim: setAim, onWalk: setWalking, onOpen: open }),
          )
          .then((made) => {
            if (gone) return made?.dispose();
            hall.current = made;
            setReady(true);
            if (first.current >= 0) made?.go(first.current);
          })
          // No WebGL: hide the empty picture, keep the texts and links.
          .catch((e) => {
            console.warn("The 3D hall did not start:", e);
            if (box.current) box.current.hidden = true;
          });
      },
      { rootMargin: "900px" },
    );
    near.observe(box.current!);
    return () => {
      gone = true;
      near.disconnect();
      hall.current?.dispose();
      hall.current = null;
    };
    // The hall is made one time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The thumb stick: the way from its centre is the way to walk. */
  const push = (e: PointerEvent<HTMLDivElement>, on: boolean) => {
    const b = e.currentTarget.getBoundingClientRect();
    let x = on ? ((e.clientX - b.left) / b.width) * 2 - 1 : 0;
    let y = on ? ((e.clientY - b.top) / b.height) * 2 - 1 : 0;
    const l = Math.max(1, Math.hypot(x, y));
    x /= l;
    y /= l;
    if (hall.current) Object.assign(hall.current.stick, { x, y });
    setKnob({ x, y });
  };

  const shown = Math.max(0, at);
  const target = aim < 0 ? "" : (WORKS[aim]?.name ?? "all projects");
  return (
    <div>
      <div ref={box} className={"ab-hall" + (walking ? " is-walking" : "")}>
        <div className="ab-hud" hidden={!ready}>
          <span aria-hidden="true" className={"ab-aim" + (target ? " is-on" : "")} />
          <p aria-hidden="true" className={"ab-open" + (target ? " is-on" : "")} style={{ "--c": WORKS[aim]?.color ?? "var(--g-ink)" } as CSSProperties}>
            <kbd className="ab-key ab-fine">{walking ? "E" : "Click"}</kbd>
            <span className="ab-touch">Tap: </span>
            Open {target}
          </p>
          <canvas ref={map} width={330} height={450} aria-hidden="true" className="ab-map" />
          <p className="ab-help ab-fine">
            {walking ? (
              <>
                <kbd className="ab-key">W A S D</kbd> walk <kbd className="ab-key">Mouse</kbd> look <kbd className="ab-key">Shift</kbd> run <kbd className="ab-key">Space</kbd> jump <kbd className="ab-key">F</kbd> full screen <kbd className="ab-key">Esc</kbd> leave
              </>
            ) : (
              <>
                Point at a screen and click to open the project. Press <kbd className="ab-key">W</kbd> to walk.
              </>
            )}
          </p>
          <button type="button" onClick={() => (walking ? hall.current?.stop() : hall.current?.walk())} className="ab-walk">
            {walking ? "Stop walking" : "Walk around"}
          </button>
          <div
            aria-hidden="true"
            className="ab-stick"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              push(e, true);
            }}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && push(e, true)}
            onPointerUp={(e) => push(e, false)}
            onPointerCancel={(e) => push(e, false)}
          >
            <span style={{ transform: `translate(${knob.x * 32}px, ${knob.y * 32}px)` }} />
          </div>
        </div>
      </div>
      <div role="group" aria-label="Projects in the hall" className="mb-10 mt-5 flex flex-wrap gap-x-6 gap-y-1">
        {["Entrance", ...WORKS.map((w) => w.name)].map((name, i) => (
          <button key={name} type="button" aria-pressed={i - 1 === at} onClick={() => go(i - 1)} style={{ "--c": WORKS[i - 1]?.color ?? "var(--g-ink)" } as CSSProperties} className="ab-star-tab min-h-11 text-[16px] font-medium">
            {name}
          </button>
        ))}
      </div>
      <div className="grid" aria-live="polite">
        {WORKS.map((w, i) => (
          <div key={w.slug} aria-hidden={i !== shown} style={{ "--c": w.color } as CSSProperties} className={"ab-story ab-grid content-start gap-y-4 [grid-area:1/1]" + (i === shown ? " is-on" : "")}>
            <h3 className="g-display col-span-12 m-0 text-[clamp(40px,4.6vw,68px)] font-semibold leading-none tracking-[-0.03em] text-[var(--c)] desk:col-span-5">{w.name}</h3>
            <div className="col-span-12 desk:col-span-7">
              <p className="m-0 text-[16px] text-[var(--g-muted)]">{w.tags.join(" / ")}</p>
              <p className="m-0 mt-3 max-w-[64ch] text-pretty text-[17px] leading-[1.6] text-[var(--g-ink-2)]">{w.text}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Pill href={`/projects/${w.slug}`} chip>
                  {`Open ${w.name}`}
                </Pill>
                <Pill href="/projects">See all projects</Pill>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
