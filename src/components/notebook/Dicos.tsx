"use client";

// Dicos, the character of the guide: a cursor with a dark visor and two light eyes. He sits on the bar, and he is
// also the cursor that flies over the page. The top left tip of his body is the point that presses.
import { useEffect, useId, useRef, type RefObject } from "react";

export type Mood = "Awake" | "Listening" | "Thinking" | "Moving" | "Showing" | "Happy" | "Asleep";
type Pose = Partial<typeof EYES> & { look?: [number, number]; k?: number; lean?: number; squash?: number; does?: "sway" | "run" | "hop" | "sleep" };

// Eyes: w and h = half the size, cut = how far the inner top corner goes down, smile = 1 for an arc. The 2 is the right eye.
const EYES = { w: 14, h: 15, cut: 7, smile: 0, w2: 14, h2: 15, cut2: 7 };
// k moves the tips of the body: 0 at rest, 1 out, -1 in.
const MOODS: Record<Mood, Pose> = {
  Awake: {},
  Listening: { h: 21, h2: 21, cut: 3, cut2: 3, k: 1 },
  Thinking: { h: 7, cut: 0, h2: 17, cut2: 9, look: [0.5, -0.9], k: 0.35, lean: -5, does: "sway" },
  Moving: { w: 16, w2: 16, h: 12, h2: 12, cut: 10, cut2: 10, look: [0, 0], k: -0.4, does: "run" },
  Showing: { look: [-0.9, -0.7], k: 0.4 },
  Happy: { w: 16, w2: 16, h: 6, h2: 6, cut: 0, cut2: 0, smile: 1, k: 0.8, does: "hop" },
  Asleep: { w: 16, w2: 16, h: 2, h2: 2, cut: 0, cut2: 0, k: -0.6, squash: 0.09, does: "sleep" },
};
const SIGNS: Partial<Record<Mood, string[]>> = {
  Listening: ["M128 -6q9 18 0 38M-112 -6q-9 18 0 38", "M146 -20q16 32 0 66M-130 -20q-16 32 0 66"],
  Thinking: ["M96 -96h1", "M118 -104h1", "M140 -96h1"],
  Happy: ["M112 -76l16 -12M124 -46l20 -4M-112 -70l-16 -12M-114 -40l-20 -4"],
  Asleep: ["M118 -52h12l-12 13h13", "M136 -84h16l-16 17h17", "M156 -118h20l-20 21h21"],
};
const VISOR = "M-62 -11C-62 -33 -37 -32 0 -33C37 -32 62 -33 62 -11C63 26 37 32 0 32C-37 32 -63 26 -62 -11Z";

const body = (k: number) => `M${-72 - k * 5} ${-90 - k * 8}L92 ${-20 - k * 4}L34 32L${k * 3} 88Z`;
const eye = (d: number, w: number, h: number, cut: number, smile: number) =>
  `M${d * w} ${-h}Q0 ${-h + cut / 2 - smile * 26} ${-d * w} ${-h + cut}L${-d * w} ${h}Q0 ${h - smile * 26} ${d * w} ${h}Z`;

