import Link from "next/link";
import type { ReactNode } from "react";
import { ACTIVITY } from "@/data/home";
import {
  cloud,
  dark,
  LEAF_PATH,
  light,
  mix,
  range,
  Robot,
} from "./release-scenes";

/**
 * The desk of the About section: five drawings that lie on each other, in a 1240 x 700 view.
 * Each object is an `Obj` with a text about a true fact. An object with a `slug` opens that project.
 */
const INK = "#eeeae3";
const NIGHT = "#141518";
const GOLD = "#e9b64f";
const LEAF = "#9cc28d";
const ROSE = "#ee7f93";
const ORANGE = "#f0a35e";
const BLUE = "#7db4ff";
const VIOLET = "#c9a6ff";
const TEAL = "#8fd0e6";
const STEEL = "#b9b3a8";
const WOOD = "#a07048";
const SKIN = "#d9a47c";
export const WALL = "#3a4c6d";

/** [name, colour, text] of each tool in the statement. The projects are from `projects.json`. */
export const TOOLS: [string, string, string][] = [
  ["Claude", ORANGE, "Agent Fleet runs on Claude Code."],
  ["MCP", ROSE, "Outreach Agent and Agent Fleet use it."],
  ["LangGraph", VIOLET, "It connects the four agents of Parakh."],
  ["FastAPI", TEAL, "It serves Parakh, Agent Fleet, Samiksha and APIx."],
  ["Next.js", GOLD, "Parakh, Outreach Agent and Rawbin.in are built with it."],
  [
    "Supabase",
    LEAF,
    "It holds the data of Parakh, Outreach Agent and Waffle Da!",
  ],
];

type ObjProps = {
  name: string;
  say: string;
  slug?: string;
  at?: string;
  children: ReactNode;
};
function Obj({ name, say, slug, at, children }: ObjProps) {
  const inside = (
    <g className="g-desk-obj" data-name={name} data-say={say}>
      <g className="g-cut-drop">{children}</g>
    </g>
  );
  return (
    <g transform={at} aria-hidden={slug ? undefined : true}>
      {slug ? (
        <Link
          href={`/projects/${slug}`}
          aria-label={`${name}: open the project`}
        >
          {inside}
        </Link>
      ) : (
        inside
      )}
    </g>
  );
}

type TProps = {
  x?: number;
  y?: number;
  s: number;
  c?: string;
  w?: number;
  mid?: boolean;
  mono?: boolean;
  children: ReactNode;
};
const T = ({
  x = 0,
  y = 0,
  s,
  c = NIGHT,
  w = 600,
  mid,
  mono,
  children,
}: TProps) => (
  <text
    x={x}
    y={y}
    fontSize={s}
    fill={c}
    fontWeight={w}
    textAnchor={mid ? "middle" : undefined}
    style={{ fontFamily: mono ? "var(--g-mono)" : "var(--g-display)" }}
    xmlSpace="preserve"
  >
    {children}
  </text>
);
const lines = (x: number, y: number, widths: number[], gap: number) =>
  widths.map((w, i) => `M${x} ${y + i * gap}h${w}`).join("");

function Pot({
  x,
  y,
  s = 1,
  c = "#b8653f",
  kind = 0,
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
  kind?: 0 | 1 | 2;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === 0 &&
        [-68, -44, -20, 4, 28, 52, 74].map((r, i) => (
          <g
            key={r}
            transform={`translate(0 -14) rotate(${r}) scale(${1 + (i % 2) * 0.35})`}
          >
            <path d={LEAF_PATH} fill={i % 2 ? LEAF : dark(LEAF, 0.28)} />
            <path d="M0 -2V-18" stroke={dark(LEAF, 0.5)} strokeWidth="0.8" />
          </g>
        ))}
      {kind === 1 && (
        <g>
          <path
            d="M-8 -15Q-11 -42 0 -44Q11 -42 8 -15Z"
            fill={dark(LEAF, 0.3)}
          />
          <path
            d="M-4 -17Q-6 -36 -3 -42M0 -17V-43M4 -17Q6 -36 3 -42"
            stroke={dark(LEAF, 0.5)}
            strokeWidth="1"
            fill="none"
          />
          <path
            d={range(5)
              .map(
                (i) =>
                  `M-9 ${-20 - i * 5}l-3 -2M9 ${-20 - i * 5}l3 -2M0 ${-20 - i * 5}l0 -3`,
              )
              .join("")}
            stroke={INK}
            strokeWidth="0.8"
          />
          <circle cy="-45" r="3.4" fill={ROSE} />
        </g>
      )}
      {kind === 2 && (
        <g fill="none" stroke={dark(LEAF, 0.2)} strokeWidth="1.4">
          <path d="M-4 -16C-14 -26 -20 -8 -19 14M4 -16C16 -26 21 -4 19 26M0 -16C-2 -28 8 -30 12 -26" />
          {[
            [-15, -13],
            [-19, -3],
            [-19, 8],
            [17, -11],
            [20, 1],
            [20, 13],
            [19, 24],
            [12, -26],
            [-6, -20],
          ].map(([a, b]) => (
            <path
              key={`${a}${b}`}
              d={`M${a} ${b}q-6 1 -5 7q6 0 5 -7Z`}
              fill={LEAF}
              stroke="none"
            />
          ))}
        </g>
      )}
      <path d="M-9 -15H9L7 0H-7Z" fill={c} />
      <path d="M-10.5 -18H10.5V-13H-10.5Z" fill={light(c, 0.18)} />
      <path d="M4 -13L3 0H7L9 -13Z" fill="#000" opacity="0.15" />
    </g>
  );
}

/* The view behind the window */

export function View() {
  return (
    <g>
      <rect x="380" y="60" width="400" height="230" fill="#1a2336" />
      <rect
        x="380"
        y="170"
        width="400"
        height="120"
        fill="#2b3a58"
        opacity="0.7"
      />
      {range(70).map((i) => (
        <circle
          key={i}
          cx={390 + ((i * 73) % 376)}
          cy={78 + ((i * 41) % 104)}
          r={i % 7 ? 0.7 : 1.4}
          fill={INK}
          opacity={0.5 + (i % 3) * 0.2}
        />
      ))}
      <path
        d="M448 106L466 98L482 110L498 104L520 118L514 134L492 128L498 104"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.45"
      />
      <circle cx="690" cy="122" r="34" fill="#fff0cf" opacity="0.1" />
      <circle cx="690" cy="122" r="21" fill="#fff0cf" />
      <g fill="#e6d3a6">
        <circle cx="683" cy="116" r="4.5" />
        <circle cx="697" cy="128" r="6" />
        <circle cx="696" cy="111" r="2.4" />
        <circle cx="681" cy="130" r="2.6" />
      </g>
      {cloud(560, 116, 0.7, "#34466a")}
      {cloud(738, 150, 0.6, "#34466a")}
      <path
        d="M380 206L418 176L446 196L494 150L532 188L566 162L612 200L650 158L690 192L726 170L780 208V290H380Z"
        fill="#33476c"
      />
      <path
        d="M480 163L494 150L509 165L501 162L494 168L487 161ZM556 169L566 162L578 172L570 170L563 173ZM638 171L650 158L663 169L655 167L649 173Z"
        fill="#cdd6e6"
        opacity="0.75"
      />
      <path
        d="M380 226Q430 192 486 212T594 200T700 214T780 200V290H380Z"
        fill="#283957"
      />
      {range(64).map((i) => {
        const x = 390 + i * 6;
        return (
          <circle
            key={i}
            cx={x}
            cy={217 + Math.sin(i * 0.36) * 5 + ((i * 17) % 7)}
            r={i % 5 ? 0.9 : 1.5}
            fill={i % 4 ? GOLD : "#fff0cf"}
            opacity="0.95"
          />
        );
      })}
      <path d="M380 250Q470 226 560 242T780 232V290H380Z" fill="#1d2a42" />
      {range(26).map((i) => {
        const x = 386 + i * 15.5;
        const h = 14 + ((i * 7) % 11);
        const y = 262 - ((i * 5) % 8);
        return (
          <path
            key={i}
            d={`M${x} ${y}l${-h * 0.32} 0L${x} ${y - h * 0.6}l${h * 0.32} ${h * 0.6}ZM${x - h * 0.25} ${y - h * 0.4}L${x} ${y - h}L${x + h * 0.25} ${y - h * 0.4}Z`}
            fill={i % 2 ? "#16233a" : "#13201f"}
          />
        );
      })}
    </g>
  );
}

/* The wall */

const Bulbs = () => {
  const pts = range(4).flatMap((k) =>
    range(9).map((i) => [
      90 + k * 266 + i * 29.5,
      64 + Math.sin(((i + 0.5) / 9) * Math.PI) * 17,
      k * 9 + i,
    ]),
  );
  return (
    <g>
      <path
        d={range(4)
          .map(
            (k) =>
              `M${76 + k * 266} 62Q${209 + k * 266} 98 ${342 + k * 266} 62`,
          )
          .join("")}
        fill="none"
        stroke={NIGHT}
        strokeWidth="1.4"
      />
      {pts.map(([x, y, i]) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-1.5" y="0" width="3" height="4" fill={NIGHT} />
          <ellipse
            cy="7.5"
            rx="3"
            ry="4"
            fill={["#ffe0a0", ROSE, BLUE, LEAF][i % 4]}
          />
        </g>
      ))}
    </g>
  );
};

