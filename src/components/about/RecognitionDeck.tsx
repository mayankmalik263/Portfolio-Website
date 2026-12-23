"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { RECOGNITION } from "@/data/about";
import { gsap, MOTION, REDUCE, useGSAP } from "@/lib/gsap";

/** How each card leans while it waits in the pile, in degrees. The top card is straight. */
const LEAN = [2.5, -3, 3.5, -2.5, 4, -4];
/** A throw needs this drag (px) or this speed (px per ms). */
const THROW = 90;
const SPEED = 0.5;

const still = () => window.matchMedia(REDUCE).matches;

/**
 * Recognition as a pile of cards. Drag the top card and let go to throw it: it flies out and slides back under the pile.
 * The list, the two buttons and the arrow keys do the same without a drag.
 */
export default function RecognitionDeck() {
  const root = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  /** Card numbers from the top of the pile to the bottom. */
  const pile = useRef(RECOGNITION.map((_, i) => i));
  const flying = useRef(new Set<number>());
  const drag = useRef<{ x: number; dx: number; t: number; v: number } | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      lay(0);
      gsap.matchMedia().add(MOTION, () => {
        // The cards are dealt from the right, the bottom one first; then the top one nods to show that it moves.
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } })
          .from([...cards()].reverse(), { x: () => window.innerWidth, y: 120, rotation: 35, duration: 1, ease: "expo.out", stagger: 0.09 })
          .from(".rd-name", { x: -24, opacity: 0, duration: 0.7, ease: "expo.out", stagger: 0.06, clearProps: "transform,opacity" }, 0.2)
          .to(cards()[0], { keyframes: { x: [0, 26, -10, 0], rotation: [0, 3, -1, 0] }, duration: 1, ease: "sine.inOut" }, ">-0.1");
      });
    },
    { scope: root },
  );

  function cards() {
    return gsap.utils.toArray<HTMLElement>(".rd-card", root.current);
  }

  /** Puts every card at its place. `lift` (0 to 1) moves the waiting cards one step up while the top card is dragged. */
  function lay(duration: number, lift = 0) {
    const all = cards();
    pile.current.forEach((n, i) => {
      if (flying.current.has(n)) return;
      const el = all[n];
      el.inert = i > 0;
      el.style.zIndex = String(RECOGNITION.length - i);
      if (lift && !i) return;
      const depth = Math.max(0, i - lift);
      gsap.to(el, { x: 0, y: depth * 13, rotation: LEAN[n] * Math.min(depth, 1), scale: 1 - depth * 0.035, duration: still() ? 0 : duration, ease: "expo.out", overwrite: true });
    });
  }

  /** The number of the new top card counts up. */
  function count(n: number) {
    const el = cards()[n].querySelector<HTMLElement>(".rd-big")!;
    const text = RECOGNITION[n].big;
    const end = Number(text.match(/\d+/)?.[0]);
    if (still() || end < 5) return;
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 0.9, ease: "power3.out", onUpdate: () => void (el.textContent = text.replace(/\d+/, String(Math.round(o.v)))) });
  }

  /** Brings card `n` to the top. `side` is where the old top card flies to: -1 left, 1 right. */
  const go = contextSafe((n: number, side: number) => {
    const old = pile.current[0];
    if (n === old || flying.current.has(n)) return;
    const k = pile.current.indexOf(n);
    pile.current = [...pile.current.slice(k), ...pile.current.slice(0, k)];
    setTop(n);
    if (!still()) {
      const el = cards()[old];
      flying.current.add(old);
      el.inert = true;
      el.style.zIndex = "20";
      gsap.to(el, {
        x: side * el.offsetWidth * 1.15,
        y: -30,
        rotation: side * 22,
        duration: 0.38,
        ease: "power2.out",
        overwrite: true,
        onComplete: () => {
          flying.current.delete(old);
          lay(0.7);
        },
      });
    }
    lay(0.7);
    count(n);
  });
  const next = (side = 1) => go(pile.current[1], side);
  const back = () => go(pile.current[pile.current.length - 1], -1);

  const down = (e: PointerEvent<HTMLElement>, n: number) => {
    if (n !== pile.current[0] || e.button || (e.target as HTMLElement).closest("a")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, dx: 0, t: e.timeStamp, v: 0 };
  };
  const move = contextSafe((e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    d.v = (dx - d.dx) / Math.max(1, e.timeStamp - d.t);
    d.dx = dx;
    d.t = e.timeStamp;
    gsap.set(e.currentTarget, { x: dx, rotation: dx / 18, overwrite: true });
    lay(0.3, Math.min(1, Math.abs(dx) / 220));
  });
  const up = contextSafe((e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const thrown = Math.abs(d.dx) > THROW || (Math.abs(d.dx) > 20 && Math.abs(d.v) > SPEED);
    if (e.type === "pointerup" && thrown) next(Math.sign(d.dx));
    else lay(0.6);
  });
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") back();
  };

  return (
    <div ref={root} role="group" aria-label="Recognition cards" onKeyDown={key} className="ab-grid mt-14 items-center gap-y-12 desk:mt-20">
      <ol className="col-span-12 m-0 list-none p-0 desk:col-span-5">
        {RECOGNITION.map((r, i) => (
          <li key={r.name} className="rd-name">
            <button
              type="button"
              aria-current={i === top ? "true" : undefined}
              onClick={() => go(i, 1)}
              style={{ "--c": r.color } as CSSProperties}
              className="rd-pick g-display flex w-full items-center gap-4 border-b border-[var(--g-line)] py-2.5 desk:py-4 text-left text-[clamp(19px,1.7vw,24px)] font-medium tracking-[-0.01em]"
            >
              <span aria-hidden="true" className="rd-dot size-2.5 shrink-0 rounded-full" />
              {r.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="col-span-12 desk:col-span-6 desk:col-start-7">
        <div className="relative mx-auto h-[500px] max-w-[440px]">
          {RECOGNITION.map((r, i) => (
            <article
              key={r.name}
              aria-label={r.name}
              data-cursor="Drag to throw"
              onPointerDown={(e) => down(e, i)}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              onDragStart={(e) => e.preventDefault()}
              style={{ background: r.color, zIndex: RECOGNITION.length - i }}
              className="rd-card absolute inset-x-0 top-0 flex h-[440px] touch-pan-y select-none flex-col justify-between overflow-hidden rounded-[6px] p-6 text-ink sm:p-7"
            >
              <div>
                <p className="ab-label m-0 flex items-center gap-3">
                  {r.logo ? (
                    <span className={"relative shrink-0 overflow-hidden rounded-full bg-white " + (r.images ? "size-10" : "size-20")}>
                      <Image src={r.logo} alt="" fill sizes="80px" className="object-contain p-[10%]" />
                    </span>
                  ) : null}
                  {r.who}
                  <span className="ml-auto">
                    {i + 1}/{RECOGNITION.length}
                  </span>
                </p>
                {r.images ? (
                  <div className="mt-5 flex gap-2">
                    {r.images.map((src) => (
                      <span key={src} className="relative h-[120px] flex-1 overflow-hidden rounded-[4px]">
                        <Image src={src} alt="" fill sizes="400px" className="object-cover object-top" />
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
              <div>
                <h3 className="g-display m-0 text-[22px] font-medium leading-[1.2] tracking-[-0.01em]">{r.name}</h3>
                <p className="rd-big ab-caps m-0 mt-3 whitespace-nowrap text-[clamp(68px,7vw,92px)] !leading-[0.85]">{r.big}</p>
                <p className="m-0 mt-3 text-[16px] leading-[1.45]">{r.text}</p>
                {r.links ? (
                  <p className="m-0 mt-3 flex gap-5 text-[16px] font-medium">
                    {r.links.map(([label, href]) => (
                      <Link key={href} href={href} className="py-1 underline underline-offset-4">
                        {label}
                      </Link>
                    ))}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-2 flex max-w-[440px] items-center justify-between gap-4">
          <p className="ab-label m-0 text-[var(--g-muted)]">Drag to throw</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous card" onClick={back} className="g-btn g-btn--line !size-12 justify-center !p-0">
              <ArrowLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button type="button" aria-label="Next card" onClick={() => next()} className="g-btn g-btn--line !size-12 justify-center !p-0">
              <ArrowRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">
          {`Card ${top + 1} of ${RECOGNITION.length}: ${RECOGNITION[top].name}`}
        </p>
      </div>
    </div>
  );
}
