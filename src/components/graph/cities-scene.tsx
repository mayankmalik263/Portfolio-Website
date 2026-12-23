import type { ReactNode } from "react";
import { FACTS } from "@/data/home";
import type { PaperLayer } from "./PaperStage";
import {
  BLUE,
  GOLD,
  INK,
  Label,
  LEAF,
  NIGHT,
  ORANGE,
  ROSE,
  STEEL,
  T,
  TEAL,
  Tree,
  VIOLET,
  WOOD,
} from "./paper-parts";
import { cloud, dark, light, Person, range } from "./release-scenes";

/**
 * "Dehradun, with a team in Dubai" in a 1240 x 620 view: the hills and the campus at the left, the office at the right.
 * Between them a ropeway carries the tools, one cabin for each line of FACTS, and a dhow carries the certificates.
 */
const fact = (k: string) => FACTS.find((f) => f.k === k)!.v.split(", ");

const A = [318, 118];
const B = [946, 118];
const rope = (x: number) => {
  const t = (x - A[0]) / (B[0] - A[0]);
  return 118 + 4 * 34 * t * (1 - t);
};

/** One cabin with a crate for each tool. */
const Cabin = ({ k, x, c }: { k: string; x: number; c: string }) => {
  const W = 134;
  const rows: { n: string; x: number; w: number }[][] = [[]];
  let at = 0;
  for (const n of fact(k)) {
    const w = Math.max(22, n.length * 6.7 + 12);
    if (at + w > W - 14) {
      rows.push([]);
      at = 0;
    }
    rows[rows.length - 1].push({ n, x: at, w });
    at += w + 4;
  }
  const H = 34 + rows.length * 23;
  const y = rope(x) + 30;
  return (
    <g data-key={k} className="g-paper-obj">
      <path
        d={`M${x} ${rope(x)}V${y - 8}M${x} ${y - 10}L${x - 40} ${y + 2}M${x} ${y - 10}L${x + 40} ${y + 2}`}
        stroke="#2a2d34"
        strokeWidth="4"
        fill="none"
      />
      <path
        d={`M${x - 15} ${rope(x) - 5}H${x + 15}V${rope(x) + 5}H${x - 15}Z`}
        fill="#2a2d34"
      />
      <circle cx={x - 9} cy={rope(x) - 2} r="5" fill={STEEL} />
      <circle cx={x + 9} cy={rope(x) - 2} r="5" fill={STEEL} />
      <path
        d={`M${x - W / 2 - 3} ${y + 6}Q${x - W / 2} ${y - 3} ${x - W / 2 + 12} ${y - 3}H${x + W / 2 - 12}Q${x + W / 2} ${y - 3} ${x + W / 2 + 3} ${y + 6}Z`}
        fill={dark(c, 0.35)}
      />
      <rect x={x - W / 2} y={y + 4} width={W} height={H} rx="10" fill={c} />
      <rect
        x={x - W / 2 + 4}
        y={y + 25}
        width={W - 8}
        height={H - 26}
        rx="7"
        fill={dark(c, 0.76)}
      />
      <T x={x} y={y + 19.5} s={13.5} mid>
        {k}
      </T>
      {rows.map((r, i) => {
        const last = r[r.length - 1];
        const pad = (W - last.x - last.w) / 2;
        return r.map((b) => (
          <g
            key={b.n}
            transform={`translate(${x - W / 2 + pad + b.x} ${y + 30 + i * 23})`}
          >
            <rect
              width={b.w}
              height="19"
              rx="3"
              fill={i % 2 ? "#f4e6c9" : "#fffaf0"}
            />
            <path
              d={`M0 15.5H${b.w}V16Q${b.w} 19 ${b.w - 3} 19H3Q0 19 0 16Z`}
              fill={light(c, 0.2)}
            />
            <T x={b.w / 2} y={12.6} s={11.2} mid>
              {b.n}
            </T>
          </g>
        ));
      })}
      <path
        d={`M${x - 46} ${y + H + 4}V${y + H + 11}M${x + 46} ${y + H + 4}V${y + H + 11}M${x - 56} ${y + H + 11}H${x + 56}`}
        stroke={dark(c, 0.4)}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
};

const Pylon = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path
      d={`M${x - 7} 122L${x - 20} ${y}M${x + 7} 122L${x + 20} ${y}`}
      stroke="#54585f"
      strokeWidth="6"
    />
    <path
      d={range(9)
        .map((i) => {
          const a = (i / 9) * (y - 122);
          const b = ((i + 1) / 9) * (y - 122);
          const w = (d: number) => 7 + (d / (y - 122)) * 13;
          return `M${x - w(a)} ${122 + a}L${x + w(b)} ${122 + b}M${x + w(a)} ${122 + a}L${x - w(b)} ${122 + b}`;
        })
        .join("")}
      stroke="#777c85"
      strokeWidth="2"
    />
    <path d={`M${x - 26} 122H${x + 26}V113H${x - 26}Z`} fill="#a83a52" />
    <circle cx={x - 16} cy="112" r="6" fill={STEEL} />
    <circle cx={x + 16} cy="112" r="6" fill={STEEL} />
  </g>
);