function Calendar() {
  const { days, first } = ACTIVITY;
  const paint = (n: number) =>
    !n
      ? "#dcd6ca"
      : n < 4
        ? light(ORANGE, 0.55)
        : n < 10
          ? ORANGE
          : n < 20
            ? dark(ORANGE, 0.28)
            : dark(ORANGE, 0.55);
  const start = Date.parse(`${first}T00:00:00Z`);
  const month = (w: number) =>
    new Date(start + w * 7 * 864e5).toLocaleString("en-US", {
      month: "short",
      timeZone: "UTC",
    });
  return (
    <g>
      <path d="M100 104L334 100L336 250L102 252Z" fill="#cfc9be" />
      <rect x="100" y="98" width="236" height="150" rx="3" fill={INK} />
      <path
        d="M100 101Q100 98 103 98H333Q336 98 336 101V124H100Z"
        fill={ROSE}
      />
      <path d="M100 122H336V125H100Z" fill={dark(ROSE, 0.3)} />
      {range(12).map((i) => (
        <g key={i}>
          <circle cx={112 + i * 19.3} cy="103" r="2" fill={NIGHT} />
          <path
            d={`M${112 + i * 19.3} 103V93`}
            stroke={STEEL}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      ))}
      <T x={110} y={118} s={11.5}>
        My commits, last 26 weeks
      </T>
      {range(26).map((w) =>
        w && month(w) !== month(w - 1) ? (
          <T key={w} x={121 + w * 8} y={139} s={7} c="#6d675e">
            {month(w)}
          </T>
        ) : null,
      )}
      {[
        ["Mon", 1],
        ["Wed", 3],
        ["Fri", 5],
      ].map(([d, i]) => (
        <T key={d} x={106} y={151 + Number(i) * 11} s={5.5} c="#6d675e">
          {d}
        </T>
      ))}
      {days.map((n, i) => (
        <rect
          key={i}
          x={121 + Math.floor(i / 7) * 8}
          y={144 + (i % 7) * 11}
          width="6.4"
          height="9"
          rx="1.4"
          fill={paint(n)}
        />
      ))}
      <T x={226} y={235} s={6.5} c="#6d675e">
        Less
      </T>
      {[0, 2, 6, 14, 30].map((n, i) => (
        <rect
          key={n}
          x={243 + i * 9.5}
          y="228.5"
          width="7.5"
          height="7.5"
          rx="1.4"
          fill={paint(n)}
        />
      ))}
      <T x={293} y={235} s={6.5} c="#6d675e">
        More
      </T>
      <path d="M336 232L320 248H336Z" fill="#cfc9be" />
      <path d="M320 248L322 234L336 232Z" fill="#fffdf8" />
    </g>
  );
}

/** The hands get their angle in the browser (AboutDesk), so that they show the real time. */
const Clock = ({
  y,
  zone,
  city,
  c,
}: {
  y: number;
  zone: string;
  city: string;
  c: string;
}) => (
  <g transform={`translate(366 ${y})`}>
    <circle r="22" fill={c} />
    <circle r="18.5" fill={INK} />
    <path
      d={range(12)
        .map(
          (i) =>
            `M${(Math.sin((i * Math.PI) / 6) * 16.5).toFixed(1)} ${(-Math.cos((i * Math.PI) / 6) * 16.5).toFixed(1)}L${(Math.sin((i * Math.PI) / 6) * (i % 3 ? 14.5 : 12.5)).toFixed(1)} ${(-Math.cos((i * Math.PI) / 6) * (i % 3 ? 14.5 : 12.5)).toFixed(1)}`,
        )
        .join("")}
      stroke={NIGHT}
      strokeWidth="1.3"
    />
    <path
      data-zone={zone}
      data-hand="h"
      d="M0 2V-9"
      transform="rotate(300)"
      stroke={NIGHT}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      data-zone={zone}
      data-hand="m"
      d="M0 3V-14"
      transform="rotate(60)"
      stroke={NIGHT}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle r="2" fill={ROSE} />
    <path
      d="M-13 -10A17 17 0 0 1 4 -16.5"
      stroke="#fff"
      strokeWidth="2"
      opacity="0.7"
      fill="none"
      strokeLinecap="round"
    />
    <rect x="-23" y="25" width="46" height="12" rx="2" fill={NIGHT} />
    <T y={33.5} s={8} c={INK} mid>
      {city}
    </T>
  </g>
);

export function Wall() {
  return (
    <g>
      <path
        d="M60 40H400V286H60ZM760 40H1180V286H760ZM400 40H760V88H400ZM60 286H1180V600H60Z"
        fill={WALL}
      />
      <path
        d={range(56)
          .map((i) => `M${64 + i * 20} 40V${i > 16 && i < 35 ? 84 : 520}`)
          .join("")}
        stroke={dark(WALL, 0.12)}
        strokeWidth="7"
      />
      <path
        d={range(18)
          .map((i) => `M${404 + i * 20} 292V520`)
          .join("")}
        stroke={dark(WALL, 0.12)}
        strokeWidth="7"
      />
      {range(28).map((i) => (
        <path
          key={i}
          d={`M${72 + i * 40} ${i % 2 ? 300 : 280}l3 4l-3 4l-3 -4Z`}
          fill={light(WALL, 0.16)}
        />
      ))}
      <path d="M60 520H1180V640H60Z" fill={dark(WALL, 0.5)} />
      <path d="M60 584H1180V600H60Z" fill={dark(INK, 0.5)} />
      <path d="M60 584H1180V587H60Z" fill={dark(INK, 0.35)} />
      <path d="M60 600H1180V700H60Z" fill="#4a3527" />
      <path
        d="M60 616H1180M60 634H1180M60 656H1180M160 600V616M420 600V616M760 600V616M1010 600V616M280 616V634M600 616V634M900 616V634M200 634V656M480 634V656M820 634V656"
        stroke="#3a291e"
        strokeWidth="1.6"
      />
      <g fill={INK}>
        <rect x="1096" y="548" width="26" height="18" rx="2" />
        <path d="M1103 554V560M1110 554V560" stroke={NIGHT} strokeWidth="1.8" />
      </g>

      {/* Window */}
      <Obj
        name="Dehradun"
        say="My window looks at the hills. I study here, and I work with a team in Dubai."
      >
        <path
          d="M400 88H760V286H400ZM410 98V276H575V98ZM585 98V276H750V98Z"
          fillRule="evenodd"
          fill={INK}
        />
        <path d="M410 184H575M585 184H750" stroke={INK} strokeWidth="5" />
        <path
          d="M410 98H575V102H410ZM585 98H750V102H585Z"
          fill="#000"
          opacity="0.25"
        />
        <rect x="410" y="98" width="340" height="178" fill="#fff" opacity="0" />
        <path
          d="M430 270L520 104H540L450 270ZM640 270L700 160V200L662 270Z"
          fill="#fff"
          opacity="0.05"
        />
        <path d="M392 284H768V294H392Z" fill={light(INK, 0.3)} />
        <path d="M392 294H768V298H392Z" fill="#b5afa4" />
      </Obj>
      <g className="g-cut-drop">
        <path
          d="M384 82H776"
          stroke={GOLD}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="383" cy="82" r="5" fill={GOLD} />
        <circle cx="777" cy="82" r="5" fill={GOLD} />
        <path
          d="M394 82H436C434 140 424 180 402 204V290Q398 294 392 290Z"
          fill={dark(ROSE, 0.42)}
        />
        <path
          d="M766 82H724C726 140 736 180 758 204V290Q762 294 768 290Z"
          fill={dark(ROSE, 0.42)}
        />
        <path
          d="M402 84C402 140 400 180 397 288M413 84C412 130 408 170 400 196M425 84C424 120 418 156 406 184M758 84C758 140 760 180 763 288M747 84C748 130 752 170 760 196M735 84C736 120 742 156 754 184"
          stroke={dark(ROSE, 0.6)}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M391 202H409M751 202H769"
          stroke={GOLD}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <Bulbs />

      <Obj
        name={`${ACTIVITY.contributions} contributions`}
        say={`On GitHub since ${ACTIVITY.since}. The calendar shows my real last 26 weeks.`}
      >
        <Calendar />
      </Obj>
      <Obj
        name={`${ACTIVITY.streak} in a row`}
        say="My longest streak on GitHub."
      >
        <g transform="rotate(5 330 262)">
          <path d="M302 240H362V286L350 296H302Z" fill={GOLD} />
          <path d="M362 286L350 296V286Z" fill={dark(GOLD, 0.25)} />
          <T x={331} y={264} s={15} w={700} mid>
            {ACTIVITY.streak}
          </T>
          <T x={331} y={278} s={10} mid>
            in a row
          </T>
          <circle cx="332" cy="242" r="3.6" fill={ROSE} />
          <circle cx="331" cy="241" r="1.2" fill={INK} />
        </g>
      </Obj>
      <Obj
        name="Two clocks"
        say="They show the time now in Dehradun and in Dubai, where my team is."
      >
        <Clock y={122} zone="Asia/Kolkata" city="Dehradun" c={BLUE} />
        <Clock y={190} zone="Asia/Dubai" city="Dubai" c={GOLD} />
      </Obj>

      <Obj
        name="Badminton"
        say="I was a national badminton player at school."
        at="translate(136 312) rotate(-16)"
      >
        <ellipse
          cy="-14"
          rx="24"
          ry="31"
          fill="#fff"
          fillOpacity="0.06"
          stroke={ROSE}
          strokeWidth="4.5"
        />
        <path
          d={
            range(9)
              .map((i) => {
                const x = -18 + i * 4.5;
                const h = 29 * Math.sqrt(1 - (x / 23) ** 2);
                return `M${x} ${(-14 - h).toFixed(1)}V${(-14 + h).toFixed(1)}`;
              })
              .join("") +
            range(12)
              .map((i) => {
                const y = -25 + i * 4.5;
                const w = 22 * Math.sqrt(1 - (y / 30) ** 2);
                return `M${(-w).toFixed(1)} ${y - 14}H${w.toFixed(1)}`;
              })
              .join("")
          }
          stroke={INK}
          strokeWidth="0.6"
          opacity="0.8"
        />
        <path d="M-9 14L0 26L9 14" fill="none" stroke={ROSE} strokeWidth="4" />
        <path d="M0 24V64" stroke={STEEL} strokeWidth="3" />
        <rect x="-4" y="62" width="8" height="36" rx="3" fill={NIGHT} />
        <path
          d={range(6)
            .map((i) => `M-4 ${68 + i * 5}L4 ${65 + i * 5}`)
            .join("")}
          stroke={BLUE}
          strokeWidth="1.3"
        />
      </Obj>
      <Obj
        name="Shuttlecock"
        say="From my badminton years."
        at="translate(100 392) rotate(24)"
      >
        <path d="M-11 -18L-4 0H4L11 -18Q0 -23 -11 -18Z" fill={INK} />
        <path
          d="M-7 -19L-2 0M0 -20V0M7 -19L2 0M-9 -12H9M-6.5 -6H6.5"
          stroke="#9a948a"
          strokeWidth="0.9"
        />
        <path d="M-5 0H5Q6 9 0 9Q-6 9 -5 0Z" fill={ROSE} />
      </Obj>
      <Obj
        name="Head Boy, 2023-24"
        say="I represented about 1,160 students at Model School, Rohtak."
        at="translate(196 300)"
      >
        <path d="M-14 -36L-3 0H3L14 -36H5L0 -12L-5 -36Z" fill={BLUE} />
        <path d="M-10 -36L-1 -4M10 -36L1 -4" stroke={INK} strokeWidth="1.6" />
        <circle cy="14" r="16" fill={GOLD} />
        <circle
          cy="14"
          r="12.5"
          fill="none"
          stroke={dark(GOLD, 0.35)}
          strokeWidth="1.3"
          strokeDasharray="2 2"
        />
        <T y={13} s={8.5} w={700} mid>
          Head
        </T>
        <T y={22} s={8.5} w={700} mid>
          Boy
        </T>
      </Obj>
      <Obj
        name="UPES"
        say="B.Tech in Computer Science, with AI and ML, since August 2024."
        at="translate(222 280) rotate(4)"
      >
        <path d="M0 -14L68 0L0 14Z" fill={VIOLET} />
        <path d="M0 -14H7V14H0Z" fill={dark(VIOLET, 0.5)} />
        <T x={12} y={4.5} s={13} w={700}>
          UPES
        </T>
        <circle cx="3.5" cy="-10" r="1.5" fill={INK} />
        <circle cx="3.5" cy="10" r="1.5" fill={INK} />
      </Obj>
      <Shelves />
    </g>
  );
}

