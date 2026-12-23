import type { ReactNode } from "react";
import {
  INK,
  NIGHT,
  GOLD,
  LEAF,
  ROSE,
  ORANGE,
  BLUE,
  VIOLET,
  TEAL,
  STEEL,
  WOOD,
  YELLOW,
  PINK,
  T,
  Bot,
  Tree,
  Label,
} from "./paper-parts";
import { cloud, dark, light, Person, range } from "./release-scenes";

/**
 * The six worlds of the pop-up book in "Branches I shipped". Each world is one open double page, in a 1200 x 640 view.
 * A piece is one sheet of paper that stands up from the line `base`. `depth` is how far it moves with the mouse.
 * `move` names its own motion under the mouse (.g-book-<move> in graph.css). Colours and text places are in book-pages.ts.
 */
export type Piece = {
  depth: number;
  base: number;
  art: ReactNode;
  move?: string;
};
export type World = { ground: ReactNode; pieces: Piece[] };

/** A real picture of the project, from public/projects. */
const Shot = ({
  src,
  x,
  y,
  w,
  h = w * 0.625,
  frame = NIGHT,
  b = 4,
  left,
}: {
  src: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  frame?: string;
  b?: number;
  left?: boolean;
}) => (
  <g>
    <rect
      x={x - b}
      y={y - b}
      width={w + b * 2}
      height={h + b * 2}
      rx={b}
      fill={frame}
    />
    <image
      href={`/_next/image?url=${encodeURIComponent(`/projects/${src}.webp`)}&w=828&q=75`}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio={`${left ? "xMin" : "xMid"}YMin slice`}
    />
  </g>
);
const grass = (x0: number, x1: number, y: number) =>
  range(Math.floor((x1 - x0) / 13))
    .map(
      (i) =>
        `M${x0 + i * 13} ${y}q-1 -9 -5 -12M${x0 + i * 13 + 2} ${y}q0 -11 2 -15M${x0 + i * 13 + 4} ${y}q3 -7 7 -9`,
    )
    .join("");
const letter = (x: number, y: number, r = 0, c = "#fff8ea", s = 1) => (
  <g
    key={`${x}${y}`}
    transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
  >
    <rect x="-17" y="-11" width="34" height="22" rx="2" fill={c} />
    <path
      d="M-17 -11L0 3L17 -11M-17 11L-5 0M17 11L5 0"
      fill="none"
      stroke="#9a948a"
      strokeWidth="1.3"
    />
  </g>
);

/* 1. Parakh: an idea goes across the campus, from one agent to the next */

const STALLS: [string, string, string, 1 | -1][] = [
  ["Strategist", ORANGE, "doc", -1],
  ["Builder", BLUE, "tool", 1],
  ["Economics", LEAF, "bar", -1],
  ["Growth", VIOLET, "star", 1],
];
const ONSTALL = [
  <path
    key="a"
    d="M-26 0V-15H-8V0ZM-23 -11H-11M-23 -7H-14M-4 0L2 -17L14 -13L8 0Z"
    fill="#fff"
    stroke="#8f8a82"
    strokeWidth="1.3"
  />,
  <path
    key="b"
    d="M-27 0V-9H-14V0ZM-14 0V-9H-1V0ZM-20 -9V-18H-7V-9ZM6 0L20 -12M17 -16a5 5 0 1 0 7 6"
    fill={ORANGE}
    stroke="#54585f"
    strokeWidth="2"
  />,
  <path
    key="c"
    d="M-26 0V-20H-6V0ZM-23 -17H-9V-12H-23ZM-22 -8h3M-17 -8h3M-12 -8h3M-22 -4h3M-17 -4h3M-12 -4h3M2 0V-5H18V0ZM4 -5V-10H20V-5ZM2 -10V-15H18V-10Z"
    fill={GOLD}
    stroke="#54585f"
    strokeWidth="1.5"
  />,
  <path
    key="d"
    d="M-24 -4L-2 -16V6ZM-2 -13V3M2 -8L10 -12M3 -4H12M2 0L10 4"
    fill={PINK}
    stroke="#54585f"
    strokeWidth="2"
  />,
];
const parakh: World = {
  ground: (
    <g>
      <path
        d={
          range(30)
            .map((i) => `M0 ${i * 22}H1200`)
            .join("") +
          range(55)
            .map((i) => `M${i * 22} 0V640`)
            .join("")
        }
        stroke="#e8d3a2"
        strokeWidth="1"
      />
      <path
        d="M380 624C470 560 1000 660 1190 560"
        fill="none"
        stroke={YELLOW}
        strokeWidth="46"
        strokeLinecap="round"
      />
      <path
        d="M380 624C470 560 1000 660 1190 560"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="16 12"
      />
      <path
        d="M430 478Q700 440 1200 470V556C1000 640 560 540 430 596Z"
        fill="#a9cf8e"
      />
      <path
        d={grass(440, 1180, 552)}
        stroke="#7dab63"
        strokeWidth="1.6"
        fill="none"
      />
    </g>
  ),
  pieces: [
    {
      depth: -6,
      base: 440,
      art: (
        <g>
          <path d="M700 90V-40L742 -70L784 -40V90Z" fill="#d9774f" />
          <path d="M692 -38L742 -76L792 -38Z" fill="#8c3f2b" />
          <circle
            cx="742"
            cy="4"
            r="25"
            fill="#fff8ea"
            stroke="#8c3f2b"
            strokeWidth="5"
          />
          <path
            d="M742 4V-13M742 4L754 10"
            stroke={NIGHT}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M742 -76V-104M742 -103L768 -96L742 -88"
            stroke="#54585f"
            strokeWidth="2.6"
            fill={PINK}
          />
          <path d="M470 90H1014V440H470Z" fill="#d9774f" />
          <path
            d={range(24)
              .map((r) =>
                range(14)
                  .map(
                    (k) => `M${474 + k * 39 + (r % 2) * 18} ${100 + r * 14}h15`,
                  )
                  .join(""),
              )
              .join("")}
            stroke="#c4623d"
            strokeWidth="2.4"
          />
          <path d="M456 72H1028V94H456Z" fill="#fff1d6" />
          <path
            d={range(23)
              .map((i) => `M${464 + i * 25} 94h12v8h-12Z`)
              .join("")}
            fill="#efd9ae"
          />
          {[492, 556, 896, 960].map((x) =>
            [122, 208, 294].map((y) => (
              <g key={`${x}${y}`}>
                <path
                  d={`M${x} ${y + 62}V${y + 18}Q${x} ${y} ${x + 20} ${y}T${x + 40} ${y + 18}V${y + 62}Z`}
                  fill="#fff1d6"
                />
                <path
                  d={`M${x + 5} ${y + 58}V${y + 19}Q${x + 5} ${y + 5} ${x + 20} ${y + 5}T${x + 35} ${y + 19}V${y + 58}Z`}
                  fill={(x + y) % 3 ? "#33588d" : "#ffe39a"}
                />
                <path
                  d={`M${x + 20} ${y + 5}V${y + 58}M${x + 5} ${y + 30}H${x + 35}`}
                  stroke="#fff1d6"
                  strokeWidth="2.6"
                />
                <path d={`M${x - 3} ${y + 62}h46v6h-46Z`} fill="#efd9ae" />
              </g>
            )),
          )}
          <Shot
            src="parakh/02-four-agents-one-critic"
            x={622}
            y={128}
            w={240}
            frame="#161616"
            b={6}
          />
          <path d="M598 302H886V330H598Z" fill={YELLOW} />
          <T x={742} y={321.5} s={15.5} mid>
            Test your idea before campus does
          </T>
          <path d="M690 440V366Q742 326 794 366V440Z" fill="#7a3826" />
          <path
            d="M700 440V370Q742 338 784 370V440ZM742 350V440"
            fill="#4b2116"
            stroke="#7a3826"
            strokeWidth="4"
          />
        </g>
      ),
    },
    {
      depth: -3,
      base: 476,
      art: (
        <g>
          <Tree x={450} y={470} s={1.3} />
          <Tree x={1030} y={466} s={1.15} c="#8dba6a" />
          <path
            d="M430 112Q600 176 742 112T1040 120"
            fill="none"
            stroke="#161616"
            strokeWidth="2"
          />
          {range(20).map((i) => {
            const x = 444 + i * 30.5;
            const y =
              114 + Math.abs(Math.sin(((x - 430) / 306) * Math.PI)) * 30;
            return (
              <path
                key={i}
                d={`M${x} ${y}h22l-11 24Z`}
                fill={[YELLOW, PINK, "#fff", BLUE][i % 4]}
              />
            );
          })}
          <path d="M1062 470V500H1160V470Z" fill="#161616" />
          <rect
            x="1056"
            y="222"
            width="112"
            height="254"
            rx="16"
            fill="#161616"
          />
          <Shot
            src="parakh/05-phone-view"
            x={1063}
            y={234}
            w={98}
            h={226}
            b={0}
          />
          <rect x="1094" y="226" width="36" height="6" rx="3" fill="#3a3e44" />
        </g>
      ),
    },
    {
      depth: 0,
      base: 562,
      art: (
        <g>
          <path
            d="M96 560L84 604H98L112 560ZM366 560L380 604H394L382 560Z"
            fill="#7b5334"
          />
          <rect x="48" y="66" width="382" height="496" rx="6" fill="#161616" />
          <rect
            x="42"
            y="58"
            width="382"
            height="496"
            rx="6"
            fill="#fffaf0"
            stroke="#161616"
            strokeWidth="3"
          />
          <path
            d="M42 64Q42 58 48 58H418Q424 58 424 64V94H42Z"
            fill="#161616"
          />
          <T x={58} y={82} s={12.6} c={YELLOW}>
            REELS FOR CAFES ★ FEST MERCH ★ NOTES FOR JUNIORS
          </T>
          <circle
            cx="352"
            cy="500"
            r="30"
            fill={GOLD}
            stroke="#161616"
            strokeWidth="3"
          />
          <circle
            cx="352"
            cy="500"
            r="23"
            fill="none"
            stroke="#a8761c"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <T x={352} y={510} s={28} mid>
            ₹
          </T>
          <circle
            cx="368"
            cy="492"
            r="30"
            fill="#8fd0e6"
            fillOpacity="0.28"
            stroke="#161616"
            strokeWidth="6"
          />
          <path
            d="M390 514L410 536"
            stroke="#161616"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M350 482Q356 472 368 471"
            stroke="#fff"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M74 494l7 8l13 -15M74 520l7 8l13 -15"
            stroke="#3f8a4f"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M106 498H270M106 524H236"
            stroke="#d9cba8"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M12 44L74 26L82 50L20 68Z" fill={PINK} opacity="0.92" />
          <path
            d="M392 26L450 48L441 71L383 49Z"
            fill={YELLOW}
            opacity="0.95"
          />
        </g>
      ),
    },
    {
      depth: 2,
      base: 566,
      art: (
        <g>
          {STALLS.map(([n, c, i, f], k) => {
            const x = 532 + k * 124;
            const y = 556 + (k % 2) * 12;
            return (
              <g key={n}>
                <path
                  d={`M${x - 50} ${y - 118}V${y}M${x + 50} ${y - 118}V${y}`}
                  stroke="#7b5334"
                  strokeWidth="5"
                />
                <path
                  d={`M${x - 48} ${y - 116}H${x + 48}V${y - 30}H${x - 48}Z`}
                  fill={light(c, 0.62)}
                />
                <Bot x={x} y={y - 18} s={0.98} c={c} i={i} f={f} />
                <path
                  d={`M${x - 54} ${y - 36}H${x + 54}V${y - 28}H${x - 54}Z`}
                  fill={WOOD}
                />
                <path
                  d={`M${x - 50} ${y - 28}H${x + 50}V${y}H${x - 50}Z`}
                  fill={c}
                />
                <path
                  d={range(5)
                    .map((q) => `M${x - 40 + q * 20} ${y - 28}V${y}`)
                    .join("")}
                  stroke={dark(c, 0.2)}
                  strokeWidth="2"
                />
                <g transform={`translate(${x + (k % 2 ? -14 : 14)} ${y - 36})`}>
                  {ONSTALL[k]}
                </g>
                {range(6).map((q) => (
                  <path
                    key={q}
                    d={`M${x - 57 + q * 19} ${y - 132}h19v20q-9.5 9 -19 0Z`}
                    fill={q % 2 ? "#fff" : c}
                    stroke="#161616"
                    strokeWidth="1.6"
                  />
                ))}
                <Label x={x} y={y - 9} w={86} c="#161616" t="#fff" s={13}>
                  {n}
                </Label>
              </g>
            );
          })}
        </g>
      ),
    },
    {
      depth: 4,
      base: 622,
      art: (
        <g>
          <path d="M1036 618V560H1166V618Z" fill="#161616" />
          <Bot x={1100} y={582} s={1.45} c={PINK} i="mag">
            <path
              d="M-16 -37L0 -46L16 -37L0 -30ZM14 -37V-26"
              fill={NIGHT}
              stroke={NIGHT}
              strokeWidth="1.6"
            />
          </Bot>
          <path d="M1026 562H1176V574H1026Z" fill={YELLOW} />
          <path d="M1036 574H1166V622H1036Z" fill="#161616" />
          <T x={1101} y={604} s={22} c={YELLOW} mid>
            The Critic
          </T>
          <path d="M1036 562V540H1064V562Z" fill="#fff" />
          <path
            d="M1041 547l3 3l5 -6M1041 555l3 3l5 -6M1053 548h7M1053 556h7"
            stroke="#3f8a4f"
            strokeWidth="1.8"
            fill="none"
          />
        </g>
      ),
    },
    {
      depth: 6,
      base: 628,
      move: "hop",
      art: (
        <g transform="translate(-20 0)">
          <Person x={452} y={626} s={1.3} shirt={PINK} up="r" />
          <path
            d="M455 534A17 17 0 1 1 487 534Q484 546 479 551H463Q458 546 455 534Z"
            fill="#ffe39a"
            stroke="#161616"
            strokeWidth="2"
          />
          <path
            d="M464 551H478V562H464Z"
            fill={STEEL}
            stroke="#161616"
            strokeWidth="1.6"
          />
          <path
            d="M466 548L469 534L471 540L474 534L476 548"
            fill="none"
            stroke={ORANGE}
            strokeWidth="2"
          />
          <path
            d="M471 500V492M445 511l-6 -6M497 511l6 -6M441 532h-8M501 532h8"
            stroke={ORANGE}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </g>
      ),
    },
  ],
};