const House = ({
  x,
  y,
  c,
  r,
  s = 1,
}: {
  x: number;
  y: number;
  c: string;
  r: string;
  s?: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0V-18H26V0Z" fill={c} />
    <path d="M-3 -18L6 -28H20L29 -18Z" fill={r} />
    <path d="M4 -13h6v6h-6ZM15 -13h6v6h-6Z" fill="#ffe39a" />
  </g>
);

const Palm = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0Q8 -50 2 -92" stroke="#7b5334" strokeWidth="8" fill="none" />
    <path
      d={range(6)
        .map((i) => `M${1 + i * 0.6} ${-12 - i * 13}h8`)
        .join("")}
      stroke="#5b3a26"
      strokeWidth="2"
    />
    <path
      d="M2 -92Q-24 -110 -40 -84M2 -92Q-18 -126 -42 -114M2 -92Q8 -128 32 -122M2 -92Q32 -108 46 -80M2 -92Q22 -90 30 -64M2 -92Q-14 -86 -20 -64"
      stroke="#4f8a4a"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="-3" cy="-86" r="4" fill="#a85f28" />
    <circle cx="6" cy="-85" r="4" fill="#c07a3a" />
  </g>
);

const Frame = ({
  x,
  y,
  a,
  b,
  c,
}: {
  x: number;
  y: number;
  a: string;
  b: string;
  c: string;
}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M14 -10V2M78 -10V2" stroke={WOOD} strokeWidth="2" />
    <rect width="92" height="64" rx="3" fill={WOOD} />
    <rect x="5" y="5" width="82" height="54" fill="#fffaf0" />
    <path d="M5 5H87V11H5Z" fill={c} />
    <T x={46} y={25} s={10.4} mid>
      {a}
    </T>
    <T x={46} y={37} s={10.4} mid>
      {b}
    </T>
    <path d="M12 46H56M12 52H44" stroke="#c9c1b0" strokeWidth="2.4" />
    <path d="M70 52L67 62L72 59L77 62L74 52Z" fill={dark(c, 0.3)} />
    <circle cx="72" cy="49" r="6.5" fill={c} />
    <circle cx="72" cy="49" r="3" fill="#fffaf0" />
  </g>
);

const Dhow = () => (
  <g data-key="Certificates" className="g-paper-obj">
    <path
      d="M446 512L440 356M796 512L802 356"
      stroke="#7b5334"
      strokeWidth="8"
    />
    <path
      d="M438 372Q620 396 804 372"
      stroke="#c79c63"
      strokeWidth="3"
      fill="none"
    />
    <path d="M802 356L838 366L802 376Z" fill={ROSE} />
    <path d="M440 356L404 366L440 376Z" fill={GOLD} />
    <Frame x={446} y={392} a="IIT Roorkee" b="E&ICT" c={BLUE} />
    <Frame x={533} y={397} a="Google" b="Cloud" c={LEAF} />
    <Frame x={620} y={397} a="Goldman" b="Sachs" c={GOLD} />
    <Frame x={707} y={392} a="AWS Summit" b="India" c={ORANGE} />
    <path
      d="M394 482Q470 506 620 506T852 474Q838 548 772 554H470Q412 546 394 482Z"
      fill="#8a5230"
    />
    <path
      d="M394 482Q470 506 620 506T852 474L849 487Q760 519 620 519T398 495Z"
      fill={GOLD}
    />
    <path
      d="M414 520Q620 548 832 516M438 540Q620 558 806 536"
      stroke="#6b3d22"
      strokeWidth="3"
      fill="none"
    />
    {range(9).map((i) => (
      <circle
        key={i}
        cx={448 + i * 43}
        cy={530 + Math.sin((i / 8) * Math.PI) * 5}
        r="4"
        fill="#5b3420"
      />
    ))}
    <T x={622} y={541} s={15} c="#f4e3bd" mid>
      Certificates
    </T>
  </g>
);