/* The shelves: tools and projects */

const Board = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g className="g-cut-drop">
    <path
      d={`M${x + 18} ${y + 8}v12l-9 0v-12ZM${x + w - 9} ${y + 8}v12l-9 0v-12Z`}
      fill="#6b4630"
    />
    <path d={`M${x} ${y}H${x + w}V${y + 9}H${x}Z`} fill={WOOD} />
    <path d={`M${x} ${y}H${x + w}V${y + 2.5}H${x}Z`} fill={light(WOOD, 0.25)} />
    <path
      d={
        lines(x + 12, y + 5.5, [w * 0.3], 0) +
        lines(x + w * 0.5, y + 6.5, [w * 0.4], 0)
      }
      stroke={dark(WOOD, 0.25)}
      strokeWidth="0.9"
    />
  </g>
);

function Shelves() {
  return (
    <g>
      <Board x={792} y={178} w={352} />
      <Board x={792} y={276} w={352} />
      <Board x={1012} y={372} w={134} />

      {TOOLS.map(([n, c, say], i) => {
        const h = 76 + ((i * 5) % 3) * 6;
        const x = 800 + i * 26;
        return (
          <g key={n} data-tool={n}>
            <Obj name={n} say={say}>
              <rect x={x} y={178 - h} width="24" height={h} rx="2" fill={c} />
              <path
                d={`M${x + 3} ${178 - h}V178`}
                stroke="#fff"
                strokeWidth="1.5"
                opacity="0.35"
              />
              <path
                d={`M${x} ${186 - h}h24M${x} ${189.5 - h}h24M${x} 168h24M${x} 171.5h24`}
                stroke={NIGHT}
                strokeOpacity="0.45"
                strokeWidth="1.3"
              />
              <g transform={`translate(${x + 16.5} 165) rotate(-90)`}>
                <T s={n.length > 7 ? 10.5 : 12} w={700}>
                  {n}
                </T>
              </g>
            </Obj>
          </g>
        );
      })}
      <Obj
        name="Data Science and AI"
        say="A 9-month program with E&ICT Academy, IIT Roorkee."
      >
        <g transform="rotate(9 976 178)">
          <rect x="963" y="96" width="20" height="82" rx="2" fill="#d8d2c6" />
          <path d="M963 106H983M963 166H983" stroke={ROSE} strokeWidth="4" />
          <g transform="translate(976.5 160) rotate(-90)">
            <T s={8} w={700}>
              IIT Roorkee
            </T>
          </g>
        </g>
      </Obj>
      <Obj
        name="Rawbin.in"
        slug="rawbin-in"
        say="The website for a smart composter. A NewCycl project."
        at="translate(1022 178)"
      >
        <path
          d="M-18 -4L-20 -42H20L18 -4Q18 0 14 0H-14Q-18 0 -18 -4Z"
          fill={dark(LEAF, 0.15)}
        />
        <path d="M12 -42H20L18 -4Q18 0 14 0H9Z" fill="#000" opacity="0.14" />
        <path
          d="M-22 -48Q-22 -52 -18 -52H18Q22 -52 22 -48V-42H-22Z"
          fill={dark(LEAF, 0.5)}
        />
        <rect x="-11" y="-35" width="22" height="9" rx="4.5" fill={NIGHT} />
        <path
          d="M-7 -30.5H1"
          stroke={LEAF}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="6" cy="-30.5" r="1.6" fill={GOLD} />
        <path
          d="M-6 -7C-9 -17 0 -21 8 -20C8 -12 4 -6 -6 -7ZM-8 -4L3 -15"
          fill={INK}
          stroke={dark(LEAF, 0.4)}
          strokeWidth="1.2"
        />
        <path
          d="M0 -52V-62M0 -58C-8 -58 -10 -64 -9 -68C-3 -68 0 -64 0 -58ZM0 -62C6 -62 9 -67 8 -72C2 -72 0 -67 0 -62Z"
          fill={LEAF}
          stroke={dark(LEAF, 0.4)}
          strokeWidth="1"
        />
      </Obj>
      <Obj
        name="The commit tree"
        say="A small copy of the tree at the top of this page. Each branch is a commit."
        at="translate(1092 178)"
      >
        <path d="M-26 -9H26L20 0H-20Z" fill="#4d6a8f" />
        <path d="M-28 -13H28V-8H-28Z" fill="#6284ae" />
        <path d="M-22 -13Q0 -19 22 -13Z" fill="#3f5a35" />
        <path
          d="M0 -14C-3 -28 7 -32 1 -48M3 -34C14 -36 18 -42 24 -50M1 -28C-10 -32 -14 -38 -22 -42M1 -46C-4 -54 -10 -58 -12 -66M1 -46C6 -56 10 -58 12 -68"
          fill="none"
          stroke="#7b5334"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {[
          [-23, -45, BLUE],
          [25, -53, ORANGE],
          [-12, -68, VIOLET],
          [12, -70, ORANGE],
          [1, -58, INK],
        ].map(([x, y, c], k) => (
          <g key={k}>
            {range(24).map((i) => (
              <circle
                key={i}
                cx={Number(x) + Math.cos(i * 2.4) * Math.sqrt(i) * 2.9}
                cy={Number(y) + Math.sin(i * 2.4) * Math.sqrt(i) * 1.9}
                r={2.6 - (i % 3) * 0.5}
                fill={mix(String(c), i % 2 ? "#ffffff" : NIGHT, 0.22)}
              />
            ))}
          </g>
        ))}
      </Obj>

      <Obj
        name="Parakh"
        slug="parakh"
        say="Four agents plan a student's idea in rupees. A Critic finds the weak points."
      >
        {[ORANGE, BLUE, LEAF, VIOLET].map((c, i) => (
          <g key={c} transform={`translate(${815 + i * 30} 251) scale(.72)`}>
            <Robot x={0} y={0} color={c} flip={i % 2 ? 1 : -1}>
              {
                [
                  <path
                    key="a"
                    d="M-6 -4H6M-6 0H6M-6 4H2"
                    stroke="#54585f"
                    strokeWidth="1.8"
                  />,
                  <path
                    key="b"
                    d="M-6 6V1M-1 6V-3M4 6V-6"
                    stroke="#33588d"
                    strokeWidth="3.4"
                  />,
                  <path
                    key="c"
                    d="M-5 0L-1 4L6 -4"
                    fill="none"
                    stroke="#3f6b35"
                    strokeWidth="2.6"
                  />,
                  <path
                    key="d"
                    d="M-2 -2m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M1 1L6 6"
                    fill="none"
                    stroke="#7a57b8"
                    strokeWidth="2.2"
                  />,
                ][i]
              }
            </Robot>
          </g>
        ))}
      </Obj>
      <Obj
        name="APIx"
        slug="apix"
        say="A live price index for air fares in India. Built with a team for SIH 2026."
        at="translate(970 276)"
      >
        <path d="M-15 0H15L11 -5H-11Z" fill="#6b4630" />
        <path
          d="M0 -5Q2 -20 -4 -30"
          stroke={STEEL}
          strokeWidth="2.6"
          fill="none"
        />
        <g transform="translate(-2 -40) rotate(-14)">
          <path
            d="M-36 -2Q-34 -9 -18 -9H22Q36 -8 38 0Q36 6 22 6H-22Z"
            fill={INK}
          />
          <path d="M-36 -2L-42 -20H-33L-22 -8Z" fill={BLUE} />
          <path d="M-32 1L-42 5H-34L-24 4Z" fill={dark(BLUE, 0.3)} />
          <path d="M4 1L-14 20H-6L18 3Z" fill={BLUE} />
          <path d="M8 -8L-4 -20H2L18 -8Z" fill={dark(BLUE, 0.3)} />
          <path d="M-20 2H34" stroke={ORANGE} strokeWidth="2" />
          <path
            d={range(9)
              .map((i) => `M${-18 + i * 4.8} -4h2.6`)
              .join("")}
            stroke="#33588d"
            strokeWidth="2.8"
          />
          <path d="M29 -5Q33 -4 35 -2H28Z" fill="#33588d" />
          <ellipse cx="1" cy="10" rx="6" ry="3" fill={STEEL} />
        </g>
      </Obj>
      <Obj
        name="Jade"
        slug="jade"
        say="A 2D game engine in Java."
        at="translate(1043 276)"
      >
        <path d="M-17 0H17L13 -7H-13Z" fill="#3a3e44" />
        <path d="M-8 -7L-5 -12H5L8 -7Z" fill={GOLD} />
        <path d="M0 -11L-20 -36L-11 -48H11L20 -36Z" fill="#5fae7c" />
        <path d="M-20 -36H20L0 -11Z" fill="#46946a" />
        <path d="M-7 -36L0 -11L7 -36Z" fill="#7fcf9a" />
        <path d="M-11 -48L-7 -36L0 -48L7 -36L11 -48Z" fill="#a5e6b9" />
        <path
          d="M-20 -36H20M-11 -48L-7 -36L0 -11L7 -36L11 -48"
          fill="none"
          stroke="#2f6d4c"
          strokeWidth="0.9"
        />
        <path
          d="M22 -52l1.5 4l4 1.5l-4 1.5l-1.5 4l-1.5 -4l-4 -1.5l4 -1.5Z"
          fill="#fff"
        />
      </Obj>
      <Obj
        name="Zero to Modern AI"
        slug="zero-to-modern-ai"
        say="A learning platform for AI that works like a game."
        at="translate(1106 276)"
      >
        <rect x="-30" y="-44" width="60" height="44" rx="9" fill={VIOLET} />
        <path
          d="M-30 -9H30V-8Q30 0 21 0H-21Q-30 0 -30 -8Z"
          fill={dark(VIOLET, 0.3)}
        />
        <rect x="-16" y="-39" width="32" height="27" rx="2.5" fill={NIGHT} />
        <path d="M-13 -16H-6V-20H1V-25H8V-30H13V-15H-13Z" fill={LEAF} />
        <path d="M-9 -22v-4M-11 -26h4" stroke={ROSE} strokeWidth="2.6" />
        <path
          d="M10 -36l1 2.2l2.4 .2l-1.8 1.6l.6 2.4l-2.2 -1.3l-2.2 1.3l.6 -2.4l-1.8 -1.6l2.4 -.2Z"
          fill={GOLD}
        />
        <path d="M-23 -30V-20M-28 -25H-18" stroke={NIGHT} strokeWidth="3.6" />
        <circle cx="23" cy="-29" r="2.9" fill={ROSE} />
        <circle cx="23" cy="-20" r="2.9" fill={GOLD} />
      </Obj>

      <Obj
        name="Delhi NCR air quality"
        slug="delhi-ncr-aqi-classification-engine"
        say="A model that puts the air of Delhi NCR into its quality class."
        at="translate(1046 372)"
      >
        <rect x="-26" y="-52" width="52" height="49" rx="7" fill={INK} />
        <path d="M-18 -3H-10V0H-18ZM10 -3H18V0H10Z" fill="#54585f" />
        {[LEAF, GOLD, ORANGE, ROSE, "#a83a52"].map((c, i) => {
          const a = (k: number) =>
            `${(-Math.cos((k * Math.PI) / 5) * 17).toFixed(1)} ${(-24 - Math.sin((k * Math.PI) / 5) * 17).toFixed(1)}`;
          return (
            <path
              key={c}
              d={`M${a(i + 0.05)}A17 17 0 0 1 ${a(i + 0.95)}`}
              stroke={c}
              strokeWidth="6"
              fill="none"
            />
          );
        })}
        <path
          d="M0 -24L9 -34"
          stroke={NIGHT}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cy="-24" r="2.8" fill={NIGHT} />
        <T y={-11} s={9} w={700} mid>
          AQI
        </T>
        <path
          d={lines(-18, -7, [36], 0)}
          stroke="#cfc9be"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
      </Obj>
      <Obj
        name="MAC protocol"
        slug="ml-enhanced-dynamic-mac-protocol-optimization"
        say="A simulator with machine learning for how devices share a network."
        at="translate(1108 372)"
      >
        <path
          d="M-22 -14L-27 -48M0 -16V-52M22 -14L27 -48"
          stroke="#23262c"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M-30 -17Q-30 -20 -26 -20H26Q30 -20 30 -17V-5Q30 0 25 0H-25Q-30 0 -30 -5Z"
          fill="#23262c"
        />
        <path d="M-29 -17H29" stroke="#54585f" strokeWidth="1.5" />
        {[LEAF, LEAF, GOLD, LEAF, BLUE].map((c, i) => (
          <circle key={i} cx={-20 + i * 7} cy="-8" r="1.9" fill={c} />
        ))}
        <path d="M16 -11H25M16 -7H25" stroke="#54585f" strokeWidth="1.8" />
        <path
          d="M-6 -58A9 9 0 0 1 6 -58M-10 -63A15 15 0 0 1 10 -63"
          fill="none"
          stroke={TEAL}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </Obj>
    </g>
  );
}