/** `loud`: how loud the visitor speaks, 0 to 1. `aim`: the turn in degrees while he flies. Both change without a new render. */
export default function Dicos({ mood, loud, aim }: { mood: Mood; loud?: RefObject<number>; aim?: RefObject<number> }) {
  const id = `dc${useId().replace(/\W/g, "")}`;
  const svg = useRef<SVGSVGElement>(null);
  const now = useRef(mood);
  const wake = useRef(() => {});
  useEffect(() => {
    now.current = mood;
    wake.current();
  }, [mood]);

  useEffect(() => {
    const el = svg.current!;
    const one = (name: string) => el.querySelector<SVGGElement>(`[data-${name}]`)!;
    const [rough, all, face, look] = ["rough", "all", "face", "look"].map(one);
    const skin = el.querySelectorAll("[data-skin]");
    const eyes = el.querySelectorAll("[data-eye]");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const at = { x: 0, y: 0, lean: 0, squash: 0, turn: 0, ...EYES };
    let k = 0, speed = 0, blink = 2, last = 0, drawn = 0, id_ = 0;
    let mouse: [number, number] | null = null;
    let busy = 0; // Until this time each frame is new. At rest, six pictures a second are enough.

    const draw = (time: number) => {
      const calm = still.matches;
      if (!calm) id_ = requestAnimationFrame(draw);
      const name = now.current;
      if (!calm && name === "Awake" && blink > 0.15 && time > busy && time - drawn < 160) return void (blink -= (time - last) / 1000, last = time);
      const t = time / 1000;
      const dt = Math.min(0.05, (time - last) / 1000);
      last = drawn = time;
      const m = MOODS[name];
      const ease = calm ? 1 : 1 - Math.exp(-dt * 13);
      const wave = (f: number, a: number) => (calm ? 0 : Math.sin(t * f) * a);

      let [x, y] = m.look ?? [0, 0];
      if (!m.look && mouse && m.does !== "sleep" && !calm) {
        const b = el.getBoundingClientRect();
        const [dx, dy] = [mouse[0] - b.x - b.width / 2, mouse[1] - b.y - b.height / 2];
        const far = Math.hypot(dx, dy) || 1;
        [x, y] = [(dx / far) * Math.min(1, far / 150), (dy / far) * Math.min(1, far / 150)];
      }
      if (m.does === "sway") x += wave(1.4, 0.6);
      const goal: typeof at = { ...EYES, x, y, lean: 0, squash: 0, turn: aim?.current ?? 0 };
      for (const key of Object.keys(goal) as (keyof typeof at)[]) at[key] += (((m as Partial<typeof at>)[key] ?? goal[key]) - at[key]) * ease;

      const voice = name === "Listening" && !calm ? (loud?.current ?? 0) : 0;
      const want = (m.k ?? 0) + voice * 0.7;
      if (calm) k = want;
      else {
        speed += ((want - k) * 190 - speed * 11) * dt; // The tips move like a spring.
        k += speed * dt;
      }
      const hop = m.does === "hop" && !calm ? Math.sin(t * 6) : 0;
      const up = Math.max(0, hop);
      const sq = at.squash + Math.max(0, -hop) * 0.09 - up * 0.05 - voice * 0.05 - (m.does === "sleep" ? wave(1.3, 0.022) : wave(2, 0.009));
      all.setAttribute("transform", `translate(0 ${-up * 20}) rotate(${at.turn}) rotate(${at.lean + at.x * 2.5} 0 110) translate(0 110) scale(${1 + sq} ${1 - sq}) translate(0 -110)`);
      for (const p of skin) p.setAttribute("d", body(k + (m.does === "run" ? wave(18, 0.08) : wave(1.7, 0.05))));
      const level = Math.min(1, Math.abs(at.turn) / 60); // While he is turned, the face stays upright in the middle.
      face.setAttribute("transform", `translate(${10 + at.x * 9 - level * 4} ${-14 + at.y * 7 + at.squash * 60 - level * 6}) rotate(${12 * (1 - level) - at.turn})`);
      look.setAttribute("transform", `translate(${at.x * 11} ${at.y * 7})`);
      blink -= dt;
      if (blink < -0.13) blink = 2.2 + Math.random() * 3.6;
      const open = !calm && blink < 0 ? 0.1 : 1;
      eyes[0].setAttribute("d", eye(-1, at.w, at.h * open, at.cut * open, at.smile * open));
      eyes[1].setAttribute("d", eye(1, at.w2, at.h2 * open, at.cut2 * open, at.smile * open));
      rough.setAttribute("filter", `url(#${id}${calm ? 0 : Math.floor(t * 6) % 3})`); // The drawn line changes a little, as in a cartoon.
    };
    const move = (e: PointerEvent) => {
      mouse = [e.clientX, e.clientY];
      busy = performance.now() + 600;
    };
    wake.current = () => {
      busy = performance.now() + 900;
      if (still.matches) draw(performance.now());
    };
    const change = () => {
      cancelAnimationFrame(id_);
      draw(performance.now());
    };
    draw(performance.now());
    window.addEventListener("pointermove", move, { passive: true });
    still.addEventListener("change", change);
    return () => {
      cancelAnimationFrame(id_);
      window.removeEventListener("pointermove", move);
      still.removeEventListener("change", change);
    };
  }, [id, loud, aim]);

  return (
    <svg ref={svg} aria-hidden="true" viewBox="-105 -122 230 244" className="dc">
      <defs>
        {[4, 11, 23].map((seed, i) => (
          <filter key={seed} id={`${id}${i}`} x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        ))}
        <radialGradient id={`${id}g`}><stop offset="0" stopColor="#5b9bff" stopOpacity=".32" /><stop offset="1" stopColor="#5b9bff" stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}v`}><path d={VISOR} /></clipPath>
      </defs>
      <g data-rough="" filter={`url(#${id}0)`}>
        <g data-all="">
          <path data-skin="" className="dc-side" d={body(0)} />
          <path data-skin="" className="dc-skin" d={body(0)} transform="translate(-5 -6)" />
          <path className="dc-shine" d="M-70 -60L-58 -22" />
          <g data-face="" transform="translate(10 -14) rotate(12)">
            <path className="dc-visor" d={VISOR} />
            <g clipPath={`url(#${id}v)`}>
              <g data-look="">
                {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 26} 0)`}><circle r="36" fill={`url(#${id}g)`} stroke="none" /><path data-eye="" className="dc-eye" d={eye(d, 14, 15, 7, 0)} /></g>)}
              </g>
              <path d="M26 -40L45 -40L25 40L6 40Z" fill="#fff" opacity=".07" stroke="none" />
            </g>
          </g>
        </g>
        {SIGNS[mood]?.map((d, i) => <path key={d} className={`dc-sign is-${mood}`} style={{ animationDelay: `${i * 0.18}s` }} d={d} />)}
      </g>
    </svg>
  );
}