const Campus = () => (
  <g data-key="Studying" className="g-paper-obj">
    {/* UPES */}
    <path d="M22 520V362H232V520Z" fill="#e6ddcb" />
    <path d="M14 362H240V348H14Z" fill="#33588d" />
    <path d="M94 348V318H160V348Z" fill="#c25d3a" />
    <image
      href="/logos/upesdehradun_logo.jpg"
      x="99"
      y="320"
      width="26"
      height="26"
    />
    <T x={129} y={338} s={11} c={INK}>
      UPES
    </T>
    {range(3).map((r) =>
      range(8).map((c) =>
        r === 2 && (c === 3 || c === 4) ? null : (
          <g key={`${r}${c}`}>
            <rect
              x={32 + c * 25}
              y={374 + r * 46}
              width="17"
              height="27"
              rx="2"
              fill={(r * 3 + c) % 4 ? "#6f93b8" : "#ffe39a"}
            />
            <path
              d={`M${32 + c * 25} ${388 + r * 46}h17M${40.5 + c * 25} ${374 + r * 46}v27`}
              stroke="#e6ddcb"
              strokeWidth="1.6"
            />
          </g>
        ),
      ),
    )}
    <path d="M22 410H232M22 456H232" stroke="#c9bda5" strokeWidth="4" />
    <path d="M104 520V474Q127 456 150 474V520Z" fill="#33588d" />
    <path d="M127 466V520" stroke="#e6ddcb" strokeWidth="2" />
  </g>
);

/** The clock tower of Dehradun has six sides, and a clock on each of them. */
const ClockTower = () => (
  <g>
    <path d="M268 524V306H326V524Z" fill="#d9774f" />
    <path d="M268 524V306H282V524ZM312 524V306H326V524Z" fill="#b95c38" />
    <path
      d={range(9)
        .map((i) => `M282 ${326 + i * 22}H312`)
        .join("")}
      stroke="#c86844"
      strokeWidth="2"
    />
    <path d="M262 306H332V296H262ZM262 398H332V390H262Z" fill="#fffaf0" />
    <path d="M266 296L297 262L328 296Z" fill="#8e3f26" />
    <path d="M297 262V246" stroke={GOLD} strokeWidth="3" />
    <circle
      cx="297"
      cy="336"
      r="21"
      fill="#fffaf0"
      stroke="#8e3f26"
      strokeWidth="4"
    />
    <path
      d={range(12)
        .map((i) => {
          const a = (i * Math.PI) / 6;
          return `M${(297 + Math.cos(a) * 15).toFixed(1)} ${(336 + Math.sin(a) * 15).toFixed(1)}L${(297 + Math.cos(a) * 18).toFixed(1)} ${(336 + Math.sin(a) * 18).toFixed(1)}`;
        })
        .join("")}
      stroke={NIGHT}
      strokeWidth="1.8"
    />
    <path
      d="M297 336V323M297 336L307 342"
      stroke={NIGHT}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path d="M286 414h22v34h-22Z" fill="#7a3520" />
    <path d="M286 414q11 -13 22 0Z" fill="#7a3520" />
    <path d="M284 524V482Q297 464 310 482V524Z" fill="#5b2a1a" />
  </g>
);

/** The main building of IIT Roorkee, on the hill. */
const Roorkee = () => (
  <g data-key="Studying" className="g-paper-obj">
    <path d="M196 262H330V214H196Z" fill="#fffaf0" />
    <path d="M190 214H336V206H190ZM186 262H340V270H186Z" fill="#d8cdb6" />
    <path d="M238 206V190H288V206Z" fill="#fffaf0" />
    <path d="M240 190Q240 158 263 156Q286 158 286 190Z" fill="#d8cdb6" />
    <path d="M263 156V142" stroke={GOLD} strokeWidth="3" />
    <path
      d="M250 188Q250 164 263 158M276 188Q276 164 263 158"
      stroke="#bdb096"
      strokeWidth="2"
      fill="none"
    />
    {range(11).map((i) => (
      <path
        key={i}
        d={`M${200 + i * 11.6} 262V222q4 -6 8 0V262Z`}
        fill={i === 5 ? "#5b3a26" : "#8fa7b8"}
      />
    ))}
    <Label x={263} y={284} w={92} c={NIGHT} t={INK} s={12}>
      IIT Roorkee
    </Label>
  </g>
);