/* The desk */

const CODE: [number, [string, string][]][] = [
  [
    0,
    [
      ["from ", VIOLET],
      ["langgraph.graph ", INK],
      ["import ", VIOLET],
      ["StateGraph", TEAL],
    ],
  ],
  [0, []],
  [
    0,
    [
      ["g = ", INK],
      ["StateGraph", TEAL],
      ["(Plan)", INK],
    ],
  ],
  [
    0,
    [
      ["for ", VIOLET],
      ["agent ", INK],
      ["in ", VIOLET],
      ["team:", INK],
    ],
  ],
  [
    1,
    [
      ["g.", INK],
      ["add_node", BLUE],
      ["(agent.name, agent)", INK],
    ],
  ],
  [
    0,
    [
      ["g.", INK],
      ["add_node", BLUE],
      ["(", INK],
      ['"critic"', LEAF],
      [", review)", INK],
    ],
  ],
  [
    0,
    [
      ["g.", INK],
      ["add_edge", BLUE],
      ["(", INK],
      ['"finance"', LEAF],
      [", ", INK],
      ['"critic"', LEAF],
      [")", INK],
    ],
  ],
  [0, []],
  [0, [["# check every number again", "#7d8088"]]],
  [
    0,
    [
      ["def ", VIOLET],
      ["recheck", BLUE],
      ["(plan):", INK],
    ],
  ],
  [
    1,
    [
      ["return ", VIOLET],
      ["all", TEAL],
      ["(ok(n) ", INK],
      ["for ", VIOLET],
      ["n ", INK],
      ["in ", VIOLET],
      ["plan)", INK],
    ],
  ],
];