/* 2. Agent Fleet: one mother ship and its fleet */

const Rocket = ({
  x,
  y,
  c,
  n,
  r = 0,
  i,
}: {
  x: number;
  y: number;
  c: string;
  n: string;
  r?: number;
  i: string;
}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${r})`}>
      <path d="M-46 -7L-66 0L-46 7Z" fill={ORANGE} />
      <path d="M-46 -4L-57 0L-46 4Z" fill="#fff0c4" />
      <path
        d="M-34 -14L-50 -30H-22L-10 -16ZM-34 14L-50 30H-22L-10 16Z"
        fill={dark(c, 0.35)}
      />
      <path
        d="M-46 -12Q-10 -24 26 -14Q46 -8 54 0Q46 8 26 14Q-10 24 -46 12Z"
        fill={INK}
      />
      <path
        d="M26 -14Q46 -8 54 0Q46 8 26 14Q32 0 26 -14ZM-46 -12L-36 -14V14L-46 12Z"
        fill={c}
      />
      <path d="M-28 -16V16" stroke={STEEL} strokeWidth="1.6" />
      <circle cx="4" r="12.5" fill="#33588d" stroke={c} strokeWidth="3.4" />
      <g transform="translate(4 3) scale(.42)">
        <rect x="-17" y="-24" width="34" height="27" rx="8" fill={c} />
        <rect x="-12.5" y="-19" width="25" height="16" rx="6" fill={NIGHT} />
        <circle cx="-5" cy="-12" r="3" fill={INK} />
        <circle cx="5" cy="-12" r="3" fill={INK} />
      </g>
    </g>
    <Label
      x={0}
      y={42}
      w={n.length * 7.4 + 14}
      c="#2b2350"
      t={light(c, 0.3)}
      s={12.5}
    >
      {n}
    </Label>
    <circle cx={n.length * 3.7 + 16} cy="38" r="6" fill={LEAF} />
    <path
      d={`M${n.length * 3.7 + 13} 38l2 2.2l4 -4.4`}
      stroke={NIGHT}
      strokeWidth="1.6"
      fill="none"
    />
  </g>
);
const fleet: World = {
  ground: (
    <g>
      {range(150).map((i) => (
        <circle
          key={i}
          cx={(i * 211) % 1200}
          cy={(i * 97) % 640}
          r={i % 9 ? 1.1 : 2.2}
          fill={i % 7 ? INK : GOLD}
          opacity={0.35 + (i % 4) * 0.18}
        />
      ))}
      <g fill="none" stroke="#4c4480" strokeWidth="1.5" strokeDasharray="4 7">
        <ellipse cx="350" cy="210" rx="430" ry="190" />
        <ellipse cx="350" cy="210" rx="600" ry="290" />
        <ellipse cx="350" cy="210" rx="800" ry="400" />
      </g>
      <path
        d="M740 60L790 40L846 64L900 44M120 470L170 500L220 480"
        fill="none"
        stroke="#6a60a8"
        strokeWidth="1.2"
      />
    </g>
  ),
  pieces: [
    {
      depth: -8,
      base: 330,
      art: (
        <g>
          <circle cx="1064" cy="82" r="58" fill="#d9774f" />
          <path
            d="M1009 64Q1060 84 1119 62M1007 92Q1066 112 1121 92M1022 122Q1064 134 1106 122"
            stroke="#b85a36"
            strokeWidth="9"
            fill="none"
          />
          <path
            d="M968 116C930 142 1010 128 1078 96S1190 30 1158 32"
            fill="none"
            stroke={GOLD}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="686" cy="26" r="26" fill="#8fa7c9" />
          <circle cx="678" cy="18" r="6" fill="#7089ae" />
          <circle cx="696" cy="34" r="8" fill="#7089ae" />
        </g>
      ),
    },
    {
      depth: -5,
      base: 330,
      art: (
        <g fill="none" stroke={VIOLET} strokeWidth="2.2" strokeDasharray="3 6">
          <path d="M620 186Q680 80 726 70M646 200Q760 150 846 148M640 224Q840 262 1016 214M300 330Q220 380 150 420M350 330Q356 390 410 420M430 330Q500 350 520 370" />
        </g>
      ),
    },
    {
      depth: -2,
      base: 350,
      art: (
        <g>
          <path
            d="M70 150L12 60H92L170 128ZM70 268L12 356H92L170 286Z"
            fill="#6f5aa8"
          />
          <path d="M34 60H92L108 76H44ZM34 356H92L108 340H44Z" fill={VIOLET} />
          <path
            d="M52 160H76V258H52ZM40 172H54V198H40ZM40 220H54V246H40Z"
            fill="#54585f"
          />
          <path
            d="M70 142Q320 64 520 130Q610 162 646 208Q610 254 520 286Q320 350 70 274Z"
            fill={INK}
          />
          <path
            d="M70 246Q320 318 520 262Q600 238 640 214L646 208Q610 254 520 286Q320 350 70 274Z"
            fill="#cfc9be"
          />
          <path
            d="M520 130Q610 162 646 208Q610 254 520 286Q556 208 520 130Z"
            fill={VIOLET}
          />
          <path
            d="M100 134V282M176 112V302M456 112V302"
            stroke={STEEL}
            strokeWidth="2"
          />
          <path
            d={range(9)
              .map((i) => `M${86} ${150 + i * 14}h8`)
              .join("")}
            stroke={ORANGE}
            strokeWidth="4"
          />
          {[
            [116, 150],
            [116, 176],
            [116, 202],
            [116, 228],
            [116, 254],
          ].map(([x, y], i) => (
            <rect
              key={y}
              x={x}
              y={y}
              width="46"
              height="14"
              rx="7"
              fill={i % 2 ? "#ffe39a" : "#33588d"}
            />
          ))}
          <Shot
            src="agent-fleet/05-v1-light"
            x={196}
            y={122}
            w={244}
            h={152}
            frame="#2b2350"
            b={8}
          />
          <path
            d="M470 172Q470 140 500 142Q540 152 560 186V222Q540 252 500 262Q470 264 470 234Z"
            fill="#33588d"
            stroke="#6f5aa8"
            strokeWidth="6"
          />
          <Bot x={510} y={254} s={1.18} c={ORANGE} i="doc">
            <path d="M-19 -35Q-18 -50 0 -50T19 -35Z" fill={GOLD} />
            <path
              d="M-24 -35H24"
              stroke={GOLD}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </Bot>
          <path
            d="M478 170Q500 148 536 162"
            stroke="#fff"
            strokeWidth="4"
            opacity="0.45"
            fill="none"
            strokeLinecap="round"
          />
          <Label x={318} y={308} w={128} c="#2b2350" t={ORANGE} s={15}>
            orchestrator
          </Label>
          <path
            d="M300 86V46M280 58H320M288 46a14 14 0 0 1 24 0"
            stroke={STEEL}
            strokeWidth="4"
            fill="none"
          />
          <circle cx="300" cy="40" r="5" fill={ROSE} />
          <path d="M380 82L396 50H440L424 90Z" fill="#6f5aa8" />
          <T x={398} y={76} s={14} c={INK}>
            v1
          </T>
        </g>
      ),
    },
    {
      depth: -3,
      base: 330,
      move: "flame",
      art: (
        <g>
          <path
            d="M40 174Q-20 185 -52 185Q-20 188 40 197ZM40 222Q-20 233 -52 233Q-20 236 40 245Z"
            fill={ORANGE}
          />
          <path
            d="M40 179Q0 185 -20 185Q0 187 40 192ZM40 227Q0 233 -20 233Q0 235 40 240Z"
            fill="#fff0c4"
          />
        </g>
      ),
    },
    {
      depth: 3,
      base: 330,
      move: "drift",
      art: (
        <g>
          <Rocket x={790} y={62} c={BLUE} n="ref-scout" r={-6} i="a" />
          <Rocket x={908} y={146} c={ROSE} n="art-director" r={4} i="b" />
          <Rocket x={1080} y={208} c={LEAF} n="coder-site" r={-3} i="c" />
        </g>
      ),
    },
    {
      depth: 4,
      base: 560,
      move: "drift2",
      art: (
        <g>
          <Rocket x={128} y={436} c={TEAL} n="qa-browser" r={-8} i="d" />
          <Rocket x={440} y={446} c={GOLD} n="coder-motion" r={3} i="e" />
          <Rocket x={540} y={378} c={ORANGE} n="code-reviewer" r={-4} i="f" />
        </g>
      ),
    },
    {
      depth: 1,
      base: 624,
      art: (
        <g>
          <path
            d="M596 632L618 296Q620 282 634 282H1156Q1170 282 1172 296L1190 632Z"
            fill="#54585f"
          />
          <path d="M622 618L640 304H1150L1166 618Z" fill="#100e20" />
          <path d="M640 304H1150L1151 314H639Z" fill={VIOLET} />
          {range(12).map((i) => (
            <rect
              key={i}
              x={652 + i * 42}
              y="289"
              width="24"
              height="9"
              rx="4"
              fill={[LEAF, GOLD, ROSE, BLUE][i % 4]}
            />
          ))}
          <path d="M660 282V258M650 258H670" stroke={STEEL} strokeWidth="4" />
          <circle cx="660" cy="252" r="8" fill={ROSE} />
        </g>
      ),
    },
    {
      depth: 7,
      base: 640,
      art: (
        <g>
          <path
            d="M0 640V588Q120 548 260 574T540 570Q590 584 604 640Z"
            fill="#8fa7c9"
          />
          <path
            d="M0 640V612Q160 582 330 604T590 616L604 640Z"
            fill="#7089ae"
          />
          {[
            [90, 594, 24],
            [214, 600, 14],
            [404, 594, 30],
            [536, 602, 16],
          ].map(([x, y, r]) => (
            <g key={x}>
              <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} fill="#5d7599" />
              <path
                d={`M${x - r} ${y}A${r} ${r * 0.36} 0 0 1 ${x + r} ${y}`}
                stroke="#b5c6de"
                strokeWidth="2"
                fill="none"
              />
            </g>
          ))}
          <g transform="translate(206 594)">
            <path d="M-12 0V-26H-2V0ZM2 0V-26H12V0Z" fill={INK} />
            <path d="M-14 -22V-50Q-14 -58 0 -58T14 -50V-22Z" fill="#fff" />
            <path
              d="M-13 -50L-24 -36L-22 -26M13 -50L26 -58L30 -72"
              stroke="#fff"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="-8" y="-46" width="16" height="12" rx="2" fill="#54585f" />
            <path d="M-5 -42H1M-5 -38H4" stroke={LEAF} strokeWidth="1.8" />
            <circle cy="-70" r="16" fill="#fff" />
            <rect
              x="-11"
              y="-79"
              width="22"
              height="16"
              rx="8"
              fill="#33588d"
            />
            <path
              d="M-6 -75Q0 -78 5 -75"
              stroke="#fff"
              strokeWidth="2"
              opacity="0.7"
              fill="none"
            />
            <path d="M30 -30V-128" stroke={STEEL} strokeWidth="4" />
            <path d="M32 -128H132L120 -112L132 -96H32Z" fill={LEAF} />
            <T x={42} y={-106} s={17}>
              I approve
            </T>
          </g>
        </g>
      ),
    },
  ],
};

/* 3. Outreach Agent: a letter comes out of its envelope */

const STEPS: [string, string, string][] = [
  ["Find", BLUE, "mag"],
  ["Verify", LEAF, "ok"],
  ["Read", GOLD, "doc"],
  ["Write", VIOLET, "mail"],
];
const outreach: World = {
  ground: (
    <g>
      <path
        d={range(43)
          .map(
            (i) =>
              `M${i * 30 - 20} 0h15l-9 15h-15ZM${i * 30 - 20} 625h15l-9 15h-15Z`,
          )
          .join("")}
        fill="#d1495f"
      />
      <path
        d={range(43)
          .map(
            (i) =>
              `M${i * 30 - 5} 0h15l-9 15h-15ZM${i * 30 - 5} 625h15l-9 15h-15Z`,
          )
          .join("")}
        fill="#4d6a8f"
      />
      <g fill="none" stroke="#e0b4b9" strokeWidth="3">
        <circle cx="1060" cy="430" r="62" />
        <circle cx="1060" cy="430" r="46" />
        <path d="M940 404q15 -10 30 0t30 0M940 424q15 -10 30 0t30 0M940 444q15 -10 30 0t30 0" />
        <path d="M810 110C880 30 960 60 1000 30" strokeDasharray="8 8" />
      </g>
      <path d="M20 610H400V470H20Z" fill="#efc9cc" />
      <path d="M830 610H1180V480H830Z" fill="#efc9cc" />
    </g>
  ),
  pieces: [
    {
      depth: -6,
      base: 420,
      art: (
        <g>
          <path d="M34 40H364V420H34Z" fill="#7b5334" />
          <path d="M22 22H376V46H22Z" fill="#8a6446" />
          <T x={199} y={40} s={17} c={INK} mid>
            Founders of small AI start-ups
          </T>
          {range(7).map((r) =>
            range(8).map((c) => {
              const x = 42 + c * 40;
              const y = 56 + r * 51;
              const n = (r * 5 + c * 3) % 7;
              return (
                <g key={`${r}${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width="35"
                    height="43"
                    rx="2"
                    fill="#3b271c"
                  />
                  {n < 5 && (
                    <g>
                      <path
                        d={`M${x + 4} ${y + 41}V${y + 18 - n * 2}H${x + 31}V${y + 41}Z`}
                        fill={
                          [
                            "#fff8ea",
                            "#f4c4cb",
                            "#cfe0f5",
                            "#fff8ea",
                            "#ffe9b8",
                          ][n]
                        }
                      />
                      <path
                        d={`M${x + 4} ${y + 18 - n * 2}L${x + 17.5} ${y + 30 - n}L${x + 31} ${y + 18 - n * 2}`}
                        fill="none"
                        stroke="#9a948a"
                        strokeWidth="1.3"
                      />
                    </g>
                  )}
                  <path d={`M${x} ${y + 43}h35v4h-35Z`} fill={WOOD} />
                </g>
              );
            }),
          )}
        </g>
      ),
    },
    {
      depth: -5,
      base: 400,
      art: (
        <g>
          <path d="M846 60H1150V400H846Z" fill="#c9596d" />
          <path
            d={range(12)
              .map((i) => `M${858 + i * 26} 60V400`)
              .join("")}
            stroke="#bb4a5f"
            strokeWidth="6"
          />
          <path d="M832 60L998 -34L1164 60Z" fill="#8e2d40" />
          <circle
            cx="998"
            cy="24"
            r="22"
            fill="#fff8ea"
            stroke={GOLD}
            strokeWidth="4"
          />
          <path
            d="M998 24V10M998 24L1008 29"
            stroke={NIGHT}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Shot
            left
            src="outreach-agent/04-app-review"
            x={872}
            y={90}
            w={252}
            h={150}
            frame="#fff8ea"
            b={9}
          />
          <path d="M858 262H1138V290H858Z" fill="#8e2d40" />
          <T x={998} y={282} s={16} c={INK} mid>
            Nothing goes out without a yes
          </T>
          <path d="M888 400V312H1108V400Z" fill="#5c1f2e" />
          <path d="M880 302H1116V314H880Z" fill={GOLD} />
          {range(5).map((i) =>
            letter(916 + i * 42, 338 + (i % 2) * 8, i * 7 - 14),
          )}
        </g>
      ),
    },
    {
      depth: -2,
      base: 480,
      art: (
        <g>
          <path d="M376 420L600 250L824 420Z" fill="#b9c9de" />
          <path
            d="M376 420L600 250L824 420"
            fill="none"
            stroke="#8ea4c2"
            strokeWidth="3"
          />
          <path d="M376 416H824V600H376Z" fill="#8ea4c2" />
        </g>
      ),
    },
    {
      depth: 0,
      base: 540,
      move: "rise",
      art: (
        <g>
          <path d="M410 -24H782L790 -16V540H410Z" fill="#fffdf6" />
          <path
            d={range(13)
              .map((i) => `M${412 + i * 29} -24h14l-7 9h-14Z`)
              .join("")}
            fill="#d1495f"
          />
          <path d="M716 -4H776V66H716Z" fill={ROSE} />
          <path
            d={range(9)
              .map(
                (i) =>
                  `M${719 + i * 6.8} -4a3 3 0 0 0 5 0M${719 + i * 6.8} 66a3 3 0 0 1 5 0`,
              )
              .join("")}
            fill="#fffdf6"
          />
          <path d="M724 6H768V56H724Z" fill="#fff" />
          <Bot x={746} y={57} s={0.62} c={ROSE} i="mail" />
          <path
            d="M438 408H760M438 432H700M438 456H740M438 480H640"
            stroke="#d9d2c3"
            strokeWidth="3"
          />
        </g>
      ),
    },
    {
      depth: 2,
      base: 610,
      art: (
        <g>
          <path
            d="M376 410L600 540L824 410V600Q824 608 816 608H384Q376 608 376 600Z"
            fill="#cfdcec"
          />
          <path
            d="M378 606L552 510M822 606L648 510M376 410L600 540L824 410"
            fill="none"
            stroke="#9db2cf"
            strokeWidth="3"
          />
          <circle cx="600" cy="540" r="27" fill="#a3203f" />
          <circle
            cx="600"
            cy="540"
            r="20"
            fill="none"
            stroke="#d1495f"
            strokeWidth="3"
          />
          <path
            d="M590 540l7 8l14 -16"
            fill="none"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <T x={600} y={592} s={16} c="#4d6a8f" mid>
            To a founder, 10 a day at most
          </T>
        </g>
      ),
    },
    {
      depth: 4,
      base: 612,
      art: (
        <g>
          {STEPS.map(([n, c, i], k) => (
            <g key={n}>
              <path
                d={`M${40 + k * 84} 546V452Q${40 + k * 84} 438 ${54 + k * 84} 438H${96 + k * 84}Q${110 + k * 84} 438 ${110 + k * 84} 452V546Z`}
                fill={dark(c, 0.45)}
              />
              <Bot
                x={75 + k * 84}
                y={545}
                s={1}
                c={c}
                i={i}
                f={k % 2 ? 1 : -1}
              />
              <Label
                x={75 + k * 84}
                y={432}
                w={66}
                c={dark(c, 0.55)}
                t={INK}
                s={15}
              >
                {n}
              </Label>
            </g>
          ))}
          <rect x="24" y="544" width="360" height="22" rx="11" fill="#23262c" />
          {range(15).map((i) => (
            <circle
              key={i}
              cx={36 + i * 24}
              cy="555"
              r="7"
              fill={STEEL}
              stroke="#54585f"
              strokeWidth="2.4"
            />
          ))}
          <path
            d="M60 566V610M200 566V610M346 566V610"
            stroke="#23262c"
            strokeWidth="9"
          />
        </g>
      ),
    },
    {
      depth: 4,
      base: 612,
      move: "belt",
      art: (
        <g>
          {range(4).map((i) =>
            letter(66 + i * 84, 534, 0, i > 2 ? "#ffe9b8" : "#fff8ea", 0.85),
          )}
        </g>
      ),
    },
    {
      depth: 5,
      base: 616,
      art: (
        <g>
          <Person x={900} y={612} s={1.75} shirt={BLUE} up="r" />
          <path
            d="M936 612V548Q936 540 944 540H1032Q1040 540 1040 548V612Z"
            fill="#54585f"
          />
          <path d="M930 536H1046V548H930Z" fill="#777c85" />
          <path d="M950 536V520Q950 502 988 502T1026 520V536Z" fill="#3f8a4f" />
          <ellipse cx="988" cy="514" rx="34" ry="11" fill="#5fb572" />
          <T x={988} y={584} s={19} c={INK} mid>
            Approve
          </T>
          <path
            d="M1078 612V484Q1078 450 1116 450T1154 484V612Z"
            fill="#d1495f"
          />
          <path
            d="M1072 612H1160V596H1072ZM1074 492H1158V482H1074Z"
            fill="#8e2d40"
          />
          <rect x="1092" y="504" width="48" height="9" rx="4" fill={NIGHT} />
          <rect x="1092" y="526" width="48" height="46" rx="2" fill="#fff8ea" />
          <path
            d="M1098 536H1134M1098 546H1128M1098 556H1132"
            stroke="#8f8a82"
            strokeWidth="3"
          />
          {letter(1116, 500, 0, "#fff8ea", 0.9)}
          <rect x="1088" y="506" width="56" height="12" rx="3" fill="#b83a50" />
        </g>
      ),
    },
    {
      depth: 9,
      base: 300,
      move: "fly",
      art: (
        <g>
          {[
            [812, 40, 1.3, -12],
            [330, -14, 0.9, 8],
            [860, 440, 0.8, -20],
          ].map(([x, y, s, r]) => (
            <g
              key={x}
              transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
            >
              <path d="M-34 4L38 -20L-6 24L-10 10Z" fill="#fff" />
              <path d="M-10 10L38 -20L-6 24Z" fill="#cfdcec" />
              <path d="M-34 4L38 -20L-10 10Z" fill="#eef3fa" />
            </g>
          ))}
        </g>
      ),
    },
  ],
};