const Desk = () => (
  <g data-key="Now" className="g-paper-obj">
    <Person x={150} y={600} s={1.5} shirt={ORANGE} />
    <path d="M84 556H232V566H84Z" fill={WOOD} />
    <path d="M92 566V612M224 566V612" stroke="#7b5334" strokeWidth="7" />
    <path d="M166 556L176 520H222L212 556Z" fill="#54585f" />
    <path d="M160 556H214V552H160Z" fill="#8f8a82" />
    <circle cx="194" cy="538" r="5" fill={GOLD} />
    <path
      d="M98 556V542H112V556ZM112 545q7 0 7 4t-7 4"
      fill={ROSE}
      stroke={ROSE}
      strokeWidth="2"
    />
    <path d="M118 556V550H140V556ZM120 550V545H138V550Z" fill={TEAL} />
    <Label x={158} y={584} w={74} c={NIGHT} t={GOLD} s={14}>
      Mayank
    </Label>
  </g>
);

const Office = () => (
  <g data-key="Now" className="g-paper-obj">
    <path d="M922 534V322H1216V534Z" fill="#e3c394" />
    <path d="M912 322H1226V308H912Z" fill="#c79c63" />
    <path
      d={range(17)
        .map((i) => `M${916 + i * 18.4} 308v-11h10v11Z`)
        .join("")}
      fill="#c79c63"
    />
    <rect
      x="968"
      y="258"
      width="202"
      height="42"
      rx="6"
      fill="#0d2c22"
      stroke={GOLD}
      strokeWidth="3"
    />
    <image
      href="/logos/kasa_traders_logo.jpg"
      x="974"
      y="263"
      width="32"
      height="32"
    />
    <T x={1014} y={286} s={21} c="#f4e3bd">
      KASA Traders
    </T>
    {/* the room */}
    <rect x="936" y="336" width="266" height="190" rx="6" fill="#16382d" />
    <path d="M936 500H1202V526H936Z" fill="#8a5230" />
    {/* the call with Dehradun */}
    <rect
      x="952"
      y="348"
      width="118"
      height="78"
      rx="5"
      fill="#0f1420"
      stroke={GOLD}
      strokeWidth="2.4"
    />
    <clipPath id="ct-call">
      <rect x="956" y="352" width="110" height="70" rx="3" />
    </clipPath>
    <g clipPath="url(#ct-call)">
      <path d="M956 352H1066V422H956Z" fill="#8cc4e6" />
      <path
        d="M956 402L984 372L1004 394L1030 366L1066 402V422H956Z"
        fill="#649664"
      />
      <Person x={1011} y={480} s={1.7} shirt={ORANGE} />
    </g>
    <Label x={1011} y={418} w={56} c={NIGHT} t={INK} s={10}>
      Dehradun
    </Label>
    {/* the system */}
    <rect
      x="1084"
      y="348"
      width="104"
      height="78"
      rx="5"
      fill="#0f1420"
      stroke={GOLD}
      strokeWidth="2.4"
    />
    <T x={1092} y={363} s={10} c={INK}>
      KASA Office
    </T>
    <path
      d="M1091 369h28v50h-28ZM1123 369h28v50h-28ZM1155 369h28v50h-28Z"
      fill="#24304a"
    />
    <path
      d="M1094 373h22v10h-22ZM1094 387h22v10h-22ZM1126 373h22v10h-22Z"
      fill={GOLD}
    />
    <path
      d="M1126 387h22v10h-22ZM1158 373h22v10h-22ZM1158 387h22v10h-22ZM1158 401h22v10h-22Z"
      fill={LEAF}
    />
    <Person x={986} y={514} s={1.15} shirt="#33796b" up="l" />
    <Person
      x={1040}
      y={514}
      s={1.15}
      shirt={VIOLET}
      hair="#4a3226"
      skin="#b97f58"
    />
    <Person x={1094} y={514} s={1.15} shirt={ROSE} skin="#e8bd98" up="r" />
    <path
      d="M960 490H1122V498H960ZM970 498V524M1112 498V524"
      fill={WOOD}
      stroke={WOOD}
      strokeWidth="5"
    />
    <path
      d="M1002 490L1006 474H1026L1022 490ZM1056 490L1060 474H1080L1076 490Z"
      fill={STEEL}
    />
    {range(5).map((i) => (
      <g key={i}>
        <path
          d={`M${1136 + i * 12} 522V${452 + (i % 3) * 9}h10V522Z`}
          fill={[ROSE, GOLD, TEAL, "#d9774f", VIOLET][i]}
        />
        <ellipse
          cx={1141 + i * 12}
          cy={452 + (i % 3) * 9}
          rx="5"
          ry="2.6"
          fill="#fffaf0"
        />
      </g>
    ))}
  </g>
);