function Screens() {
  const node = (x: number, y: number, n: string, c: string) => (
    <g key={n} transform={`translate(${x} ${y})`}>
      <rect
        x="-24"
        y="-9"
        width="48"
        height="18"
        rx="3"
        fill="#191d24"
        stroke={c}
        strokeWidth="1.2"
      />
      <circle cx="-18" cy="-3" r="2" fill={c} />
      <T x={-14} y={-1} s={5} c={INK}>
        {n}
      </T>
      <T x={-14} y={5.5} s={4.2} c={LEAF}>
        Done
      </T>
    </g>
  );
  return (
    <g>
      <Obj
        name="Agent Fleet"
        slug="agent-fleet"
        say="One request in. Opus plans, I approve, and a team of Claude agents does the work."
      >
        <path d="M368 436H424L432 466H360Z" fill="#2f3238" />
        <path d="M352 466H440V470H352Z" fill="#3a3e44" />
        <rect x="282" y="310" width="228" height="134" rx="7" fill="#1c1e22" />
        <rect x="288" y="316" width="216" height="119" rx="2" fill="#0e1115" />
        <rect x="288" y="316" width="34" height="119" fill="#14181e" />
        <T x={292} y={326} s={5.2} c={INK}>
          Fleet
        </T>
        <path
          d={lines(292, 336, [22, 18, 24, 16, 20, 23, 17], 8)}
          stroke="#4b5059"
          strokeWidth="2.4"
        />
        <path d="M290 333h28v6h-28Z" fill={LEAF} opacity="0.2" />
        <T x={328} y={326} s={6.5} c={INK} w={700}>
          Agent network
        </T>
        <rect
          x="464"
          y="320"
          width="34"
          height="9"
          rx="4.5"
          fill={dark(LEAF, 0.6)}
        />
        <T x={481} y={326.5} s={5} c={LEAF} mid>
          Completed
        </T>
        <path
          d="M414 354C414 364 356 360 356 370M414 354V370M414 354C414 364 472 360 472 370M356 388V400M414 388V400M472 388V400M356 416C356 424 400 420 408 424M414 416V424M472 416C472 424 428 420 420 424"
          fill="none"
          stroke="#5f6b62"
          strokeWidth="1"
        />
        {node(414, 345, "orchestrator", ORANGE)}
        {node(356, 379, "ref-scout", BLUE)}
        {node(414, 379, "art-director", VIOLET)}
        {node(472, 379, "coder-site", LEAF)}
        {node(356, 408, "qa-browser", TEAL)}
        {node(414, 408, "reviewer", ROSE)}
        {node(472, 408, "coder-motion", GOLD)}
        <circle cx="414" cy="427" r="3" fill={LEAF} />
        <circle cx="396" cy="439.5" r="1.2" fill={LEAF} />
      </Obj>

      <Obj
        name="The editor"
        say="A sketch of how Parakh works: agents in a graph, a critic, and a check of every number."
      >
        <path d="M612 440H668L680 466H600Z" fill="#2f3238" />
        <rect x="518" y="282" width="244" height="160" rx="7" fill="#1c1e22" />
        <rect x="524" y="288" width="232" height="145" rx="2" fill="#0f1216" />
        <path d="M524 288H756V299H524Z" fill="#23262c" />
        {[ROSE, GOLD, LEAF].map((c, i) => (
          <circle key={c} cx={530 + i * 6.5} cy="293.5" r="2" fill={c} />
        ))}
        <path d="M552 289.5H594V299H552Z" fill="#0f1216" />
        <T x={556} y={296} s={5.5} c={INK}>
          graph.py
        </T>
        <T x={600} y={296} s={5.5} c="#7d8088">
          critic.py
        </T>
        <T x={632} y={296} s={5.5} c="#7d8088">
          money.py
        </T>
        <path d="M524 299H562V433H524Z" fill="#14181e" />
        <T x={528} y={308} s={5} c="#a5a8ae">
          agents
        </T>
        <path
          d={lines(532, 315, [22, 17, 24, 19], 7)}
          stroke="#4b5059"
          strokeWidth="2.2"
        />
        <T x={528} y={350} s={5} c="#a5a8ae">
          tests
        </T>
        <path
          d={lines(532, 357, [20, 25, 16], 7)}
          stroke="#4b5059"
          strokeWidth="2.2"
        />
        <path d="M563 324.5H734V333H563Z" fill="#fff" opacity="0.05" />
        {CODE.map(([tab, parts], i) => (
          <g key={i}>
            <T x={566} y={309 + i * 8.4} s={4.6} c="#5b5f67" mono>
              {String(i + 1).padStart(2, " ")}
            </T>
            <text
              x={576 + tab * 12}
              y={309 + i * 8.4}
              fontSize="5.4"
              style={{ fontFamily: "var(--g-mono)" }}
              xmlSpace="preserve"
            >
              {parts.map(([s, c], k) => (
                <tspan key={k} fill={c}>
                  {s}
                </tspan>
              ))}
            </text>
          </g>
        ))}
        <path
          d={lines(740, 304, [10, 0.1, 7, 9, 12, 11, 13, 0.1, 9, 8, 12], 4)}
          stroke="#4b5059"
          strokeWidth="1.5"
        />
        <path d="M562 401H756V433H562Z" fill="#0a0c0f" />
        <path d="M562 401H756" stroke="#2b2e33" />
        <T x={567} y={410} s={5.4} c={LEAF} mono>
          $ pytest
        </T>
        <T x={567} y={419} s={5.4} c={INK} mono>
          110 passed
        </T>
        <circle cx="640" cy="437.5" r="1.2" fill={LEAF} />
      </Obj>

      <Obj
        name="Parakh, live"
        slug="parakh"
        say="Your own AI co-founder, for student founders in India. 110 tests pass."
      >
        <path d="M856 436H912L920 466H848Z" fill="#2f3238" />
        <path d="M840 466H928V470H840Z" fill="#3a3e44" />
        <rect x="770" y="310" width="228" height="134" rx="7" fill="#1c1e22" />
        <rect x="776" y="316" width="216" height="119" rx="2" fill="#fff1d6" />
        <path d="M776 316H992V323H776Z" fill="#161616" />
        <T x={781} y={321.5} s={4.6} c="#ffb20f" w={800}>
          REELS FOR CAFES ★ THRIFT STORE ON INSTA ★ CAMPUS LAUNDRY PICKUP ★
        </T>
        <circle
          cx="794"
          cy="330.5"
          r="3.4"
          fill="#ffb20f"
          stroke="#161616"
          strokeWidth="0.8"
        />
        <path
          d="M792.5 330.5L793.7 331.8L795.8 329"
          stroke="#161616"
          strokeWidth="0.9"
          fill="none"
        />
        <T x={800} y={333} s={7} w={800}>
          PARAKH
        </T>
        <path
          d={
            lines(886, 330.5, [16], 0) +
            lines(907, 330.5, [16], 0) +
            lines(928, 330.5, [11], 0)
          }
          stroke="#161616"
          strokeWidth="1.5"
        />
        <rect
          x="956"
          y="326"
          width="24"
          height="9"
          rx="2.5"
          fill="#ffb20f"
          stroke="#161616"
          strokeWidth="0.9"
        />
        <path d="M776 338.5H992" stroke="#161616" strokeWidth="0.9" />
        <g transform="rotate(-3 806 347)">
          <rect
            x="793"
            y="343"
            width="36"
            height="8"
            rx="4"
            fill="#e0167f"
            stroke="#161616"
            strokeWidth="0.7"
          />
          <T x={811} y={348.4} s={3.3} c="#fff" mid>
            Idea hai? Test karo.
          </T>
        </g>
        <g transform="translate(793 369) scale(.76 1.06)">
          <T s={17} w={800} c="#161616">
            TEST YOUR
          </T>
        </g>
        <path
          d="M823.5 372H884V388H823.5ZM791 390H854V406H791Z"
          fill="#ffb20f"
        />
        <g transform="translate(793 386) scale(.76 1.06)">
          <T s={17} w={800} c="#161616">
            IDEA BEFORE
          </T>
        </g>
        <g transform="translate(794 404) scale(.76 1.06)">
          <T s={17} w={800} c="#161616">
            CAMPUS
          </T>
        </g>
        <g transform="translate(793 421) scale(.76 1.06)">
          <T s={17} w={800} c="#161616">
            DOES.
          </T>
        </g>
        <path
          d={lines(794, 427, [70, 62], 4)}
          stroke="#6a6255"
          strokeWidth="1.3"
        />
        <g transform="rotate(-5 925 372)">
          <rect
            x="905"
            y="359"
            width="42"
            height="21"
            rx="2.5"
            fill="#161616"
          />
          <rect
            x="903"
            y="357"
            width="42"
            height="21"
            rx="2.5"
            fill="#fff"
            stroke="#161616"
            strokeWidth="0.9"
          />
          <T x={907} y={364} s={4}>
            RUNWAY
          </T>
          <T x={907} y={374} s={9} w={800} c="#e0167f">
            3.2
          </T>
          <path d="M924 371H941" stroke="#8f8a82" strokeWidth="1.3" />
        </g>
        <circle
          cx="970"
          cy="368"
          r="11"
          fill="#ffb20f"
          stroke="#161616"
          strokeWidth="0.9"
        />
        <circle
          cx="970"
          cy="368"
          r="7.5"
          fill="none"
          stroke="#161616"
          strokeWidth="0.7"
          strokeDasharray="1.4 1.4"
        />
        <path
          d="M966 368L969 371L975 365"
          fill="none"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <g transform="rotate(-2 938 405)">
          <rect
            x="916"
            y="395"
            width="52"
            height="25"
            rx="2.5"
            fill="#e0167f"
          />
          <rect
            x="913"
            y="392"
            width="52"
            height="25"
            rx="2.5"
            fill="#161616"
          />
          <T x={917} y={400} s={4.6} c="#ffb20f" w={800}>
            THE CRITIC SAYS
          </T>
          <path
            d={lines(917, 405, [42, 38, 16], 4)}
            stroke="#fff1d6"
            strokeWidth="1.3"
          />
        </g>
        <circle cx="884" cy="439.5" r="1.2" fill={LEAF} />
      </Obj>
    </g>
  );
}

