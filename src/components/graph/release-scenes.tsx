import type { ReactNode } from "react";

/**
 * The paper scenes of "Tagged releases". Each scene has three depths (back, mid, front) inside a 400 x 400 view.
 * `hole(k)` is the opening of paper sheet k: 0 is the deepest sheet, 4 is the nearest.
 * Parts with a `g-cut-*` class move or light up with --o (0 at rest, 1 under the mouse). See graph.css.
 */
export type Scene = { color: string; hole: (k: number) => string; back: ReactNode; mid: ReactNode; front: ReactNode };

const INK = "#eeeae3";
const NIGHT = "#141518";
const GOLD = "#e9b64f";
const LEAF = "#9cc28d";
const ROSE = "#ee7f93";
const ORANGE = "#f0a35e";
const BLUE = "#7db4ff";
const VIOLET = "#c9a6ff";
const TAU = Math.PI * 2;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, t: number) => {
  const q = rgb(b);
  return `rgb(${rgb(a).map((v, i) => Math.round(v + (q[i] - v) * t)).join()})`;
};
export const dark = (c: string, t: number) => mix(c, NIGHT, t);
export const light = (c: string, t: number) => mix(c, "#ffffff", t);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const ring = (f: (a: number) => [number, number]) =>
  range(181)
    .map((i) => f((i / 180) * TAU).map((v) => v.toFixed(1)).join(" "))
    .map((p, i) => (i ? "L" : "M") + p)
    .join("") + "Z";

/* People */

type Look = { x: number; y: number; s?: number; shirt: string; hair?: string; skin?: string };

/** A standing person. y is the floor. `up` raises the left arm, the right arm or both. */
export function Person({ x, y, s = 1, shirt, hair = "#2b211c", skin = "#d9a47c", up = "" }: Look & { up?: "l" | "r" | "lr" | "" }) {
  const arm = (side: -1 | 1, raised: boolean) => (raised ? `M${side * 8} -41L${side * 15} -50L${side * 13} -63` : `M${side * 8} -41L${side * 13} -31L${side * 11} -21`);
  const hand = (side: -1 | 1, raised: boolean) => <circle cx={side * (raised ? 13 : 11)} cy={raised ? -65 : -19} r="2.8" fill={skin} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-8 0V-23H-1V0ZM1 0V-23H8V0Z" fill="#2a2d34" />
      <path d="M-11 0V-3H-1V0ZM1 0V-3H11V0Z" fill={INK} />
      <path d={arm(-1, up.includes("l")) + arm(1, up.includes("r"))} fill="none" stroke={shirt} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {hand(-1, up.includes("l"))}
      {hand(1, up.includes("r"))}
      <path d="M-9 -21V-39Q-9 -46 0 -46Q9 -46 9 -39V-21Z" fill={shirt} />
      <path d="M-4 -46L0 -39L4 -46Z" fill={skin} />
      <circle cy="-54" r="7.4" fill={skin} />
      <path d="M-7.8 -53C-9 -66 9 -66 7.8 -53C6 -58 1 -59 -7.8 -53Z" fill={hair} />
      <path d="M-3 -51Q0 -48.5 3 -51" fill="none" stroke="#5c3a28" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/** A person from behind: head and shoulders. */
function Back({ x, y, s = 1, shirt, hair = "#241c19", cap = false }: Look & { cap?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-17 34V12Q-16 0 -5 -1H5Q16 0 17 12V34Z" fill={shirt} />
      <path d="M-4 -5H4V2Q0 5 -4 2Z" fill="#c08c66" />
      <path d="M-9 -12C-9 -26 9 -26 9 -12C9 -5 5 -2 0 -2C-5 -2 -9 -5 -9 -12Z" fill={hair} />
      <path d="M-15 14Q-14 3 -5 1" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.4" strokeLinecap="round" />
      {cap && <path d="M-16 -22L0 -29L16 -22L0 -15ZM13 -21V-10" fill={NIGHT} stroke={GOLD} strokeWidth="1" />}
    </g>
  );
}

/* 1. Top-2 intern: two equal winners in front of the cohort, with the two websites they shipped. */

function BrowserWindow({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} className="g-cut-drop">
      <rect width="62" height="46" rx="4" fill={INK} />
      <path d="M0 4Q0 0 4 0H58Q62 0 62 4V10H0Z" fill="#2a2d34" />
      <circle cx="6" cy="5" r="1.6" fill={ROSE} />
      <circle cx="11" cy="5" r="1.6" fill={GOLD} />
      <circle cx="16" cy="5" r="1.6" fill={LEAF} />
      <rect x="22" y="3" width="34" height="4" rx="2" fill="#54585f" />
      {children}
    </g>
  );
}