/* 4. APIx: six cities on clouds, and a boarding pass */

const Island = ({
  x,
  y,
  s = 1,
  code,
  c,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  code: string;
  c: string;
  children: ReactNode;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g stroke="#8c6b48" strokeWidth="0.8">
      {children}
    </g>
    <path
      d="M-66 26C-88 26 -88 2 -66 2C-62 -10 -40 -10 -34 0C-18 -10 14 -8 22 0C34 -10 60 -6 60 4C84 2 86 26 62 26Z"
      fill="#fff"
    />
    <path d="M-66 26C-40 18 30 18 62 26Q30 34 0 32T-66 26Z" fill="#d5e6f2" />
    <Label x={0} y={19} w={48} c={c} t={NIGHT} s={15}>
      {code}
    </Label>
  </g>
);
const SAND = "#e6c38f";
const apix: World = {
  ground: (
    <g>
      <path
        d={
          range(13)
            .map((i) => `M${i * 100} 0Q${i * 100 + 30} 320 ${i * 100} 640`)
            .join("") +
          range(7)
            .map(
              (i) =>
                `M0 ${i * 100 + 10}Q600 ${i * 100 + 50} 1200 ${i * 100 + 10}`,
            )
            .join("")
        }
        fill="none"
        stroke="#a3cfe8"
        strokeWidth="1.5"
      />
      <g transform="translate(66 560)">
        <circle r="34" fill="none" stroke="#7fb4d3" strokeWidth="2.4" />
        <path d="M0 -44L7 0L0 44L-7 0ZM-44 0L0 -7L44 0L0 7Z" fill="#7fb4d3" />
        <T y={-48} s={13} c="#4f8fb5" mid>
          N
        </T>
      </g>
      <g fill="none" stroke="#1b4f8a" strokeWidth="2.6" strokeDasharray="8 7">
        <path d="M356 130Q220 150 176 270M356 130Q600 40 800 200M176 270Q220 380 372 392M356 130Q300 260 372 392M640 396Q560 220 356 130M372 392Q440 300 520 296" />
      </g>
    </g>
  ),
  pieces: [
    {
      depth: -8,
      base: 220,
      art: (
        <g>
          <circle cx="980" cy="20" r="46" fill="#ffd766" />
          <path
            d={range(12)
              .map(
                (i) =>
                  `M${(980 + Math.cos((i * Math.PI) / 6) * 56).toFixed(1)} ${(20 + Math.sin((i * Math.PI) / 6) * 56).toFixed(1)}L${(980 + Math.cos((i * Math.PI) / 6) * 72).toFixed(1)} ${(20 + Math.sin((i * Math.PI) / 6) * 72).toFixed(1)}`,
              )
              .join("")}
            stroke="#ffd766"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M20 130L90 20L136 70L190 -20L262 60L310 16L390 130Z"
            fill="#8fb3cf"
          />
          <path
            d="M68 54L90 20L110 42L98 40L88 52ZM168 16L190 -20L216 10L200 6L188 20ZM292 34L310 16L330 45L314 38Z"
            fill="#fff"
          />
          {cloud(560, 40, 1.8, "#fff", 0.9)}
          {cloud(1130, 130, 1.5, "#fff", 0.9)}
          {cloud(60, 200, 1.3, "#fff", 0.9)}
        </g>
      ),
    },
    {
      depth: -3,
      base: 300,
      art: (
        <g>
          <Island x={356} y={128} code="DEL" c={YELLOW} s={1.15}>
            <path
              d="M-30 4V-60H-12V-30Q0 -46 12 -30V-60H30V4H12V-20Q0 -34 -12 -20V4Z"
              fill={SAND}
            />
            <path
              d="M-34 -60H34V-68H-34ZM-26 -68H26V-76H-26ZM-10 -76H10V-82H-10Z"
              fill={light(SAND, 0.25)}
            />
            <path
              d="M-28 -50H-14M14 -50H28M-28 -10H-14M14 -10H28"
              stroke={dark(SAND, 0.3)}
              strokeWidth="2"
            />
          </Island>
          <Island x={802} y={210} code="CCU" c={ORANGE} s={1.1}>
            <path d="M-70 2V-10H70V2Z" fill="#7d8794" />
            <path
              d="M-40 2V-62M-30 2V-62M30 2V-62M40 2V-62"
              stroke="#5f6976"
              strokeWidth="5"
            />
            <path
              d="M-70 -10L-35 -62L0 -34L35 -62L70 -10M-35 -62Q0 -46 35 -62"
              fill="none"
              stroke="#5f6976"
              strokeWidth="4"
            />
            <path
              d={range(11)
                .map(
                  (i) =>
                    `M${-55 + i * 11} -10V${-10 - (28 - Math.abs(Math.abs(i * 11 - 55) - 32) * 0.7)}`,
                )
                .join("")}
              stroke="#7d8794"
              strokeWidth="1.8"
            />
          </Island>
        </g>
      ),
    },
    {
      depth: -1,
      base: 430,
      art: (
        <g>
          <Island x={176} y={284} code="BOM" c={ROSE} s={1.1}>
            <path d="M-44 4V-44H44V4H16V-18Q0 -38 -16 -18V4Z" fill="#d9a874" />
            <path d="M-48 -44H48V-51H-48Z" fill="#edc596" />
            <path
              d="M-46 -51V-70Q-41 -78 -36 -70V-51ZM36 -51V-70Q41 -78 46 -70V-51ZM-20 -51V-64Q-16 -70 -12 -64V-51ZM12 -51V-64Q16 -70 20 -64V-51Z"
              fill="#d9a874"
            />
            <path
              d="M-36 4V-14Q-30 -22 -24 -14V4ZM24 4V-14Q30 -22 36 -14V4Z"
              fill="#9c6f45"
            />
          </Island>
          <Island x={522} y={304} code="HYD" c={LEAF} s={1.05}>
            <path d="M-34 4V-44H34V4H14V-14Q0 -34 -14 -14V4Z" fill="#ecd9b0" />
            <path d="M-38 -44H38V-50H-38ZM-28 -50H28V-58H-28Z" fill="#d8bf8a" />
            <path d="M-40 4V-84H-28V4ZM28 4V-84H40V4Z" fill="#ecd9b0" />
            <path
              d="M-42 -84Q-34 -102 -26 -84ZM26 -84Q34 -102 42 -84ZM-42 -60H-26V-56H-42ZM26 -60H42V-56H26Z"
              fill="#d8bf8a"
            />
          </Island>
          <Island x={372} y={408} code="BLR" c={VIOLET} s={1.05}>
            <path d="M-58 4V-28H58V4Z" fill="#dcd6c8" />
            <path d="M-20 4V-36H20V4ZM-24 -36H24L0 -48Z" fill="#c9c1ae" />
            <path
              d="M-14 -46Q-14 -64 0 -66T14 -46ZM-56 -28Q-50 -40 -44 -28ZM44 -28Q50 -40 56 -28Z"
              fill="#b9ae96"
            />
            <path
              d={range(12)
                .map((i) => `M${-54 + i * 10} 2V-24`)
                .join("")}
              stroke="#a89d85"
              strokeWidth="2.6"
            />
          </Island>
          <Island x={640} y={410} code="MAA" c={TEAL} s={1.05}>
            <path d="M-12 4L-8 -78H8L12 4Z" fill="#d1495f" />
            <path
              d="M-11 -14H11L10 -32H-10ZM-9 -48H9L8.5 -62H-8.5Z"
              fill="#fff"
            />
            <path
              d="M-11 -78H11V-84H-11ZM-7 -84V-96H7V-84ZM-10 -96L0 -106L10 -96Z"
              fill="#54585f"
            />
            <path
              d="M24 4V-26M24 -26Q12 -36 6 -26M24 -26Q30 -40 42 -30M24 -26Q18 -42 28 -44M24 -26Q36 -28 40 -18"
              stroke="#4f8a4a"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
          </Island>
        </g>
      ),
    },
    {
      depth: 1,
      base: 430,
      art: (
        <g>
          <path d="M1120 440L1128 60H1156L1164 440Z" fill="#e8edf2" />
          <path
            d="M1122 340H1162M1123 260H1161M1125 180H1159"
            stroke="#a9b7c4"
            strokeWidth="4"
          />
          <path d="M1096 62L1108 10H1176L1188 62Z" fill="#33588d" />
          <path
            d="M1112 14L1106 58M1130 12V60M1154 12V60M1172 14L1178 58"
            stroke="#e8edf2"
            strokeWidth="4"
          />
          <path
            d="M1102 10H1182V0H1102ZM1090 62H1194V72H1090Z"
            fill="#e8edf2"
          />
          <path
            d="M1142 0V-40M1130 -28H1154"
            stroke="#54585f"
            strokeWidth="4"
          />
          <circle cx="1142" cy="-42" r="5" fill="#d1495f" />
          <path
            d="M880 440V404M1080 440V404"
            stroke="#54585f"
            strokeWidth="9"
          />
          <rect
            x="850"
            y="238"
            width="258"
            height="172"
            rx="8"
            fill="#1c1e22"
          />
          <T x={864} y={260} s={16} c={YELLOW}>
            30 fares a day
          </T>
          <circle cx="1090" cy="254" r="5" fill={LEAF} />
          <Shot
            src="apix/03-price-trail"
            x={860}
            y={270}
            w={238}
            h={130}
            b={0}
          />
        </g>
      ),
    },
    {
      depth: 9,
      base: 200,
      move: "fly",
      art: (
        <g>
          <path
            d="M56 36Q96 20 136 36T216 36L292 30V72L216 78Q176 94 136 78T56 78L72 57Z"
            fill={YELLOW}
          />
          <T x={184} y={61.5} s={14} mid>
            6 routes, 5 booking windows
          </T>
          <path d="M292 51L470 44" stroke="#54585f" strokeWidth="2" />
          <g transform="translate(610 34) rotate(-7) scale(3.5)">
            <path d="M8 -8L-6 -24H1L20 -8Z" fill="#2c5a94" />
            <path
              d="M-36 -2Q-34 -9 -18 -9H22Q36 -8 38 0Q36 6 22 6H-22Z"
              fill="#fff"
            />
            <path d="M-34 1Q-10 7 22 6Q34 5 37.5 1Q30 3 22 3Z" fill="#d5dfe8" />
            <path d="M-36 -2L-43 -21H-34L-22 -8Z" fill="#2c5a94" />
            <path d="M-39 -10L-36.5 -4L-27 -7L-31 -14Z" fill={YELLOW} />
            <path d="M-32 1L-43 5H-34L-24 4Z" fill="#1f4474" />
            <path d="M6 1L-16 23H-7L20 3Z" fill="#3b73b5" />
            <path d="M-20 1.5H35" stroke={YELLOW} strokeWidth="1.6" />
            <path
              d={range(13)
                .map((i) => `M${-18 + i * 3.4} -4h1.8`)
                .join("")}
              stroke="#33588d"
              strokeWidth="2.4"
            />
            <path d="M28 -6Q33 -5 35.5 -2.5H28Z" fill="#33588d" />
            <path d="M-22 -7V4M25 -7V5" stroke="#b9c6d1" strokeWidth="0.5" />
            <ellipse cx="0" cy="12" rx="6" ry="3" fill={STEEL} />
            <path d="M5 9.5a2 2.8 0 0 1 0 5" fill="#54585f" />
          </g>
        </g>
      ),
    },
    {
      depth: 3,
      base: 624,
      art: (
        <g>
          <path
            d="M104 440H1096Q1110 440 1110 454V508A16 16 0 0 0 1110 540V600Q1110 614 1096 614H104Q90 614 90 600V540A16 16 0 0 0 90 508V454Q90 440 104 440Z"
            fill="#fff"
          />
          <path
            d="M104 440H1096Q1110 440 1110 454V466H90V454Q90 440 104 440Z"
            fill="#1b4f8a"
          />
          <T x={128} y={458} s={13} c="#fff">
            Boarding pass
          </T>
          <T x={888} y={458} s={13} c="#fff">
            Delhi to Mumbai
          </T>
          <path
            d="M864 470V612"
            stroke="#a9c3d8"
            strokeWidth="3"
            strokeDasharray="7 7"
          />
          <T x={886} y={514} s={31} c="#12263c">
            DEL
          </T>
          <T x={1008} y={514} s={31} c="#12263c">
            BOM
          </T>
          <g transform="translate(976 503) scale(.36)">
            <path
              d="M-36 -2Q-34 -9 -18 -9H22Q36 -8 38 0Q36 6 22 6H-22ZM-36 -2L-42 -20H-33L-22 -8ZM4 1L-14 24H-4L20 3ZM8 -8L-6 -24H1L20 -8Z"
              fill="#1b4f8a"
            />
          </g>
          <T x={886} y={542} s={13} c="#5d7488">
            Cheapest 21 days before
          </T>
          <path
            d={range(48)
              .map((i) => `M${888 + i * 4.3} 556V598`)
              .filter((_, i) => (i * 7) % 5 !== 1)
              .join("")}
            stroke="#12263c"
            strokeWidth="2.2"
          />
        </g>
      ),
    },
    {
      depth: 7,
      base: 634,
      art: (
        <g>
          <path
            d="M1108 634V560Q1108 552 1116 552H1160Q1168 552 1168 560V634Z"
            fill={ORANGE}
          />
          <path
            d="M1108 574H1168M1108 616H1168"
            stroke={dark(ORANGE, 0.25)}
            strokeWidth="5"
          />
          <path
            d="M1124 552V524H1152V552"
            fill="none"
            stroke="#54585f"
            strokeWidth="5"
          />
          <circle cx="1124" cy="595" r="8" fill="#d1495f" />
          <path
            d="M1138 588h20v14h-20Z"
            fill={YELLOW}
            transform="rotate(-8 1148 595)"
          />
        </g>
      ),
    },
  ],
};

/* 5. Samiksha: the council meets, and the newspaper reports */

const Horns = () => (
  <path
    d="M-15 -34Q-32 -36 -29 -56Q-22 -46 -8 -38ZM15 -34Q32 -36 29 -56Q22 -46 8 -38Z"
    fill={INK}
  />
);
const Ears = () => (
  <g>
    {[-14, 14].map((x) => (
      <g key={x}>
        <circle cx={x} cy="-37" r="8" fill="#b3661f" />
        <circle cx={x} cy="-37" r="4" fill="#f4d3a8" />
      </g>
    ))}
  </g>
);
const samiksha: World = {
  ground: (
    <g>
      <path
        d={range(12)
          .map((r) =>
            range(20)
              .map((c) =>
                (r + c) % 2 ? `M${c * 62 - 20} ${400 + r * 22}h62v22h-62Z` : "",
              )
              .join(""),
          )
          .join("")}
        fill="#c6d7ba"
      />
      <ellipse cx="396" cy="560" rx="360" ry="66" fill="#8c3f4b" />
      <ellipse
        cx="396"
        cy="560"
        rx="336"
        ry="56"
        fill="none"
        stroke={GOLD}
        strokeWidth="4"
      />
    </g>
  ),
  pieces: [
    {
      depth: -7,
      base: 420,
      art: (
        <g>
          <path d="M30 60L396 -66L762 60Z" fill="#f4efe2" />
          <path d="M84 52L396 -52L708 52Z" fill="#dcd4bf" />
          <circle
            cx="396"
            cy="14"
            r="30"
            fill="#f4efe2"
            stroke="#b9ae96"
            strokeWidth="4"
          />
          <path
            d="M382 22V12M392 22V4M402 22V8M412 22V-2"
            stroke="#3f6b57"
            strokeWidth="6"
          />
          <path d="M24 60H768V84H24Z" fill="#fffaf0" />
          <T x={396} y={79} s={17} c="#3f6b57" mid>
            Every claim shows its source
          </T>
          <path d="M44 84H748V420H44Z" fill="#3f6b57" />
          <path
            d={range(18)
              .map((i) => `M${64 + i * 40} 84V420`)
              .join("")}
            stroke="#386050"
            strokeWidth="12"
          />
          {[56, 160, 594, 698].map((x) => (
            <g key={x}>
              <path d={`M${x} 104H${x + 40}V400H${x}Z`} fill="#f4efe2" />
              <path
                d={`M${x + 8} 104V400M${x + 16} 104V400M${x + 24} 104V400M${x + 32} 104V400`}
                stroke="#d5cdb8"
                strokeWidth="3"
              />
              <path
                d={`M${x - 7} 88H${x + 47}V104H${x - 7}ZM${x - 7} 400H${x + 47}V420H${x - 7}Z`}
                fill="#fffaf0"
              />
            </g>
          ))}
          <Shot
            src="samiksha/04-council"
            x={222}
            y={106}
            w={350}
            h={206}
            frame="#1c1e22"
            b={8}
          />
        </g>
      ),
    },
    {
      depth: -3,
      base: 470,
      art: (
        <g>
          {(
            [
              ["Fundamentals", 236, "bar", BLUE],
              ["Earnings call", 396, "sound", VIOLET],
              ["News", 556, "doc", TEAL],
            ] as const
          ).map(([n, x, i, c]) => (
            <g key={n}>
              <path
                d={`M${x - 34} 462V356Q${x - 34} 336 ${x} 336T${x + 34} 356V462Z`}
                fill="#7a2e3a"
              />
              <path
                d={`M${x - 26} 462V360Q${x - 26} 344 ${x} 344T${x + 26} 360V462Z`}
                fill="#93404c"
              />
              <Bot x={x} y={450} s={1.25} c={c} i={i} />
            </g>
          ))}
          <path
            d="M150 432Q396 408 642 432V486Q396 460 150 486Z"
            fill="#6b4630"
          />
          <path d="M144 426Q396 400 648 426V438Q396 412 144 438Z" fill={WOOD} />
          {(
            [
              ["Fundamentals", 236, 456],
              ["Earnings call", 396, 450],
              ["News", 556, 456],
            ] as const
          ).map(([n, x, y]) => (
            <Label key={n} x={x} y={y + 3} w={104} c={GOLD} t={NIGHT} s={14}>
              {n}
            </Label>
          ))}
        </g>
      ),
    },
    {
      depth: 2,
      base: 604,
      art: (
        <g>
          <Bot x={112} y={552} s={2} c="#5a78d8" i="bar" f={-1}>
            <Horns />
          </Bot>
          <Bot x={676} y={552} s={2} c={ORANGE} i="doc">
            <Ears />
          </Bot>
          {(
            [
              ["The case for", 112, "#3f5cb8"],
              ["The case against", 676, "#b3661f"],
            ] as const
          ).map(([n, x, c]) => (
            <g key={n}>
              <path
                d={`M${x - 66} 536H${x + 66}L${x + 54} 606H${x - 54}Z`}
                fill="#6b4630"
              />
              <path d={`M${x - 72} 526H${x + 72}V538H${x - 72}Z`} fill={WOOD} />
              <path
                d={`M${x - 50} 546H${x + 50}L${x + 42} 596H${x - 42}Z`}
                fill={c}
              />
              <T x={x} y={576} s={13} c={INK} mid>
                {n}
              </T>
              <path
                d={`M${x + 34} 526Q${x + 40} 506 ${x + 24} 498`}
                stroke={NIGHT}
                strokeWidth="3"
                fill="none"
              />
              <circle cx={x + 22} cy="497" r="6" fill={NIGHT} />
            </g>
          ))}
        </g>
      ),
    },
    {
      depth: 4,
      base: 622,
      art: (
        <g>
          <path d="M300 614L318 568H474L492 614Z" fill="#54361f" />
          <path d="M306 560H486V572H306Z" fill={WOOD} />
          <path
            d="M392 560V478H400V560ZM376 560H416L408 552H384Z"
            fill={GOLD}
          />
          <circle cx="396" cy="474" r="8" fill={GOLD} />
          <Label x={396} y={597} w={150} c="#f4efe2" t={NIGHT} s={14}>
            No buy or sell tips
          </Label>
        </g>
      ),
    },
    {
      depth: 4,
      base: 622,
      move: "tilt",
      art: (
        <g stroke={GOLD} fill="none" strokeWidth="5">
          <path d="M318 484H474" strokeLinecap="round" />
          <path
            d="M320 484L298 528H342ZM472 484L450 528H494Z"
            strokeWidth="2"
          />
          <path
            d="M292 528Q320 552 348 528ZM444 528Q472 552 500 528Z"
            fill={GOLD}
            strokeWidth="1"
          />
          <path
            d="M304 526V508H332V526ZM308 508V500H336V508ZM458 526V510H486V526Z"
            fill="#fffaf0"
            stroke="#8f8a82"
            strokeWidth="1.5"
          />
        </g>
      ),
    },
    {
      depth: 0,
      base: 606,
      art: (
        <g>
          <path d="M786 40H1146L1152 604H780Z" fill="#cfc8b6" />
          <path d="M776 30H1140V598H776Z" fill="#fbf7ec" />
          <T x={958} y={78} s={37} c="#1a2a1f" mid>
            The bottom line
          </T>
          <path
            d="M798 90H1118M798 114H1118M798 118H1118"
            stroke="#1a2a1f"
            strokeWidth="1.6"
          />
          <T x={800} y={107} s={12} c="#5d6a5f">
            Written for first-time investors
          </T>
          <T x={1052} y={107} s={12} c="#5d6a5f">
            6 briefings
          </T>
          <path d="M798 398H1118" stroke="#1a2a1f" strokeWidth="1.6" />
          <Shot
            src="samiksha/06-verdict"
            x={802}
            y={410}
            w={312}
            h={142}
            frame="#1a2a1f"
            b={2}
          />
          <T x={800} y={574} s={13} c="#5d6a5f">
            Educational. Not investment advice.
          </T>
          <path d="M1140 560L1104 598H1140Z" fill="#d9e6cf" />
          <path d="M1104 598L1108 564L1140 560Z" fill="#e8e1cd" />
        </g>
      ),
    },
    {
      depth: 7,
      base: 634,
      art: (
        <g>
          <Bot x={246} y={630} s={1.15} c={ROSE} i="shield">
            <path
              d="M-34 -4L-22 -8L-10 -4Q-10 16 -22 22Q-34 16 -34 -4Z"
              fill="#5a78b8"
              stroke={INK}
              strokeWidth="2"
            />
          </Bot>
          <Label x={246} y={633} w={50} c={NIGHT} t={INK} s={13}>
            Risk
          </Label>
          <Bot x={552} y={630} s={1.15} c={GOLD} i="star">
            <path
              d="M-13 -37V-54H13V-37ZM-20 -37H20"
              fill={NIGHT}
              stroke={NIGHT}
              strokeWidth="4"
            />
          </Bot>
          <Label x={552} y={633} w={56} c={NIGHT} t={INK} s={13}>
            Chief
          </Label>
          <g transform="translate(24 634)">
            {[
              ["#a3203f", 0],
              ["#33588d", -17],
              ["#e9b64f", -34],
            ].map(([c, y], i) => (
              <g key={i}>
                <rect
                  x={-14 + i * 4}
                  y={Number(y) - 17}
                  width="70"
                  height="16"
                  rx="2"
                  fill={String(c)}
                />
                <path
                  d={`M${-10 + i * 4} ${Number(y) - 5}h64`}
                  stroke="#fffaf0"
                  strokeWidth="5"
                />
              </g>
            ))}
          </g>
        </g>
      ),
    },
  ],
};

/* 6. Waffle Da!: the late-night stall */

const Waffle = ({
  x,
  y,
  s = 1,
  top = true,
}: {
  x: number;
  y: number;
  s?: number;
  top?: boolean;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-52 -6Q-52 -26 0 -26T52 -6V6Q52 24 0 24T-52 6Z" fill="#b8742f" />
    <ellipse cy="-6" rx="52" ry="18" fill="#e8ad5a" />
    <path
      d="M-44 -14L20 11M-28 -20L38 6M-8 -23L49 -1M44 -14L-20 11M28 -20L-38 6M8 -23L-49 -1"
      stroke="#b8742f"
      strokeWidth="3"
    />
    <path
      d={range(9)
        .map(
          (i) => `M${-46 + i * 11.5} ${6 + Math.sin((i / 8) * Math.PI) * 11}v7`,
        )
        .join("")}
      stroke="#8f5620"
      strokeWidth="3"
    />
    {top && (
      <path
        d="M-34 -14Q-20 -26 4 -23Q32 -24 38 -12Q34 -5 28 -7Q28 12 22 12T16 -4Q2 2 -6 -3Q-8 16 -14 16T-20 -4Q-32 -4 -34 -14Z"
        fill="#4f2614"
      />
    )}
  </g>
);
const waffle: World = {
  ground: (
    <g>
      <g fill="none" stroke="#5a3525" strokeWidth="2.4">
        {range(28).map((i) => (
          <g
            key={i}
            transform={`translate(${40 + ((i * 173) % 1150)} ${24 + ((i * 91) % 600)}) rotate(${((i * 37) % 70) - 35})`}
          >
            {i % 3 === 0 && (
              <path d="M-18 -18H18V18H-18ZM-6 -18V18M6 -18V18M-18 -6H18M-18 6H18" />
            )}
            {i % 3 === 1 && (
              <path d="M-16 -4Q-16 -18 0 -18T16 -4ZM-18 0H18M-16 4H16Q16 14 8 14H-8Q-16 14 -16 4Z" />
            )}
            {i % 3 === 2 && (
              <path d="M-10 -10L-6 20H6L10 -10ZM-13 -10H13M2 -10L7 -24" />
            )}
          </g>
        ))}
      </g>
      <path d="M0 560H1200V640H0Z" fill="#23262c" />
      <path
        d="M0 602H1200"
        stroke={GOLD}
        strokeWidth="4"
        strokeDasharray="34 24"
      />
      <path d="M0 556H1200V564H0Z" fill="#8f8a82" />
    </g>
  ),
  pieces: [
    {
      depth: -8,
      base: 330,
      art: (
        <g>
          <path
            d="M0 330V120Q130 60 270 120T560 90T860 110T1200 70V330Z"
            fill="#1d2538"
          />
          <circle cx="600" cy="20" r="34" fill="#fff0cf" />
          <circle cx="590" cy="12" r="7" fill="#e6d3a6" />
          <circle cx="612" cy="32" r="9" fill="#e6d3a6" />
          {[
            [10, 150, 90],
            [104, 90, 110],
            [286, 70, 120],
            [410, 130, 90],
            [690, 60, 116],
            [1090, 90, 110],
          ].map(([x, y, w], k) => (
            <g key={x}>
              <path
                d={`M${x} ${y}H${x + w}V330H${x}Z`}
                fill={["#4b3f63", "#3d4a6b", "#5b4660"][k % 3]}
              />
              <path
                d={`M${x - 5} ${y - 8}H${x + w + 5}V${y + 2}H${x - 5}Z`}
                fill="#2c3247"
              />
              {range(Math.min(6, Math.floor((300 - y) / 32))).map((r) =>
                range(Math.floor(w / 24)).map((c) => (
                  <rect
                    key={`${r}${c}`}
                    x={x + 9 + c * 24}
                    y={y + 14 + r * 32}
                    width="13"
                    height="18"
                    rx="1.5"
                    fill={(r * 3 + c * 5 + k) % 4 ? "#ffd98a" : "#2c3247"}
                  />
                )),
              )}
            </g>
          ))}
          <T x={346} y={62} s={15} c="#ffd98a" mid>
            Hostel
          </T>
        </g>
      ),
    },
    {
      depth: -4,
      base: 556,
      art: (
        <g>
          <path
            d="M40 40Q400 130 760 44T1190 40"
            fill="none"
            stroke={NIGHT}
            strokeWidth="2.4"
          />
          {range(28).map((i) => {
            const x = 52 + i * 41;
            const y =
              x < 760
                ? 40 + Math.sin(((x - 40) / 720) * Math.PI) * 44
                : 42 + Math.sin(((x - 760) / 430) * Math.PI) * 20;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y + 10}
                  r="13"
                  fill="#ffe9b8"
                  opacity="0.18"
                />
                <circle
                  cx={x}
                  cy={y + 10}
                  r="5.5"
                  fill={["#ffe39a", ROSE, "#ffe39a", ORANGE][i % 4]}
                />
              </g>
            );
          })}
          <path d="M826 556V190H1168V556Z" fill="#7a3f22" />
          <path
            d={range(15)
              .map((i) => `M${838 + i * 23.5} 190V556`)
              .join("")}
            stroke="#693419"
            strokeWidth="5"
          />
          <path d="M844 268H1150V430H844Z" fill="#2c1810" />
          <path d="M844 306H1010V312H844ZM844 352H1010V358H844Z" fill={WOOD} />
          {range(7).map((i) => (
            <g key={i}>
              <rect
                x={852 + i * 22}
                y={286 - (i % 2) * 6}
                width="15"
                height={20 + (i % 2) * 6}
                rx="3"
                fill={[ROSE, "#ffe39a", LEAF, "#fff"][i % 4]}
              />
              <rect
                x={852 + i * 22}
                y={334 + (i % 2) * 4}
                width="16"
                height={18 - (i % 2) * 4}
                rx="2"
                fill={[ORANGE, "#fff", "#8a4a24"][i % 3]}
              />
            </g>
          ))}
          <Shot
            src="waffle-da/02-menu"
            x={1024}
            y={280}
            w={116}
            h={78}
            frame={GOLD}
            b={4}
          />
          <Person x={944} y={520} s={2.5} shirt="#fff" up="r" />
          <path
            d="M922 372Q910 344 934 338Q944 320 960 336Q984 338 968 372Z"
            fill="#fff"
          />
          <path d="M930 412H960V460H930Z" fill={ORANGE} />
          <path
            d="M1040 430V404Q1040 392 1052 392H1118Q1130 392 1130 404V430Z"
            fill="#54585f"
          />
          <path d="M1040 392L1052 360H1130L1130 392Z" fill="#3a3e44" />
          <path
            d={range(4)
              .map((r) =>
                range(5)
                  .map((c) => `M${1060 + c * 13} ${366 + r * 6}h8v3h-8Z`)
                  .join(""),
              )
              .join("")}
            fill="#777c85"
          />
          <path d="M832 430H1162V448H832Z" fill="#e0a04c" />
          <path d="M838 448H1156V556H838Z" fill="#8a4a24" />
          <path
            d={range(8)
              .map((i) => `M${846 + i * 40} 456h30v92h-30Z`)
              .join("")}
            fill="#9c5a30"
          />
        </g>
      ),
    },
    {
      depth: -2,
      base: 556,
      art: (
        <g>
          {range(10).map((i) => (
            <path
              key={i}
              d={`M${808 + i * 38} 188h38v48q-19 18 -38 0Z`}
              fill={i % 2 ? "#fbead0" : ORANGE}
            />
          ))}
          <path d="M802 178H1194V192H802Z" fill="#54361f" />
          <rect
            x="872"
            y="96"
            width="250"
            height="78"
            rx="10"
            fill="#23140d"
            stroke={GOLD}
            strokeWidth="5"
          />
          <text
            x="997"
            y="151"
            textAnchor="middle"
            fontSize="38"
            fontWeight="700"
            fontStyle="italic"
            fill="#ffc27a"
            style={{ fontFamily: "var(--g-display)" }}
          >
            Waffle Da!
          </text>
          {range(14).map((i) => (
            <circle
              key={i}
              cx={882 + i * 17.7}
              cy="104"
              r="2.6"
              fill="#ffe39a"
            />
          ))}
          <path
            d="M900 178V170M1094 178V170"
            stroke="#54361f"
            strokeWidth="7"
          />
        </g>
      ),
    },
    {
      depth: 0,
      base: 566,
      art: (
        <g>
          <path
            d="M340 540L322 590H340L360 540ZM712 540L730 590H748L730 540Z"
            fill="#6b4630"
          />
          <rect x="316" y="118" width="440" height="430" rx="10" fill={WOOD} />
          <rect
            x="316"
            y="118"
            width="440"
            height="430"
            rx="10"
            fill="none"
            stroke="#7b5334"
            strokeWidth="4"
          />
          <rect
            x="332"
            y="134"
            width="408"
            height="398"
            rx="4"
            fill="#20261f"
          />
          <path
            d="M344 520Q420 500 520 516T728 506M350 150Q440 160 520 148"
            stroke="#fff"
            strokeWidth="8"
            opacity="0.045"
            fill="none"
          />
          <path d="M484 118V96M588 118V96" stroke="#54361f" strokeWidth="5" />
          <path d="M470 84H602V108H470Z" fill={ORANGE} />
          <T x={536} y={102} s={16} mid>
            Open late
          </T>
          <g opacity="0.88">
            {["Waffles", "Burgers", "Shakes", "Pasta"].map((n, i) => (
              <T
                key={n}
                x={352 + (i % 2) * 116}
                y={472 + Math.floor(i / 2) * 32}
                s={21}
                c={[ORANGE, "#fbead0", ROSE, LEAF][i]}
              >
                {n}
              </T>
            ))}
          </g>
          <g
            fill="none"
            stroke="#fbead0"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          >
            <path d="M660 470H712V518H660ZM677 470V518M694 470V518M660 486H712M660 502H712" />
            <path d="M610 484L616 520H636L642 484ZM606 484H646M630 484L638 462M612 498H640" />
          </g>
          <path d="M350 532h26v6h-26ZM392 531h16v7h-16Z" fill="#fff" />
        </g>
      ),
    },
    {
      depth: 2,
      base: 590,
      art: (
        <g transform="rotate(-3 170 320)">
          <rect x="64" y="76" width="222" height="478" rx="28" fill="#0c0d0f" />
          <rect x="60" y="72" width="222" height="478" rx="28" fill="#23262c" />
          <clipPath id="wb-phone">
            <rect x="70" y="82" width="202" height="458" rx="20" />
          </clipPath>
          <g clipPath="url(#wb-phone)">
            <Shot
              src="waffle-da/04-phone-view"
              x={70}
              y={82}
              w={202}
              h={458}
              b={0}
            />
          </g>
          <rect x="138" y="90" width="66" height="14" rx="7" fill="#0c0d0f" />
          <path
            d="M282 160V210M60 170V190M60 204V240"
            stroke="#54585f"
            strokeWidth="4"
          />
        </g>
      ),
    },
    {
      depth: 5,
      base: 400,
      move: "ping",
      art: (
        <g>
          <rect x="26" y="128" width="214" height="54" rx="14" fill="#fbead0" />
          <rect x="36" y="138" width="34" height="34" rx="9" fill={ORANGE} />
          <path
            d="M43 145H63V165H43ZM50 145V165M56.5 145V165M43 152H63M43 158.5H63"
            fill="none"
            stroke="#8a4a24"
            strokeWidth="2.4"
          />
          <T x={80} y={152} s={14}>
            Order on the way
          </T>
          <T x={80} y={170} s={12} c="#8a6a55">
            100+ live orders
          </T>
        </g>
      ),
    },
    {
      depth: 5,
      base: 628,
      art: (
        <g>
          <ellipse cx="1090" cy="620" rx="88" ry="13" fill="#fff" />
          <Waffle x={1090} y={598} s={1.25} top={false} />
          <Waffle x={1086} y={568} s={1.18} top={false} />
          <Waffle x={1092} y={538} s={1.1} />
          <circle cx="1080" cy="502" r="21" fill="#fbead0" />
          <path
            d="M1059 506Q1064 520 1070 511Q1078 522 1086 511Q1096 520 1101 505Z"
            fill="#fbead0"
          />
          <path
            d="M1112 516Q1098 496 1112 486Q1128 484 1130 498Q1126 514 1112 516Z"
            fill="#d8394e"
          />
          <path
            d="M1106 488L1116 480L1124 488M1116 484V474"
            stroke={LEAF}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M1110 496v2M1118 498v2M1114 506v2"
            stroke="#ffe39a"
            strokeWidth="2"
          />
          <path d="M934 622L926 536H982L974 622Z" fill="#f4c4cb" />
          <path d="M928 560H980L978 580H930Z" fill="#fff" />
          <path d="M920 536H988V526H920Z" fill="#fff" />
          <path d="M930 526Q954 490 978 526Z" fill="#fff" opacity="0.9" />
          <path d="M962 514L976 476" stroke="#d1495f" strokeWidth="6" />
          <circle cx="950" cy="502" r="6" fill="#d8394e" />
        </g>
      ),
    },
    {
      depth: 8,
      base: 636,
      move: "drive",
      art: (
        <g transform="translate(560 632) scale(1.5)">
          <path d="M-58 -62H-18V-24H-58Z" fill={ORANGE} />
          <path d="M-58 -62H-18V-55H-58Z" fill={dark(ORANGE, 0.25)} />
          <T x={-38} y={-35} s={12} mid>
            Da!
          </T>
          <path
            d="M-54 -14Q-52 -28 -34 -28H8L20 -14H32L46 -52L52 -50L40 -10H-46Q-54 -8 -54 -14Z"
            fill={INK}
          />
          <path d="M-34 -28H4V-34Q-14 -38 -34 -34Z" fill="#23262c" />
          <path
            d="M-10 -33L8 -30L10 -14H22"
            stroke="#33588d"
            strokeWidth="9"
            fill="none"
            strokeLinejoin="round"
          />
          <path d="M-16 -32Q-18 -62 -6 -66T10 -56L6 -32Z" fill="#d1495f" />
          <path
            d="M2 -58L18 -48L42 -54"
            stroke="#d1495f"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="4" cy="-78" r="12" fill={GOLD} />
          <path d="M4 -82H17V-74H6Z" fill="#33588d" />
          <path
            d="M38 -54H54"
            stroke="#23262c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="49" cy="-43" r="5" fill="#ffe39a" />
          <path d="M53 -46L104 -62V-20L53 -38Z" fill="#ffe39a" opacity="0.25" />
          {[-38, 42].map((x) => (
            <g key={x}>
              <circle cx={x} cy="-10" r="12" fill="#0c0d0f" />
              <circle cx={x} cy="-10" r="6" fill={STEEL} />
              <path
                d={`M${x - 6} -10h12M${x} -16v12`}
                stroke="#54585f"
                strokeWidth="1.5"
              />
            </g>
          ))}
          <path
            d="M-68 -20H-90M-66 -30H-82M-66 -10H-78"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      ),
    },
  ],
};

export const WORLDS: Record<string, World> = {
  parakh,
  "agent-fleet": fleet,
  "outreach-agent": outreach,
  apix,
  samiksha,
  "waffle-da": waffle,
};