const Piece = ({
  x,
  y,
  k,
  c,
}: {
  x: number;
  y: number;
  k: string;
  c: string;
}) => (
  <g
    transform={`translate(${x} ${y})`}
    fill={c}
    stroke={mix(c, NIGHT, 0.45)}
    strokeWidth="0.7"
  >
    <path d="M-4.5 0H4.5L3 -3H-3Z" />
    {k === "p" && (
      <path d="M-2.2 -3L-1.2 -8H1.2L2.2 -3ZM0 -12.6a2.7 2.7 0 1 0 .1 0Z" />
    )}
    {k === "r" && (
      <path d="M-2.6 -3L-2 -12H2L2.6 -3ZM-3.6 -17V-12H3.6V-17H1.9V-15H.9V-17H-.9V-15H-1.9V-17Z" />
    )}
    {k === "k" && (
      <path d="M-2.6 -3L-1.6 -13H1.6L2.6 -3ZM-3.3 -17L-2.2 -13H2.2L3.3 -17ZM-.7 -17V-19H-2V-20.4H-.7V-22H.7V-20.4H2V-19H.7V-17Z" />
    )}
    {k === "q" && (
      <path d="M-2.6 -3L-1.4 -13H1.4L2.6 -3ZM-3.6 -18L-2 -13H2L3.6 -18L1.6 -16L0 -19.5L-1.6 -16Z" />
    )}
    {k === "n" && (
      <path d="M-2.6 -3C-2 -8 1 -8 .5 -10L-3 -9.5L-3.5 -12L0 -16.5C4 -15.5 4 -9 2.8 -3Z" />
    )}
  </g>
);