const leaf = (x: number, y: number, r: number, s = 1) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
export const LEAF_PATH = "M0 0C-7 -6 -6 -16 0 -22C6 -16 7 -6 0 0Z";

const O = ORANGE;
const topTwo: Scene = {
  color: O,
  hole: (k) => {
    const w = 126 + k * 17;
    const t = 66 - k * 17;
    return `M${200 - w} 420V${t + 118}C${200 - w} ${t + 34} ${200 - w * 0.55} ${t} 200 ${t}C${200 + w * 0.55} ${t} ${200 + w} ${t + 34} ${200 + w} ${t + 118}V420Z`;
  },
  back: (
    <>
      <rect width="400" height="420" fill={dark(O, 0.06)} />
      <circle cx="200" cy="186" r="74" fill={light(O, 0.62)} />
      <circle cx="200" cy="186" r="96" fill={light(O, 0.62)} opacity=".35" />
      <g stroke={light(O, 0.75)} strokeWidth="5" opacity=".5">
        {range(24).map((i) => {
          const a = (i / 24) * TAU;
          return <path key={i} d={`M${(200 + Math.cos(a) * 108).toFixed(1)} ${(186 + Math.sin(a) * 108).toFixed(1)}L${(200 + Math.cos(a) * (i % 2 ? 128 : 150)).toFixed(1)} ${(186 + Math.sin(a) * (i % 2 ? 128 : 150)).toFixed(1)}`} />;
        })}
      </g>
      <path d="M40 262Q90 214 140 246T236 232T360 250V420H40Z" fill={dark(O, 0.14)} />
      <path d="M40 286Q110 246 178 274T360 268V420H40Z" fill={dark(O, 0.32)} />
      {[84, 98, 306, 320].map((x, i) => (
        <g key={x} transform={`translate(${x} ${278 + (i % 2) * 6})`}>
          <path d="M0 4V-10" stroke={dark(O, 0.7)} strokeWidth="2.4" />
          <path d="M0 -36L11 -8H-11Z" fill={dark(LEAF, 0.3)} />
          <path d="M0 -28L7 -10H0Z" fill={LEAF} />
        </g>
      ))}
    </>
  ),
  mid: (
    <>
      {[["M66 128Q130 168 200 122", 7, -1], ["M200 122Q270 168 334 128", 7, 1]].map(([d], j) => (
        <g key={j}>
          <path d={d as string} fill="none" stroke={dark(O, 0.72)} strokeWidth="1.6" />
          {range(6).map((i) => {
            const t = (i + 0.7) / 6.4;
            const [x0, x1, x2, y0, y2] = j ? [200, 270, 334, 122, 128] : [66, 130, 200, 128, 122];
            const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * x1 + t * t * x2;
            const y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * 168 + t * t * y2;
            return <path key={i} d={`M${(x - 6).toFixed(1)} ${y.toFixed(1)}H${(x + 6).toFixed(1)}L${x.toFixed(1)} ${(y + 13).toFixed(1)}Z`} fill={[INK, ROSE, BLUE, GOLD, LEAF, VIOLET][(i + j) % 6]} />;
          })}
        </g>
      ))}
      <BrowserWindow x={84} y={172}>
        <rect x="5" y="15" width="24" height="26" rx="2" fill={LEAF} />
        <path d={LEAF_PATH} transform={leaf(17, 38, 0, 0.9)} fill="#2f5a34" />
        <path d="M34 18H56M34 24H52M34 30H56" stroke="#54585f" strokeWidth="2.4" />
        <rect x="34" y="35" width="14" height="6" rx="3" fill={O} />
      </BrowserWindow>
      <BrowserWindow x={254} y={172}>
        <rect x="5" y="14" width="52" height="13" rx="2" fill={BLUE} />
        <path d="M5 27L18 18L28 25L38 16L57 27Z" fill="#33588d" />
        {[5, 23, 41].map((x) => (
          <rect key={x} x={x} y="31" width="15" height="10" rx="1.5" fill="#cfc9be" />
        ))}
      </BrowserWindow>
      <g className="g-cut-drop">
        <path d="M112 352L124 316H276L288 352Z" fill={dark(O, 0.5)} />
        <path d="M124 316H276V322H124Z" fill={light(O, 0.2)} />
        <rect x="142" y="272" width="116" height="46" fill={dark(O, 0.18)} />
        <path d="M138 268H262V276H138Z" fill={light(O, 0.42)} />
        <text x="200" y="306" textAnchor="middle" fontFamily="var(--g-display)" fontWeight="700" fontSize="24" fill={NIGHT}>
          Top 2
        </text>
        {[-1, 1].map((d) =>
          range(5).map((i) => (
            <path key={`${d}${i}`} d={LEAF_PATH} transform={leaf(200 + d * (42 + Math.sin(i * 0.75) * 7), 313 - i * 7, d * (62 - i * 20), 0.48)} fill={GOLD} />
          )),
        )}
      </g>
      <Person x={174} y={268} s={1.12} shirt={BLUE} up="lr" />
      <Person x={226} y={268} s={1.12} shirt={VIOLET} hair="#3a2a20" skin="#c98f68" up="lr" />
      <g transform="translate(200 206)" className="g-cut-drop">
        <path d="M-13 -30H13V-20C13 -8 6 -3 0 -3C-6 -3 -13 -8 -13 -20Z" fill={GOLD} />
        <path d="M-13 -27C-24 -28 -22 -12 -10 -12M13 -27C24 -28 22 -12 10 -12" fill="none" stroke={GOLD} strokeWidth="3" />
        <path d="M-3 -4H3V6H-3ZM-10 6H10V12H-10Z" fill="#b98a2f" />
        <path d="M-8 -27V-19C-8 -13 -6 -10 -4 -8" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M0 -25L2 -20L7 -20L3 -16.500L4.5 -12L0 -14.800L-4.5 -12L-3 -16.500L-7 -20L-2 -20Z" fill="#fff3d0" />
      </g>
    </>
  ),
  front: (
    <>
      <g className="g-cut-confetti">
        {range(34).map((i) => (
          <rect key={i} x={76 + ((i * 47) % 248)} y={72 + ((i * 71) % 160)} width={i % 3 ? 5 : 3} height={i % 2 ? 3 : 7} rx="1" transform={`rotate(${(i * 53) % 180} ${78 + ((i * 47) % 248)} ${74 + ((i * 71) % 160)})`} fill={[INK, ROSE, BLUE, GOLD, LEAF, VIOLET][i % 6]} />
        ))}
      </g>
      {range(7).map((i) => (
        <Back key={i} x={78 + i * 41} y={354 + (i % 2) * 5} s={0.92} shirt={[dark(BLUE, 0.45), dark(O, 0.55), dark(VIOLET, 0.5), dark(LEAF, 0.5)][i % 4]} cap={i % 3 === 1} />
      ))}
      {range(8).map((i) => (
        <Back key={i} x={58 + i * 41} y={380 - (i % 2) * 4} s={1.08} shirt={[dark(O, 0.72), dark(BLUE, 0.68), dark(LEAF, 0.7), dark(VIOLET, 0.7)][i % 4]} hair={i % 3 ? "#1b1513" : "#3a281e"} />
      ))}
      <path d="M137 372L128 346M264 372L273 344" stroke="#c08c66" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
};

/* 2. BharatCode: Parakh. One idea, four agents that plan it, a Critic that checks it, and the founder at a laptop. */

const B = BLUE;

export function Robot({ x, y, color, children, flip = 1 }: { x: number; y: number; color: string; children: ReactNode; flip?: 1 | -1 }) {
  return (
    <g transform={`translate(${x} ${y})`} className="g-cut-drop">
      <path d={`M${flip * 15} 4L${flip * 25} -4L${flip * 31} -12`} fill="none" stroke={dark(color, 0.3)} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={flip * 32} cy="-14" r="3.4" fill={INK} />
      <path d={`M${flip * -15} 4L${flip * -21} 14`} stroke={dark(color, 0.3)} strokeWidth="4" strokeLinecap="round" />
      <path d="M0 -36V-44" stroke={INK} strokeWidth="2" />
      <circle cy="-46" r="3" fill={GOLD} />
      <rect x="-17" y="-37" width="34" height="27" rx="8" fill={color} />
      <path d="M-20 -28V-19M20 -28V-19" stroke={dark(color, 0.35)} strokeWidth="4" strokeLinecap="round" />
      <rect x="-12.5" y="-32" width="25" height="16" rx="6" fill={NIGHT} />
      <circle cx="-5" cy="-25" r="2.6" fill={light(color, 0.6)} />
      <circle cx="5" cy="-25" r="2.6" fill={light(color, 0.6)} />
      <path d="M-3 -19.500Q0 -17.5 3 -19.5" fill="none" stroke={light(color, 0.6)} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M-15 -4Q-15 -8 -11 -8H11Q15 -8 15 -4V16Q15 22 9 22H-9Q-15 22 -15 16Z" fill={dark(color, 0.2)} />
      <rect x="-10" y="-4" width="20" height="20" rx="4" fill={INK} />
      <g transform="translate(0 6)">{children}</g>
      <path d="M-8 22V29M8 22V29" stroke={dark(color, 0.45)} strokeWidth="5" />
      <path d="M-14 31H-3M3 31H14" stroke={NIGHT} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

const parakh: Scene = {
  color: B,
  hole: (k) => ring((a) => {
    const n = 14 + (k % 2) * 4;
    const r = (131 + k * 18) * (1 + 0.06 * Math.abs(Math.sin((a * n) / 2)) - 0.02);
    return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r];
  }),
  back: (
    <>
      <rect width="400" height="400" fill={dark(B, 0.34)} />
      <circle cx="200" cy="176" r="118" fill={dark(B, 0.12)} />
      <circle cx="200" cy="176" r="84" fill={light(B, 0.2)} />
      <circle className="g-cut-glow" cx="200" cy="176" r="60" fill="#fff0c4" />
      <g fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="1 6" strokeLinecap="round">
        <circle cx="200" cy="176" r="102" />
        <circle cx="200" cy="176" r="132" />
      </g>
      <g fill="none" stroke={light(B, 0.55)} strokeWidth="2">
        <path d="M168 160H142V134H122M168 196H146V226H122M232 160H258V134H278M232 196H254V226H278" />
      </g>
      <g fill={GOLD}>
        {[[142, 134], [146, 226], [258, 134], [254, 226]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
      <g stroke={GOLD} strokeWidth="4" strokeLinecap="round">
        {range(12).map((i) => {
          const a = (i / 12) * TAU + 0.13;
          return <path key={i} d={`M${(200 + Math.cos(a) * 51).toFixed(1)} ${(172 + Math.sin(a) * 51).toFixed(1)}L${(200 + Math.cos(a) * 62).toFixed(1)} ${(172 + Math.sin(a) * 62).toFixed(1)}`} />;
        })}
      </g>
    </>
  ),
  mid: (
    <>
      <g className="g-cut-drop">
        <path d="M200 130C176 130 160 147 160 169C160 187 174 194 179 210H221C226 194 240 187 240 169C240 147 224 130 200 130Z" fill="#ffe7a6" />
        <path d="M200 130C176 130 160 147 160 169C160 187 174 194 179 210H188C184 192 172 186 172 168C172 150 182 136 200 130Z" fill="#fff8e0" />
        <path d="M190 210V184L182 172L191 176L200 168L209 176L218 172L210 184V210" fill="none" stroke="#c98a2b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M180 210H220V216H180ZM182 218H218V224H182ZM185 226H215V231H185Z" fill="#6c7280" />
        <path d="M191 233H209Q207 239 200 239Q193 239 191 233Z" fill={NIGHT} />
      </g>
      <Robot x={115} y={150} color={ORANGE}>
        <g fill="none" stroke={dark(ORANGE, 0.25)} strokeWidth="1.8">
          <circle r="7" />
          <circle r="3" fill={ROSE} stroke="none" />
          <path d="M0 0L8 -8" stroke={NIGHT} />
        </g>
      </Robot>
      <Robot x={285} y={150} color={LEAF} flip={-1}>
        <path d="M0 8V-2" stroke="#2f5a34" strokeWidth="2.2" />
        <path d="M0 0C-8 0 -8 -7 -8 -7C-1 -8 0 -3 0 0ZM0 -2C7 -2 8 -9 8 -9C1 -9 0 -5 0 -2Z" fill="#4c8a50" />
      </Robot>
      <Robot x={115} y={236} color={VIOLET}>
        <path d="M-7 7L2 -2" stroke="#54585f" strokeWidth="4" strokeLinecap="round" />
        <path d="M1 -6A5 5 0 1 0 7 1L3.5 0.500L1.8 -2Z" fill="#54585f" />
      </Robot>
      <Robot x={285} y={236} color="#8fd0e6" flip={-1}>
        <path d="M-7 7V1H-3V7ZM-1.5 7V-3H2.500V7ZM4 7V-7H8V7Z" fill="#2c6f8c" />
      </Robot>
      <g className="g-cut-critic">
        <g transform="translate(200 106)" className="g-cut-drop">
          <rect x="-19" y="-24" width="38" height="29" rx="9" fill={ROSE} />
          <path d="M-23 -14V-5M23 -14V-5" stroke={dark(ROSE, 0.35)} strokeWidth="4" strokeLinecap="round" />
          <rect x="-14" y="-19" width="28" height="18" rx="6" fill={NIGHT} />
          <path d="M-9 -14L-3 -11.500M9 -14L3 -11.5" stroke={ROSE} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-5.5" cy="-8" r="2.7" fill={INK} />
          <circle cx="5.5" cy="-8" r="2.7" fill={INK} />
          <path d="M-12 6H12L16 22H-16Z" fill={dark(ROSE, 0.22)} />
          <path d="M-4 6L0 14L4 6Z" fill={INK} />
          <path d="M14 11L30 4" stroke={dark(ROSE, 0.3)} strokeWidth="5" strokeLinecap="round" />
          <path d="M31 6L38 16" stroke="#8a5a2c" strokeWidth="5" strokeLinecap="round" />
          <circle cx="27" cy="-6" r="13" fill="#d7ecff" fillOpacity=".55" stroke={GOLD} strokeWidth="4" />
          <path d="M20 -9Q23 -14 28 -14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </>
  ),
  front: (
    <>
      <path d="M40 300H360V420H40Z" fill="#5a4030" />
      <path d="M40 300H360V307H40Z" fill="#8a6446" />
      <path d="M60 322H340M80 340H320" stroke="#4a3427" strokeWidth="2" />
      <g className="g-cut-drop">
        <rect x="146" y="238" width="108" height="64" rx="5" fill="#2a2d34" />
        <rect x="151" y="243" width="98" height="54" rx="2" fill={INK} />
        <rect x="151" y="243" width="98" height="10" fill={dark(B, 0.35)} />
        <text x="156" y="251" fontFamily="var(--g-display)" fontWeight="700" fontSize="8" fill={INK}>
          Parakh
        </text>
        {[262, 273, 284].map((y, i) => (
          <g key={y}>
            <rect x="156" y={y - 4} width="7" height="7" rx="1.5" fill={i < 2 ? LEAF : "#cfc9be"} />
            {i < 2 && <path d={`M157.5 ${y - 0.5}L159 ${y + 1}L162 ${y - 2.5}`} fill="none" stroke="#1f4023" strokeWidth="1.3" />}
            <path d={`M167 ${y}H${[192, 186, 190][i]}`} stroke="#8f8a82" strokeWidth="2.4" />
          </g>
        ))}
        <path d="M203 292V282H210V292ZM214 292V275H221V292ZM225 292V268H232V292ZM236 292V260H243V292Z" fill={dark(B, 0.15)} />
        <path d="M206 276L217 269L228 262L240 256" fill="none" stroke={ORANGE} strokeWidth="2" />
      </g>
      <g className="g-cut-drop">
        <path d="M276 302V284H292V302Z" fill={ORANGE} />
        <path d="M292 288Q300 288 299 293T292 298" fill="none" stroke={ORANGE} strokeWidth="3" />
        <path d="M281 279Q278 275 281 271M287 279Q284 275 287 271" fill="none" stroke={INK} strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M100 302L104 292H132L128 302Z" fill={VIOLET} />
        <path d="M102 292L106 283H132L128 292Z" fill={GOLD} />
      </g>
      <Back x={200} y={316} s={1.35} shirt={dark(ORANGE, 0.28)} />
      <path d="M187 300C186 279 214 279 213 300" fill="none" stroke={NIGHT} strokeWidth="4" />
      <path d="M184 296H190V308H184ZM210 296H216V308H210Z" fill={ROSE} />
    </>
  ),
};

/* 3. Smart India Hackathon: APIx. The airfare index of six Indian routes, on a board in an airport. */

const ROUTES = [["DEL", "BOM", 46], ["DEL", "CCU", 41], ["BOM", "BLR", 37], ["DEL", "BLR", 34], ["MAA", "DEL", 26], ["BLR", "HYD", 15]] as const;

export const cloud = (x: number, y: number, s: number, fill: string, o = 1) => (
  <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`} d="M-30 10C-42 10 -42 -6 -29 -7C-28 -21 -9 -24 -4 -13C6 -21 20 -14 19 -4C32 -6 35 10 23 10Z" fill={fill} opacity={o} />
);

const apix: Scene = {
  color: B,
  hole: (k) => ring((a) => {
    const r = 1 + 0.085 * Math.abs(Math.sin(a * 4.5 + k * 1.1)) + 0.03 * Math.sin(a * 2 + k * 2);
    return [200 + Math.cos(a) * r * (136 + k * 16), 200 + Math.sin(a) * r * (133 + k * 16)];
  }),
  back: (
    <>
      <defs>
        <linearGradient id="cut-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".15" stopColor={dark(B, 0.2)} />
          <stop offset=".45" stopColor={light(B, 0.35)} />
          <stop offset=".62" stopColor="#ffd9a8" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#cut-sky)" />
      <circle cx="118" cy="196" r="24" fill="#fff0cf" />
      <circle cx="118" cy="196" r="35" fill="#fff0cf" opacity=".35" />
      {cloud(248, 106, 0.8, "#fff", 0.75)}
      {cloud(106, 132, 0.6, "#fff", 0.6)}
      {cloud(312, 158, 0.7, "#fff", 0.6)}
      <path d="M40 214L82 186L112 206L150 178L196 210L236 188L280 212L330 184L360 204V300H40Z" fill={dark(B, 0.3)} />
      <path d="M40 226Q120 206 200 220T360 214V320H40Z" fill={dark(B, 0.5)} />
      <g>
        <path d="M288 226L292 148H308L312 226Z" fill={INK} />
        <path d="M292 160H308M291 176H309M290 192H310M289 208H311" stroke="#b9b3a8" strokeWidth="2" />
        <path d="M280 148L275 128H325L320 148Z" fill="#33588d" />
        <path d="M284 145L281 131M293 145L292 131M302 145V131M311 145L312 131" stroke={INK} strokeWidth="1.6" />
        <path d="M273 122H327V128H273ZM284 115H316V122H284Z" fill={ORANGE} />
        <path d="M300 115V98M294 104H306" stroke={INK} strokeWidth="2" />
        <circle cx="300" cy="97" r="2.6" fill={ROSE} />
      </g>
      <path d="M40 252H360V420H40Z" fill="#30343c" />
    </>
  ),
  mid: (
    <>
      <path d="M72 206Q110 190 138 158" fill="none" stroke="#fff" strokeWidth="2.4" strokeDasharray="1 7" strokeLinecap="round" />
      <g className="g-cut-plane">
        <g transform="translate(180 138) rotate(-16)" className="g-cut-drop">
          <path d="M-20 -4L-38 -26H-28L2 -6Z" fill="#b9b3a8" />
          <path d="M-54 -5L-68 -30H-55L-36 -8Z" fill={ORANGE} />
          <path d="M-60 -16H-49M-57 -22H-52" stroke={INK} strokeWidth="1.6" />
          <path d="M-60 -4C-52 -11 -30 -12 -6 -12H36C50 -12 60 -4 62 1C58 7 48 9 34 9H-24C-42 8 -54 2 -60 -4Z" fill="#fbf8f2" />
          <path d="M-49 2C-40 7 -30 9 -24 9H34C48 9 58 7 62 1Z" fill="#cfc9be" />
          <path d="M-56 -1H60L62 1L59 4H-46Z" fill={dark(B, 0.2)} />
          <g fill="#33588d">
            {range(13).map((i) => (
              <rect key={i} x={-34 + i * 5.6} y="-8" width="3" height="4.2" rx="1.4" />
            ))}
            <path d="M46 -8H52L57 -3H46Z" />
          </g>
          <path d="M40 -9V4H35V-9Z" fill="none" stroke="#8f8a82" strokeWidth=".9" />
          <path d="M-52 -3L-70 5H-60L-40 1Z" fill="#a8a297" />
          <path d="M12 3L-24 32H-12L28 4Z" fill={INK} stroke="#a8a297" strokeWidth="1" />
          <path d="M-24 32L-31 25L-26 24L-15 25Z" fill={ORANGE} />
          <rect x="-2" y="14" width="20" height="9" rx="4.5" fill={ORANGE} />
          <path d="M18 14.500Q14 18.5 18 22.5" fill="none" stroke={NIGHT} strokeWidth="2" />
        </g>
      </g>
      <g className="g-cut-drop" transform="translate(20 20) scale(.9)">
        <path d="M116 286V330H122V286ZM278 286V330H284V286Z" fill="#54585f" />
        <rect x="84" y="194" width="232" height="98" rx="6" fill="#0d0e10" stroke="#54585f" strokeWidth="3" />
        <path d="M86 200Q86 196 90 196H310Q314 196 314 200V214H86Z" fill={GOLD} />
        <path d="M94 205L103 201L101 205L103 209Z" fill={NIGHT} />
        <text x="108" y="209" fontFamily="var(--g-display)" fontWeight="700" fontSize="11" fill={NIGHT}>
          APIx airfare index
        </text>
        <path d="M94 226H186M94 242H186M94 258H186M94 274H186" stroke="#2b2e33" strokeWidth="1" />
        <path d="M96 268L108 263L119 266L131 254L143 257L154 244L165 247L176 232L184 235V282H96Z" fill={GOLD} opacity=".22" />
        <path d="M96 268L108 263L119 266L131 254L143 257L154 244L165 247L176 232L184 235" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinejoin="round" />
        {[[108, 263], [131, 254], [154, 244], [176, 232]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.8" fill="#0d0e10" stroke={GOLD} strokeWidth="1.6" />
        ))}
        {ROUTES.map(([a, b, w], i) => (
          <g key={a + b} transform={`translate(196 ${226 + i * 11})`}>
            <text fontFamily="var(--g-mono)" fontSize="8" fontWeight="600" fill={INK}>
              {a}
            </text>
            <path d="M20 -3H27M25 -5L27.5 -3L25 -1" fill="none" stroke="#8f8a82" strokeWidth="1" />
            <text x="31" fontFamily="var(--g-mono)" fontSize="8" fontWeight="600" fill={INK}>
              {b}
            </text>
            <rect x="56" y="-6" width={w} height="6" rx="1" fill={i === 5 ? LEAF : i < 2 ? ROSE : ORANGE} />
          </g>
        ))}
      </g>
    </>
  ),
  front: (
    <>
      {[BLUE, VIOLET, ORANGE, LEAF, ROSE, GOLD].map((c, i) => (
        <Back key={c} x={111 + i * 36} y={302 + (i % 2) * 5} s={0.95} shirt={dark(c, 0.32)} hair={["#241c19", "#3a281e", "#1b1513"][i % 3]} />
      ))}
      {[129, 273].map((x) => (
        <g key={x} transform={`translate(${x} 306)`} className="g-cut-drop">
          <path d="M-5 -2V-14H5V-2" fill="none" stroke="#b9b3a8" strokeWidth="2" />
          <rect x="-11" y="-2" width="22" height="30" rx="3" fill={x < 200 ? GOLD : dark(B, 0.1)} />
          <path d="M-5 2V24M0 2V24M5 2V24" stroke="#000" strokeOpacity=".22" strokeWidth="1.6" />
        </g>
      ))}
    </>
  ),
};

/* 4. Unstop: the stage of the two flagship events, System Crash (system design) and Carlsen Checkmate (chess). */

const V = VIOLET;
const KING = "M-15 0V-6H15V0ZM-12 -8H12L8 -14C5 -24 5 -34 6 -42H-6C-5 -34 -5 -24 -8 -14ZM-9 -44H9V-48H-9ZM-8 -50L-11 -64Q0 -72 11 -64L8 -50ZM-2 -69V-74H-6V-78H-2V-83H2V-78H6V-74H2V-69Z";
const PAWN = "M-10 0V-5H10V0ZM-8 -7H8C4 -12 3 -18 4 -23H-4C-3 -18 -4 -12 -8 -7ZM0 -23A7 7 0 1 0 0 -37A7 7 0 1 0 0 -23Z";

const unstop: Scene = {
  color: V,
  hole: (k) => {
    const w = 132 + k * 16;
    const t = 72 - k * 16;
    const b = 334 + k * 14;
    return `M${200 - w} ${b}C${200 - w + 12} ${b - 80} ${200 - w - 8} ${t + 130} ${200 - w * 0.8} ${t + 34}Q${200 - w * 0.4} ${t + 44} 200 ${t}Q${200 + w * 0.4} ${t + 44} ${200 + w * 0.8} ${t + 34}C${200 + w + 8} ${t + 130} ${200 + w - 12} ${b - 80} ${200 + w} ${b}Z`;
  },
  back: (
    <>
      <rect width="400" height="400" fill={dark(V, 0.5)} />
      {range(14).map((i) => (
        <path key={i} d={`M${60 + i * 20} 60H${70 + i * 20}V290H${60 + i * 20}Z`} fill={dark(V, 0.42)} />
      ))}
      <g className="g-cut-beams">
        {[[110, 150], [155, 178], [200, 200], [245, 222], [290, 250]].map(([x, t], i) => (
          <path key={x} d={`M${x - 5} 118L${t - 36} 290H${t + 36}L${x + 5} 118Z`} fill={[ROSE, INK, GOLD, INK, BLUE][i]} opacity=".26" />
        ))}
      </g>
      <g stroke="#17181b" strokeWidth="2.4" fill="none">
        <path d="M66 96H334M66 108H334" />
        <path d={range(22).map((i) => `M${68 + i * 12} ${i % 2 ? 96 : 108}L${80 + i * 12} ${i % 2 ? 108 : 96}`).join("")} strokeWidth="1.5" />
      </g>
      {[110, 155, 200, 245, 290].map((x, i) => (
        <g key={x} transform={`translate(${x} 108) rotate(${[-14, -8, 0, 8, 14][i]})`}>
          <path d="M-6 2H6L9 14H-9Z" fill="#17181b" />
          <ellipse cy="14" rx="9" ry="3" fill={[ROSE, "#fff", GOLD, "#fff", BLUE][i]} />
        </g>
      ))}
    </>
  ),
  mid: (
    <>
      <g className="g-cut-drop">
        <rect x="136" y="132" width="128" height="72" rx="4" fill="#0d0e10" stroke={light(V, 0.4)} strokeWidth="3" />
        <text x="200" y="157" textAnchor="middle" fontFamily="var(--g-display)" fontWeight="500" fontSize="13" fill={INK}>
          Powered by
        </text>
        <text x="200" y="185" textAnchor="middle" fontFamily="var(--g-display)" fontWeight="700" fontSize="28" fill={V}>
          Unstop
        </text>
        <path d="M150 193H250" stroke={V} strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 5" />
      </g>
      <path d="M50 268H350L372 420H28Z" fill={dark(V, 0.36)} />
      <path d="M50 268H350L351 274H49Z" fill={light(V, 0.25)} />
      <path d="M48 284H352M45 296H355M130 268L108 330M200 268V330M270 268L292 330" stroke={dark(V, 0.55)} strokeWidth="1.5" />

      <g transform="translate(106 270)" className="g-cut-drop">
        <rect x="-20" y="-82" width="40" height="82" rx="3" fill="#23262c" />
        {range(5).map((i) => (
          <g key={i} transform={`translate(0 ${-76 + i * 15})`}>
            <rect x="-16" width="32" height="11" rx="1.5" fill={i === 2 ? dark(ROSE, 0.35) : "#3a3e44"} />
            <circle cx="-11" cy="5.5" r="1.8" fill={i === 2 ? ROSE : LEAF} />
            <circle cx="-6" cy="5.5" r="1.8" fill={i === 2 ? ROSE : GOLD} />
            <path d="M0 3.500H12M0 7.500H12" stroke="#17181b" strokeWidth="1.6" />
          </g>
        ))}
        <path d="M20 -58H31V-40M20 -18H30" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M0 -112L15 -86H-15Z" fill={GOLD} stroke={GOLD} strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 -105V-96" stroke={NIGHT} strokeWidth="3.4" strokeLinecap="round" />
        <circle cy="-90.5" r="2" fill={NIGHT} />
      </g>

      <g transform="translate(288 270)" className="g-cut-drop">
        <path d="M-38 0H34L40 10H-44Z" fill={INK} />
        {range(8).map((i) => (
          <path key={i} d={`M${-38 + i * 9} 0H${-29 + i * 9}L${-33.5 + i * 10.5} 10H${-44 + i * 10.5}Z`} fill={i % 2 ? INK : "#23262c"} />
        ))}
        <path d={KING} transform="translate(4 0) scale(1.08)" fill={GOLD} />
        <path d="M-1 -14C1 -24 1 -34 0 -44" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" transform="translate(1 0)" />
        <path d={PAWN} transform="translate(-24 0) scale(.95)" fill={INK} />
        <path d={PAWN} transform="translate(27 0) scale(.8)" fill="#23262c" />
      </g>

      <Person x={196} y={284} s={0.98} shirt={ORANGE} up="l" />
      <g transform="translate(212 288)" className="g-cut-drop">
        <path d="M-12 -38H14L11 -32H-9Z" fill="#a07048" />
        <path d="M-8 -32H10L8 0H-6Z" fill="#7b5334" />
        <circle cx="1" cy="-18" r="5" fill={V} />
        <path d="M-6 -38Q-10 -48 -6 -52" fill="none" stroke="#17181b" strokeWidth="1.8" />
        <circle cx="-6" cy="-53" r="3" fill="#17181b" />
      </g>
      <g fill="#fff0c4">
        {range(13).map((i) => (
          <circle key={i} cx={68 + i * 22} cy="304" r="2.6" />
        ))}
      </g>
    </>
  ),
  front: (
    <>
      {range(8).map((i) => (
        <Back key={i} x={64 + i * 39} y={314 + (i % 2) * 3} s={0.74} shirt={dark([V, BLUE, ORANGE, ROSE][i % 4], 0.62)} hair={i % 3 ? "#1b1513" : "#33241c"} />
      ))}
      {range(8).map((i) => (
        <Back key={i} x={84 + i * 39} y={334 - (i % 2) * 3} s={0.95} shirt={dark([BLUE, V, ROSE, LEAF][i % 4], 0.76)} hair="#14100f" />
      ))}
    </>
  ),
};

/** The key is the tag of the release in home.ts. */
export const SCENES: Record<string, Scene> = {
  "top-2-intern": topTwo,
  "bharatcode-2026": parakh,
  "sih-2026": apix,
  "unstop-sponsor": unstop,
};