const layer = (depth: number, art: ReactNode): PaperLayer => ({
  depth,
  art: <g>{art}</g>,
});

export const CITIES: PaperLayer[] = [
  layer(
    -9,
    <>
      <defs>
        <linearGradient id="ct-sky" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6fb0d8" />
          <stop offset="0.4" stopColor="#9cc3da" />
          <stop offset="0.7" stopColor="#efc08a" />
          <stop offset="1" stopColor="#e58a58" />
        </linearGradient>
      </defs>
      <rect x="-40" y="-40" width="1320" height="700" fill="url(#ct-sky)" />
      <circle cx="1196" cy="96" r="44" fill="#ffe9b0" />
      <circle cx="1196" cy="96" r="66" fill="#ffe9b0" opacity="0.3" />
      {/* the Himalaya */}
      <path
        d="M-40 300L40 130L84 190L140 84L200 180L250 126L330 230L390 190L470 300L570 470H-40Z"
        fill="#7d93b8"
      />
      <path
        d="M40 130L16 182L34 172L46 190L60 172L74 178ZM140 84L108 146L128 134L142 156L160 134L180 148ZM250 126L228 162L246 156L258 172L282 166ZM390 190L372 208L392 206L404 212Z"
        fill="#fff"
      />
      <path
        d="M140 84L160 180L250 300H330L200 180ZM40 130L56 210L110 300H140L84 190Z"
        fill="#6a80a6"
        opacity="0.7"
      />
      {cloud(410, 60, 1.4, "#fff", 0.9)}
      {cloud(610, 40, 1, "#fff", 0.8)}
      {cloud(840, 66, 1.3, "#fff0d8", 0.85)}
      {cloud(70, 60, 1, "#fff", 0.9)}
      <path
        d="M500 96q8 -8 14 0q6 -8 14 0M540 80q6 -6 11 0q5 -6 11 0M730 90q7 -7 12 0q5 -7 12 0"
        stroke="#33588d"
        strokeWidth="2.4"
        fill="none"
      />
    </>,
  ),
  layer(
    -5,
    <>
      {/* the sea */}
      <path d="M300 440H960V660H300Z" fill="#4f9bb8" />
      {range(26).map((i) => (
        <path
          key={i}
          d={`M${330 + ((i * 97) % 600)} ${456 + ((i * 31) % 90)}q9 -6 18 0t18 0`}
          stroke="#8fd0e6"
          strokeWidth="2.4"
          fill="none"
        />
      ))}
      {/* the hills with the houses of Mussoorie */}
      <path d="M-40 330Q60 240 170 262T340 280T470 440H-40Z" fill="#4f8a5c" />
      <path d="M-40 400Q80 320 220 350T480 450V660H-40Z" fill="#639c63" />
      {[
        [20, 296, INK, "#c25d3a"],
        [58, 280, "#f4d3b4", "#33796b"],
        [98, 296, TEAL, "#8e3f26"],
        [130, 278, INK, "#33588d"],
        [350, 336, "#f4d3b4", "#c25d3a"],
        [382, 360, INK, "#33588d"],
      ].map(([x, y, c, r]) => (
        <House
          key={x}
          x={Number(x)}
          y={Number(y)}
          c={String(c)}
          r={String(r)}
          s={0.9}
        />
      ))}
      {[2, 48, 90, 162, 178, 338, 376, 414, 432].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${322 + (x > 300 ? (x - 300) * 0.62 : 0) - (i % 2) * 8}l10 -34l10 34ZM${x + 3} ${306 + (x > 300 ? (x - 300) * 0.62 : 0) - (i % 2) * 8}l7 -26l7 26Z`}
          fill="#2f6647"
        />
      ))}
      <g transform="translate(-84 0)">
        <Roorkee />
      </g>
      {/* the skyline of Dubai */}
      <g fill="#b0623f">
        <path d="M1068 440V200H1076V140H1084V82L1088 14L1092 82V140H1100V200H1108V440Z" />
        <path d="M1050 440V250H1068V440ZM1108 440V230H1126V440Z" />
        <path d="M868 440V282L886 266V440ZM892 440V236H918V440ZM1136 440V210L1166 188V440ZM1172 440V254H1200V440ZM1206 440V222H1236V440ZM990 440V230L1006 214L1022 230V440Z" />
      </g>
      <path d="M1088 14L1092 82V140H1100V200H1108V440H1088Z" fill="#96502f" />
      {range(70).map((i) => {
        const [x, y, n] = [
          [894, 246, 3],
          [1138, 222, 4],
          [1174, 264, 3],
          [1208, 232, 4],
          [994, 238, 3],
          [1072, 210, 4],
        ][i % 6];
        const k = Math.floor(i / 6);
        return (
          <rect
            key={i}
            x={x + (k % n) * 7}
            y={y + Math.floor(k / n) * 16}
            width="3.6"
            height="7"
            fill="#ffe39a"
          />
        );
      })}
      <path d="M836 448Q960 416 1080 436T1290 420V660H836Z" fill="#e6b878" />
    </>,
  ),
  layer(
    -2,
    <>
      <Pylon x={318} y={470} />
      <Pylon x={946} y={470} />
      <path
        d={
          "M-40 86L318 110M946 110L1290 70M" +
          range(41)
            .map((i) => {
              const x = A[0] + (i / 40) * (B[0] - A[0]);
              return `${x} ${(rope(x) - 6).toFixed(1)}`;
            })
            .join("L")
        }
        stroke="#2a2d34"
        strokeWidth="3"
        fill="none"
      />
      <Cabin k="Languages" x={418} c={BLUE} />
      <Cabin k="AI and agents" x={560} c={VIOLET} />
      <Cabin k="Product" x={702} c={LEAF} />
      <Cabin k="Data and tools" x={844} c={ORANGE} />
      <Dhow />
      <path
        d="M300 556q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0V660H300Z"
        fill="#3d86a5"
      />
    </>,
  ),
  layer(
    1,
    <>
      <path d="M-40 512H352Q392 530 380 566T400 660H-40Z" fill="#4c8050" />
      <Tree x={8} y={518} s={1.1} />
      <Campus />
      <ClockTower />
      <Tree x={246} y={524} s={0.72} c="#8dbb6a" />
      <Tree x={350} y={530} s={0.9} />
      <path
        d="M906 528Q1060 512 1290 520V660H862Q848 600 906 528Z"
        fill="#d9a05e"
      />
      <Palm x={900} y={544} s={1.05} />
      <Office />
      <Palm x={1226} y={552} s={1.2} />
    </>,
  ),
  layer(
    4,
    <>
      <path d="M-40 604Q120 588 260 606T392 660H-40Z" fill="#3b6b43" />
      <Desk />
      {range(17).map((i) => (
        <g
          key={i}
          transform={`translate(${i < 5 ? i * 14 + 6 : 236 + (i - 5) * 9} ${612 - ((i * 5) % 3) * 3})`}
        >
          <path d="M0 6V-7" stroke="#8dbb6a" strokeWidth="1.8" />
          <circle cy="-8" r="3.4" fill={[ROSE, GOLD, "#fffaf0"][i % 3]} />
        </g>
      ))}
      <path d="M880 606Q1040 588 1290 600V660H872Z" fill="#c98b48" />
      <g transform="translate(1048 606)">
        <path
          d="M-32 0V-30Q-32 -38 -24 -38V-52Q-24 -60 -16 -60H46Q54 -60 54 -52V-38Q62 -38 62 -30V0Z"
          fill="#33796b"
        />
        <path d="M-22 -14V-28H14V-14ZM16 -14V-28H52V-14Z" fill="#46988a" />
        <path d="M-14 -34L2 -50L12 -36Z" fill={GOLD} />
        <path d="M-26 0V6M56 0V6" stroke="#5b3a26" strokeWidth="6" />
      </g>
      <g transform="translate(958 606)">
        <path d="M-26 0V-24H24V0ZM-26 -24L-18 -32H32L24 -24Z" fill="#c58a54" />
        <path d="M24 0L32 -8V-32L24 -24Z" fill="#9a6838" />
        <path d="M-5 -24H4V0H-5Z" fill="#e3c394" />
        <path d="M-14 -34V-52H18V-34Z" fill={ROSE} />
        <path d="M-14 -46H18M-14 -40H18" stroke="#fffaf0" strokeWidth="2.4" />
      </g>
    </>,
  ),
];