export function Table() {
  return (
    <g>
      {/* Under the desk */}
      <Obj
        name="The computer"
        say="Every project starts here before it goes live."
        at="translate(966 602)"
      >
        <rect x="-44" y="-84" width="88" height="82" rx="5" fill="#1c1e22" />
        <rect
          x="-38"
          y="-78"
          width="54"
          height="70"
          rx="3"
          fill="#0e1115"
          stroke="#3a3e44"
        />
        {[
          [-24, -60, BLUE],
          [-24, -28, VIOLET],
        ].map(([x, y, c]) => (
          <g key={String(c)} transform={`translate(${x} ${y})`}>
            <circle
              r="12.5"
              fill="#191d24"
              stroke={String(c)}
              strokeWidth="1.8"
            />
            {range(7).map((i) => (
              <path
                key={i}
                d="M0 -2Q6 -6 4 -11Q-1 -9 0 -2Z"
                transform={`rotate(${i * 51.4})`}
                fill={String(c)}
                opacity="0.6"
              />
            ))}
            <circle r="2.6" fill={INK} />
          </g>
        ))}
        <path
          d="M-6 -72H12V-56H-6ZM-6 -50H12V-44H-6ZM-6 -40H12V-34H-6Z"
          fill="#2b2f37"
        />
        <path d="M-6 -47H12M-6 -37H12" stroke={ROSE} strokeWidth="1.5" />
        <path d="M-6 -26H12V-12H-6Z" fill="#3a3e44" />
        <path
          d={lines(
            22,
            -72,
            range(9).map(() => 16),
            5,
          )}
          stroke="#3a3e44"
          strokeWidth="1.8"
        />
        <circle
          cx="30"
          cy="-16"
          r="4"
          fill="none"
          stroke={LEAF}
          strokeWidth="1.6"
        />
        <path d="M-38 -2H-28V2H-38ZM28 -2H38V2H28Z" fill="#3a3e44" />
      </Obj>
      <Obj
        name="Sponsors"
        say="I brought two sponsors to UPES IET: Unstop and Coffee Dose."
        at="translate(1070 604)"
      >
        <path d="M-40 -44H40V0H-40Z" fill="#b98a5c" />
        <path
          d="M-40 -44L-52 -58H-8L0 -44ZM40 -44L52 -58H10L0 -44Z"
          fill="#cc9e6e"
        />
        <path d="M-6 -44H6V-30L0 -33L-6 -30Z" fill="#e2c79f" />
        <T x={-33} y={-18} s={11} w={700}>
          Event kit
        </T>
        <path
          d="M22 -24V-12M18 -20L22 -25L26 -20M31 -24V-12M27 -20L31 -25L35 -20"
          stroke={NIGHT}
          strokeWidth="1.6"
          fill="none"
        />
        <path d="M-33 -11H4" stroke={NIGHT} strokeWidth="1.3" />
        <path
          d="M-30 -58L-26 -76H-14L-12 -58ZM18 -58V-72L34 -70V-58Z"
          fill={INK}
          opacity="0.9"
        />
        <path d="M-25 -71H-16M-26 -66H-15" stroke={ROSE} strokeWidth="1.8" />
      </Obj>
      <Obj
        name="Class representative"
        say="I represent my B.Tech CSE class at UPES."
        at="translate(518 606)"
      >
        <path
          d="M-14 -62Q-14 -76 0 -76T14 -62"
          fill="none"
          stroke="#33588d"
          strokeWidth="4"
        />
        <path
          d="M-27 -40Q-27 -66 0 -66T27 -40V-5Q27 0 22 0H-22Q-27 0 -27 -5Z"
          fill="#6284ae"
        />
        <path
          d="M15 -62Q27 -56 27 -40V-5Q27 0 22 0H15Z"
          fill="#000"
          opacity="0.14"
        />
        <path
          d="M-20 -46H20"
          stroke={NIGHT}
          strokeWidth="1.8"
          strokeDasharray="3 1.5"
        />
        <path
          d="M14 -46V-39"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M-18 -30H18V-6Q18 -4 16 -4H-16Q-18 -4 -18 -6Z"
          fill="#4d6a8f"
        />
        <path d="M-18 -30H18V-26H-18Z" fill="#33588d" />
        <circle cx="-9" cy="-15" r="5.5" fill={GOLD} />
        <path
          d="M-12 -15L-10 -13L-6 -17.5"
          fill="none"
          stroke={NIGHT}
          strokeWidth="1.5"
        />
        <rect
          x="0"
          y="-20"
          width="13"
          height="9"
          rx="1.5"
          fill={ROSE}
          transform="rotate(-6 6 -15)"
        />
        <path
          d="M-27 -30L-33 -12V-3M27 -30L33 -12V-3"
          stroke="#33588d"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </Obj>
      <Obj
        name="First drafts"
        say="Every idea starts as a bad one. Parakh is the second version of an older project."
        at="translate(426 604)"
      >
        <path d="M-20 -44H20L15 0H-15Z" fill="#54585f" />
        <path
          d="M-20 -44H20M-18.5 -33H18.5M-17.5 -22H17.5M-16.5 -11H16.5M-12 -44L-9 0M-4 -44L-3 0M4 -44L3 0M12 -44L9 0"
          stroke="#777c85"
          strokeWidth="1.5"
        />
        <path
          d="M-15 -45L-11 -57L-2 -58L2 -48ZM0 -46L4 -60L14 -58L16 -46Z"
          fill={INK}
        />
        <path
          d="M-10 -55L-5 -48M6 -57L9 -49L14 -54"
          stroke="#9a948a"
          strokeWidth="1.2"
          fill="none"
        />
        <path d="M30 -2L27 -9L34 -15L43 -12L44 -3L37 1Z" fill={INK} />
        <path
          d="M31 -8L37 -5L41 -11"
          stroke="#9a948a"
          strokeWidth="1.2"
          fill="none"
        />
      </Obj>
      <path
        d="M900 512C880 570 900 600 926 596M850 512V592"
        stroke="#0e1115"
        strokeWidth="2.6"
        fill="none"
      />
      <g className="g-cut-drop">
        <rect x="814" y="590" width="72" height="13" rx="3" fill={INK} />
        {range(4).map((i) => (
          <g key={i}>
            <rect
              x={820 + i * 15}
              y="593"
              width="11"
              height="7"
              rx="1"
              fill="#cfc9be"
            />
            <path
              d={`M${824 + i * 15} 595v3M${827 + i * 15} 595v3`}
              stroke={NIGHT}
              strokeWidth="0.9"
            />
          </g>
        ))}
        <circle cx="881" cy="596.5" r="1.8" fill={ROSE} />
      </g>
      <g className="g-cut-drop">
        <ellipse cx="640" cy="640" rx="250" ry="30" fill={dark(ROSE, 0.35)} />
        <ellipse
          cx="640"
          cy="640"
          rx="226"
          ry="25"
          fill="none"
          stroke={GOLD}
          strokeWidth="3"
          strokeDasharray="10 7"
        />
        <ellipse cx="640" cy="640" rx="200" ry="20" fill={dark(ROSE, 0.5)} />
      </g>

      {/* Table top and drawers */}
      <g className="g-cut-drop">
        <path d="M108 510H392V602H108Z" fill="#6b4630" />
        <path d="M118 520H382V554H118ZM118 560H382V594H118Z" fill="#7f5539" />
        <path d="M118 520H382V522H118ZM118 560H382V562H118Z" fill="#94674a" />
        <path
          d="M124 548H376M124 542H300M160 588H376M124 582H280"
          stroke="#6f4931"
          strokeWidth="1"
        />
        <path
          d="M230 537H270M230 577H270"
          stroke={GOLD}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M230 536H270M230 576H270"
          stroke="#fff"
          strokeWidth="1"
          opacity="0.5"
          strokeLinecap="round"
        />
        <path d="M1124 510H1142V602H1124Z" fill="#6b4630" />
        <path d="M94 462H1146L1164 500H76Z" fill="#b98359" />
        <path
          d="M140 470H420M300 478H560M720 474H1010M160 490H330M820 492H1100M900 484H1060M460 494H700"
          stroke="#a37049"
          strokeWidth="1.2"
        />
        <path d="M76 500H1164V513H76Z" fill="#8f6140" />
        <path d="M76 500H1164V502.5H76Z" fill="#cf9c70" />
      </g>
      <g transform="translate(138 524)">
        <rect width="54" height="26" rx="2" fill={INK} transform="rotate(-3)" />
        <T x={6} y={12} s={9} w={700}>
          Ship it
        </T>
        <T x={6} y={20} s={6.5}>
          then fix it
        </T>
      </g>

      {/* Lamp */}
      <Obj
        name="The lamp"
        say="It gets brighter when you are here."
        at="translate(0 0)"
      >
        <ellipse cx="246" cy="470" rx="22" ry="6" fill={dark(GOLD, 0.3)} />
        <path d="M224 468Q224 460 246 460T268 468V470H224Z" fill={GOLD} />
        <path
          d="M246 460L230 408L262 366"
          fill="none"
          stroke={GOLD}
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M241 459L225 408L257 367"
          fill="none"
          stroke={STEEL}
          strokeWidth="1.3"
        />
        <circle cx="230" cy="408" r="5" fill={dark(GOLD, 0.35)} />
        <circle cx="230" cy="408" r="2" fill={INK} />
        <path d="M238 380L262 352Q268 348 274 354L282 384Z" fill={GOLD} />
        <path
          d="M262 352Q268 348 274 354L282 384L270 383Z"
          fill="#000"
          opacity="0.14"
        />
        <ellipse
          cx="260"
          cy="382"
          rx="22"
          ry="4"
          fill="#fff0c4"
          transform="rotate(5 260 382)"
        />
      </Obj>
      <Screens />

      <g className="g-cut-drop">
        <path
          d="M500 312h17v16l-3 2h-14Z"
          fill={GOLD}
          transform="rotate(4 508 320)"
        />
        <path
          d="M503 317h10M503 321h11M503 325h7"
          stroke={NIGHT}
          strokeWidth="1.1"
          transform="rotate(4 508 320)"
        />
        <path
          d="M500 335h16v15h-16Z"
          fill={ROSE}
          transform="rotate(-5 508 342)"
        />
        <path
          d="M503 342l3 3l6 -6"
          stroke={NIGHT}
          strokeWidth="1.4"
          fill="none"
          transform="rotate(-5 508 342)"
        />
        <path
          d="M990 330h16v15h-16Z"
          fill={LEAF}
          transform="rotate(5 998 337)"
        />
        <path
          d="M993 335h9M993 339h7"
          stroke={NIGHT}
          strokeWidth="1.1"
          transform="rotate(5 998 337)"
        />
      </g>

      <Obj
        name="Outreach Agent"
        slug="outreach-agent"
        say="It finds a contact and writes the email. I approve each one before it goes."
        at="translate(162 468)"
      >
        <path d="M-40 -22H40V0H-40Z" fill="#3a3e44" />
        <path d="M-33 -54H27V-8H-33Z" fill={INK} transform="rotate(-4)" />
        <path
          d="M-33 -54L-3 -34L27 -54"
          fill="none"
          stroke="#9a948a"
          strokeWidth="1.5"
          transform="rotate(-4)"
        />
        <path d="M-28 -44H34V-4H-28Z" fill="#fff8ea" />
        <path
          d="M-28 -44L3 -23L34 -44"
          fill="#efe5d0"
          stroke="#9a948a"
          strokeWidth="1.3"
        />
        <circle cx="3" cy="-25" r="5" fill={ROSE} />
        <path
          d="M0.5 -25L2.5 -23L6 -27"
          stroke={INK}
          strokeWidth="1.5"
          fill="none"
        />
        <path d="M-42 -20H42L38 0H-38Z" fill="#54585f" />
        <path d="M-42 -20H42V-17.5H-42Z" fill="#777c85" />
        <T y={-9} s={8} c={INK} mid>
          To approve
        </T>
      </Obj>
      <Obj
        name="Carlsen Checkmate"
        say="A 5-round chess tournament of UPES IET. I ran its PR and found its sponsors."
        at="translate(150 495)"
      >
        <path d="M-52 -14H48L58 0H-62Z" fill="#6b4630" />
        <path d="M-62 0H58V4H-62Z" fill="#4e3222" />
        {range(3).map((r) =>
          range(8).map((c) => {
            const w = (k: number) => 96 + k * 6;
            const p = (k: number, j: number) =>
              `${(-w(k) / 2 - 2 + (w(k) / 8) * j).toFixed(1)} ${-13 + k * 4}`;
            return (
              <path
                key={`${r}${c}`}
                d={`M${p(r, c)}L${p(r, c + 1)}L${p(r + 1, c + 1)}L${p(r + 1, c)}Z`}
                fill={(r + c) % 2 ? "#5d3d29" : "#ead9bd"}
              />
            );
          }),
        )}
        {(
          [
            [-42, -9, "r", INK],
            [-30, -9, "n", INK],
            [-18, -9, "q", INK],
            [-6, -9, "k", INK],
            [18, -9, "r", "#3a3e44"],
            [32, -9, "k", "#3a3e44"],
            [-34, -2, "p", INK],
            [-10, -2, "p", INK],
            [6, -5, "p", "#3a3e44"],
            [24, -2, "q", "#3a3e44"],
            [42, -2, "p", "#3a3e44"],
          ] as [number, number, string, string][]
        ).map(([x, y, k, c]) => (
          <Piece key={`${x}${y}`} x={x} y={y} k={k} c={c} />
        ))}
      </Obj>
      <Obj
        name="Notes"
        say="A graph on paper first, then in code."
        at="translate(352 492)"
      >
        <path d="M-58 -16H-2L0 3H-64ZM2 -16H56L64 3H0Z" fill="#fff8ea" />
        <path d="M-64 3H64V6H-64Z" fill={BLUE} />
        <path d="M0 -16V3" stroke="#b5afa4" strokeWidth="2" />
        <path
          d="M-48 -6L-36 -12M-48 -6L-36 -1M-36 -12L-20 -7M-36 -1L-20 -7"
          stroke="#33588d"
          strokeWidth="1.3"
        />
        {[
          [-48, -6, ORANGE],
          [-36, -12, BLUE],
          [-36, -1, LEAF],
          [-20, -7, ROSE],
        ].map(([x, y, c]) => (
          <ellipse
            key={`${x}${y}`}
            cx={x}
            cy={y}
            rx="4.2"
            ry="2.6"
            fill={String(c)}
          />
        ))}
        <path
          d="M9 -11H46M9 -7H50M10 -3H36"
          stroke="#8f8a82"
          strokeWidth="1.2"
        />
        <path d="M28 2L62 -13L65 -10L31 4L26 5Z" fill={GOLD} />
        <path d="M62 -13L65 -10L67 -13L64 -15Z" fill={ROSE} />
      </Obj>
      <Obj
        name="Pens"
        say="For the parts that a keyboard does not solve."
        at="translate(300 474)"
      >
        <path
          d="M-7 -20L-11 -42M-2 -20L-3 -48M3 -20L6 -44M7 -20L13 -38"
          stroke={ROSE}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M-2 -20L-3 -48"
          stroke={BLUE}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M3 -20L6 -44"
          stroke={GOLD}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path d="M5.5 -42L6.2 -48" stroke={NIGHT} strokeWidth="2" />
        <path d="M-11 -24H11L9 0H-9Z" fill="#6284ae" />
        <path d="M-10.5 -18H10.5M-10 -13H10" stroke={INK} strokeWidth="1.5" />
      </Obj>

      {/* Keyboard, mouse, phone */}
      <g className="g-cut-drop">
        <path d="M508 474H806L816 497H498Z" fill="#23262c" />
        <path d="M524 477H704L710 494H518Z" fill="#3a3e44" />
        {range(4).map((r) =>
          range(16).map((c) => (
            <rect
              key={`${r}${c}`}
              x={526 - r * 1.5 + c * (11 + r * 0.2)}
              y={478.5 + r * 3.8}
              width="9"
              height="2.9"
              rx="0.8"
              fill={
                (r * 5 + c) % 13 === 0
                  ? ORANGE
                  : (r + c) % 11 === 0
                    ? BLUE
                    : "#d8d2c6"
              }
            />
          )),
        )}
        <ellipse cx="748" cy="487" rx="10" ry="6" fill={INK} />
        <path d="M748 481V486M740 485.5H756" stroke="#9a948a" strokeWidth="1" />
      </g>
      <Obj
        name="Coffee Dose"
        say="It sponsored both flagship events of UPES IET."
        at="translate(836 490)"
      >
        <ellipse cy="0" rx="21" ry="5" fill={INK} />
        <path d="M-13 -28H13L11 -4Q10 0 0 0T-11 -4Z" fill={ROSE} />
        <path
          d="M13 -23Q24 -23 22 -14T11 -8"
          fill="none"
          stroke={ROSE}
          strokeWidth="4"
        />
        <ellipse cy="-28" rx="13" ry="3.6" fill={light(ROSE, 0.3)} />
        <ellipse cy="-27.5" rx="10.5" ry="2.5" fill="#4a2b1c" />
        <ellipse cx="0" cy="-13" rx="5" ry="6" fill={INK} />
        <path
          d="M0 -19Q-3 -13 0 -7"
          stroke="#6b3d28"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          className="g-desk-steam"
          d="M-6 -36Q-11 -43 -6 -50T-6 -62M1 -36Q-4 -45 1 -52T1 -68M8 -36Q3 -43 8 -50T8 -60"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.55"
        />
      </Obj>
      <Obj
        name="Waffle Da!"
        slug="waffle-da"
        say="The website and the app of a waffle brand."
        at="translate(912 490)"
      >
        <ellipse cy="0" rx="38" ry="7" fill={INK} />
        <ellipse cy="-1" rx="28" ry="4.5" fill="#cfc9be" />
        <path d="M-24 -4Q-24 -13 0 -13T24 -4Q24 1 0 1T-24 -4Z" fill="#b8742f" />
        <ellipse cy="-9" rx="24" ry="7" fill="#e0a04c" />
        <path
          d="M-19 -12L9 -3M-11 -14.5L18 -5M0 -16L23 -9M19 -12L-9 -3M11 -14.5L-18 -5M0 -16L-23 -9"
          stroke="#b8742f"
          strokeWidth="1.5"
        />
        <path
          d="M-13 -11Q-8 -17 0 -16Q12 -17 14 -10Q12 -7 9 -8Q9 -1 6 -1T3 -7Q-3 -5 -6 -7Q-7 -3 -9 -4T-13 -11Z"
          fill="#5a2f1c"
        />
        <circle cx="0" cy="-17" r="5" fill="#d8394e" />
        <path
          d="M0 -21L4 -26M-3 -21L0 -22L3 -20"
          stroke={LEAF}
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M-7 -14l2 1M6 -12l2 -1M-2 -10l2 .5"
          stroke={INK}
          strokeWidth="1.2"
        />
      </Obj>
      <Obj
        name="Samiksha"
        slug="samiksha"
        say="An AI research desk for Indian stocks."
        at="translate(1022 474)"
      >
        <path d="M-10 0L-4 -14H10L14 0Z" fill="#54585f" />
        <g transform="rotate(-3)">
          <rect x="-40" y="-66" width="80" height="58" rx="5" fill="#23262c" />
          <rect x="-36" y="-62" width="72" height="50" rx="2" fill="#0f1420" />
          <T x={-32} y={-54} s={6.5} c={INK} w={700}>
            Samiksha
          </T>
          <path
            d="M-36 -44H36M-36 -34H36M-36 -24H36"
            stroke="#273146"
            strokeWidth="0.7"
          />
          {[
            [-30, -28, 9, 1],
            [-23, -33, 8, 1],
            [-16, -30, 7, 0],
            [-9, -36, 10, 1],
            [-2, -40, 7, 1],
            [5, -35, 8, 0],
            [12, -39, 9, 1],
            [19, -45, 8, 1],
            [26, -42, 7, 0],
            [31, -47, 9, 1],
          ].map(([x, y, h, up]) => (
            <path
              key={x}
              d={`M${x} ${y - 3}V${y + h + 3}M${x - 2} ${y}h4v${h}h-4Z`}
              fill={up ? LEAF : ROSE}
              stroke={up ? LEAF : ROSE}
              strokeWidth="0.9"
            />
          ))}
          <path
            d={range(14)
              .map((i) => `M${-33 + i * 5} -14v${-2 - ((i * 5) % 6)}`)
              .join("")}
            stroke="#4d6a8f"
            strokeWidth="2.6"
          />
        </g>
      </Obj>
      <Obj
        name="The microphone"
        say="I hosted Campus X Corporate live, for close to 150 registrations."
        at="translate(1106 480)"
      >
        <ellipse rx="19" ry="5" fill="#23262c" />
        <path d="M0 -2V-32" stroke="#54585f" strokeWidth="4" />
        <path
          d="M-13 -50V-42Q-13 -30 0 -30T13 -42V-50"
          fill="none"
          stroke="#54585f"
          strokeWidth="3"
        />
        <rect x="-9" y="-72" width="18" height="36" rx="9" fill={STEEL} />
        <path
          d="M-9 -64H9M-9 -60H9M-9 -56H9M-9 -52H9M-5 -70V-50M0 -72V-50M5 -70V-50"
          stroke="#777c85"
          strokeWidth="0.9"
        />
        <path d="M-9 -49H9V-46H-9Z" fill={ROSE} />
      </Obj>
      <Obj
        name="The phone"
        say="The team in Dubai is one message away."
        at="translate(980 494)"
      >
        <path d="M-12 -12H12L17 2H-17Z" fill={NIGHT} />
        <path d="M-10 -10.5H10L13.5 0H-13.5Z" fill="#33588d" />
        <path d="M-6 -8H7L9 -2H-7Z" fill={INK} />
        <path d="M-4 -6H4M-4 -4H2" stroke={NIGHT} strokeWidth="0.9" />
      </Obj>
    </g>
  );
}

/* On the sill and in front: plants and the person */

export function Sill() {
  return (
    <g className="g-cut-drop g-desk-none">
      <Pot x={424} y={285} s={1} />
      <Pot x={456} y={285} s={0.85} c="#6284ae" kind={1} />
      <Pot x={734} y={285} s={0.9} c="#cfc9be" kind={2} />
      <path
        d="M690 285V277H718V285ZM693 277V270H715V277Z"
        fill={dark(VIOLET, 0.3)}
      />
      <path d="M693 277V270H715V277Z" fill={ORANGE} />
    </g>
  );
}

export function Me() {
  const hood = "#dc955a";
  return (
    <Obj name="Mayank" say="AI/ML engineering student and full-stack builder.">
      {/* Chair */}
      <path d="M632 590H648V628H632Z" fill="#54585f" />
      <path
        d="M640 622L584 642M640 622L696 642M640 622V650"
        stroke="#2a2d34"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {[
        [582, 646],
        [698, 646],
        [640, 654],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5.5" fill={NIGHT} />
      ))}
      {/* Arms and body */}
      <path
        d="M596 478C572 484 560 498 566 512C574 520 592 518 602 510ZM684 478C708 484 720 498 714 512C706 520 688 518 678 510Z"
        fill={dark(hood, 0.16)}
      />
      <path
        d="M572 496C566 490 570 484 578 485M708 496C714 490 710 484 702 485"
        stroke={SKIN}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M584 592C582 540 580 500 590 480C598 464 618 458 640 458S682 464 690 480C700 500 698 540 696 592Z"
        fill={hood}
      />
      <path
        d="M676 470C692 482 692 530 690 592H696C698 540 700 500 690 480Z"
        fill="#000"
        opacity="0.14"
      />
      <path
        d="M596 482C602 510 600 540 602 556M684 482C678 510 680 540 678 556"
        stroke={dark(hood, 0.28)}
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M610 476C616 500 664 500 670 476C668 458 652 452 640 452S612 458 610 476Z"
        fill={dark(hood, 0.2)}
      />
      <path
        d="M617 474C624 490 656 490 663 474"
        fill="none"
        stroke={dark(hood, 0.42)}
        strokeWidth="2"
      />
      <path d="M628 440H652V462Q640 470 628 462Z" fill={dark(SKIN, 0.18)} />
      {/* Chair back */}
      <path
        d="M588 524Q588 512 602 512H678Q692 512 692 524L688 594Q688 604 676 604H604Q592 604 592 594Z"
        fill="#23262c"
      />
      <path
        d="M598 526Q598 520 606 520H674Q682 520 682 526L679 588Q679 594 672 594H608Q601 594 601 588Z"
        fill="#33373f"
      />
      <path
        d={
          range(9)
            .map((i) => `M601 ${528 + i * 7.5}H679`)
            .join("") +
          range(11)
            .map((i) => `M${604 + i * 7.2} 521V593`)
            .join("")
        }
        stroke="#23262c"
        strokeWidth="1.3"
      />
      <path d="M562 556H588V564H562ZM692 556H718V564H692Z" fill="#23262c" />
      {/* Head */}
      <path d="M612 424q-7 -1 -6 7t8 8ZM668 424q7 -1 6 7t-8 8Z" fill={SKIN} />
      <path
        d="M611 420C606 384 622 372 640 372S674 384 669 420C668 440 658 452 640 452S612 440 611 420Z"
        fill="#241c19"
      />
      <path
        d="M618 392C616 410 618 430 624 444M627 382C623 404 626 432 632 449M640 377V451M653 382C657 404 654 432 648 449M662 392C664 410 662 430 656 444"
        stroke="#3b2f2a"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M622 374L618 366L628 371L632 363L638 371L646 363L648 371L658 366L657 375Z"
        fill="#241c19"
      />
      <path
        d="M606 424C602 356 678 356 674 424"
        fill="none"
        stroke={NIGHT}
        strokeWidth="6.5"
      />
      <path
        d="M610 402C612 366 668 366 670 402"
        fill="none"
        stroke="#54585f"
        strokeWidth="1.5"
      />
      <rect x="598" y="412" width="14" height="29" rx="6" fill={ROSE} />
      <rect x="668" y="412" width="14" height="29" rx="6" fill={ROSE} />
      <path
        d="M601 418V435M679 418V435"
        stroke={light(ROSE, 0.4)}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Obj>
  );
}

/** Light that gets stronger under the mouse. */
export function Glow() {
  return (
    <g className="g-desk-none">
      <defs>
        <radialGradient id="desk-g">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="desk-b">
          <stop offset="0" stopColor="#a9c8ff" stopOpacity="0.34" />
          <stop offset="1" stopColor="#a9c8ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="desk-l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0c4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff0c4" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M239 382L170 496H350L282 386Z" fill="url(#desk-l)" />
      {range(4).flatMap((k) =>
        range(9).map((i) => (
          <circle
            key={`${k}${i}`}
            cx={90 + k * 266 + i * 29.5}
            cy={71 + Math.sin(((i + 0.5) / 9) * Math.PI) * 17}
            r="15"
            fill="url(#desk-g)"
          />
        )),
      )}
      <ellipse cx="396" cy="400" rx="170" ry="110" fill="url(#desk-b)" />
      <ellipse cx="640" cy="390" rx="180" ry="130" fill="url(#desk-b)" />
      <ellipse cx="884" cy="400" rx="170" ry="110" fill="url(#desk-b)" />
    </g>
  );
}
