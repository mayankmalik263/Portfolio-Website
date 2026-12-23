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
  VIOLET,
  WOOD,
} from "./paper-parts";
import { dark, light, Person, range } from "./release-scenes";

/**
 * "People I lead" as a concert hall, in a 1240 x 640 view. Each group has its true number of people:
 * 1,160 in the balcony, 100, 60 and 60 on the stage, and 13 at the front. The three Enablers stand before their group.
 */
const SKIN = ["#d9a47c", "#b97f58", "#e8bd98"];
const dots = (pts: [number, number][], dy = 0) =>
  pts.map(([x, y]) => `M${x.toFixed(1)} ${(y + dy).toFixed(1)}h.01`).join("");

/** Many small people, drawn as thick round dots: a body, a face and hair. */
const Crowd = ({
  x,
  y,
  rows,
  cols,
  gap,
  lift = 19,
  color,
  s = 1,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
  gap: number;
  lift?: number;
  color: string;
  s?: number;
}) => (
  <g strokeLinecap="round" fill="none">
    {range(rows).map((r) => {
      const k = rows - 1 - r;
      const pts = range(cols).map((i): [number, number] => [
        x + i * gap + (k % 2) * gap * 0.5,
        y - k * lift - Math.sin(((i + 0.5) / cols) * Math.PI) * 5,
      ]);
      return (
        <g key={r}>
          <path
            d={pts
              .map(([px, py]) => `M${px.toFixed(1)} ${py.toFixed(1)}v${7 * s}`)
              .join("")}
            stroke={k % 2 ? dark(color, 0.16) : color}
            strokeWidth={12 * s}
          />
          {SKIN.map((c, q) => (
            <path
              key={c}
              d={dots(
                pts.filter((_, i) => ((i * 5 + r * 3) % 7) % 3 === q),
                -11 * s,
              )}
              stroke={c}
              strokeWidth={8.6 * s}
            />
          ))}
          <path
            d={pts
              .map(
                ([px, py]) =>
                  `M${(px - 2.6 * s).toFixed(1)} ${(py - 14.4 * s).toFixed(1)}h${5.2 * s}`,
              )
              .join("")}
            stroke="#2b211c"
            strokeWidth={3.8 * s}
          />
        </g>
      );
    })}
  </g>
);

const Riser = ({
  x,
  y,
  w,
  rows,
  lift = 19,
  c,
}: {
  x: number;
  y: number;
  w: number;
  rows: number;
  lift?: number;
  c: string;
}) => (
  <g>
    {range(rows).map((r) => (
      <path
        key={r}
        d={`M${x} ${y - (rows - 1 - r) * lift + 14}H${x + w}V${y + 30}H${x}Z`}
        fill={dark(c, 0.62 - r * 0.05)}
      />
    ))}
    <path
      d={`M${x - 6} ${y + 16}H${x + w + 6}V${y + 32}H${x - 6}Z`}
      fill={dark(c, 0.3)}
    />
  </g>
);

const SPOTS: [string, number, number, number][] = [
  ["0", 252, 400, 200],
  ["1", 236, 216, 230],
  ["2", 620, 206, 170],
  ["3", 1004, 216, 190],
  ["4", 988, 400, 200],
];
const HEADS = range(1160).map((i): [number, number] => {
  const c = i % 116;
  const r = Math.floor(i / 116);
  return [
    92 + c * 9.2 + (r % 2) * 4.6,
    42 + r * 8.6 + Math.sin((c / 115) * Math.PI) * 14,
  ];
});

export const HALL: PaperLayer[] = [
  {
    depth: -7,
    art: (
      <g>
        <rect x="-40" y="-40" width="1320" height="720" fill="#241a33" />
        <path
          d={range(27)
            .map((i) => `M${i * 48 - 20} -40V680`)
            .join("")}
          stroke="#2c2040"
          strokeWidth="22"
        />
        {/* the school in the balcony: one dot is one student */}
        <g data-key="5" className="g-paper-obj">
          <path d="M60 20Q620 60 1180 20V130Q620 172 60 130Z" fill="#3a2d57" />
          <g strokeLinecap="round" fill="none">
            {range(10).map((r) => {
              const row = HEADS.slice(r * 116, r * 116 + 116);
              return (
                <g key={r}>
                  <path
                    d={dots(row, 6.4)}
                    stroke={r % 2 ? "#dfe6f2" : "#fff"}
                    strokeWidth="7.4"
                  />
                  <path d={dots(row)} stroke={SKIN[r % 3]} strokeWidth="5.6" />
                  <path
                    d={dots(row, -1.8)}
                    stroke="#2b211c"
                    strokeWidth="3.4"
                  />
                </g>
              );
            })}
          </g>
          <path
            d="M50 128Q620 176 1190 128V156Q620 204 50 156Z"
            fill="#8c2f45"
          />
          <path
            d="M50 128Q620 176 1190 128"
            stroke={GOLD}
            strokeWidth="5"
            fill="none"
          />
          <path
            d={range(28)
              .map((i) => {
                const x = 66 + i * 41;
                const y = 156 + Math.sin(((x - 50) / 1140) * Math.PI) * 24;
                return `M${x} ${y.toFixed(1)}q20 16 41 0`;
              })
              .join("")}
            stroke={GOLD}
            strokeWidth="3"
            fill="none"
          />
          <Label x={620} y={176} w={290} c={NIGHT} t={INK} s={15}>
            Model School Rohtak: about 1,160
          </Label>
        </g>
      </g>
    ),
  },
  {
    depth: -4,
    art: (
      <g>
        <path
          d="M-40 -40H1280V22Q1200 58 1100 22Q1010 58 910 22Q820 58 720 22Q620 58 520 22Q420 58 330 22Q230 58 140 22Q50 58 -40 22Z"
          fill="#a3203f"
        />
        <path
          d="M-40 14Q50 50 140 14Q230 50 330 14Q420 50 520 14Q620 50 720 14Q820 50 910 14Q1010 50 1100 14Q1200 50 1280 14"
          stroke={GOLD}
          strokeWidth="4"
          fill="none"
        />
        <path d="M-40 250H1280V680H-40Z" fill="#5b3a26" />
        <path
          d={range(9)
            .map((i) => `M-40 ${300 + i * 42}H1280`)
            .join("")}
          stroke="#6b4630"
          strokeWidth="2"
        />
        {/* the three groups at the back */}
        <g data-key="1" className="g-paper-obj">
          <Riser x={70} y={326} w={356} rows={5} c={BLUE} />
          <Crowd x={86} y={322} rows={5} cols={20} gap={17} color={BLUE} />
          {[120, 214, 330, 392].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${316 - (i % 2) * 38}h13v16h-13Z`}
              fill="#fffaf0"
              transform={`rotate(${i * 9 - 12} ${x} 316)`}
            />
          ))}
          <Label
            x={236}
            y={353}
            w={252}
            c={dark(BLUE, 0.68)}
            t={light(BLUE, 0.5)}
            s={14}
          >
            SAMARTH interns: about 100
          </Label>
        </g>
        <g data-key="2" className="g-paper-obj">
          <Riser x={472} y={300} w={296} rows={4} c={LEAF} />
          <Crowd x={488} y={296} rows={4} cols={15} gap={18.4} color={LEAF} />
          {[510, 584, 662, 742].map((x, i) => (
            <g key={x} transform={`translate(${x} ${300 - (i % 2) * 19})`}>
              <path d="M-5 0H5L4 -8H-4Z" fill="#c25d3a" />
              <path
                d="M0 -8V-14M0 -12q-8 0 -8 -7q8 0 8 7M0 -14q0 -8 8 -8q0 8 -8 8"
                fill="#4f8a4a"
                stroke="#4f8a4a"
              />
            </g>
          ))}
          <Label
            x={620}
            y={327}
            w={210}
            c={dark(LEAF, 0.68)}
            t={light(LEAF, 0.5)}
            s={14}
          >
            SRIJAN interns: about 60
          </Label>
        </g>
        <g data-key="3" className="g-paper-obj">
          <Riser x={818} y={326} w={370} rows={4} c={GOLD} />
          <Crowd x={836} y={322} rows={4} cols={15} gap={22} color={GOLD} />
          {[862, 930, 1002, 1090, 1150].map((x, i) => (
            <g key={x} transform={`translate(${x} ${324 - (i % 2) * 19})`}>
              <path
                d="M-9 0V-11L0 -8L9 -11V0L0 3Z"
                fill={[ROSE, TEAL, "#fffaf0"][i % 3]}
                stroke={NIGHT}
                strokeWidth="1"
              />
            </g>
          ))}
          <Label
            x={1004}
            y={353}
            w={210}
            c={dark(GOLD, 0.7)}
            t={light(GOLD, 0.5)}
            s={14}
          >
            My class: about 60
          </Label>
        </g>
        <path
          d="M-40 -40H60Q30 210 88 420Q30 540 40 680H-40ZM1280 -40H1180Q1210 210 1152 420Q1210 540 1200 680H1280Z"
          fill="#8c1a36"
        />
        <path
          d="M-20 -40Q0 300 -10 680M14 -40Q20 300 34 680M40 -40Q14 200 62 420M1260 -40Q1240 300 1250 680M1226 -40Q1220 300 1206 680M1200 -40Q1226 200 1178 420"
          stroke="#a3203f"
          strokeWidth="7"
          fill="none"
        />
        <path
          d="M30 408Q60 432 96 412L92 432Q60 448 32 428ZM1210 408Q1180 432 1144 412L1148 432Q1180 448 1208 428Z"
          fill={GOLD}
        />
      </g>
    ),
  },
  {
    depth: -1,
    art: (
      <g>
        {/* the three Enablers */}
        <g data-key="1" className="g-paper-obj">
          {[372, 402, 432].map((x, i) => (
            <Person
              key={x}
              x={x}
              y={404}
              s={0.86}
              shirt="#33588d"
              hair={["#2b211c", "#4a3226", "#1c1614"][i]}
              skin={SKIN[i]}
              up={i === 1 ? "r" : ""}
            />
          ))}
          <Label
            x={402}
            y={421}
            w={74}
            c={dark(BLUE, 0.68)}
            t={light(BLUE, 0.5)}
            s={12}
          >
            3 Enablers
          </Label>
        </g>
        {/* UPES IET: 13 people, a chess table and a system design board */}
        <g data-key="0" className="g-paper-obj">
          <path d="M70 548H470L480 566H60Z" fill={dark(VIOLET, 0.3)} />
          <path d="M60 566H480V580H60Z" fill={dark(VIOLET, 0.55)} />
          <g>
            <rect
              x="84"
              y="398"
              width="104"
              height="66"
              rx="4"
              fill="#fffaf0"
              stroke={WOOD}
              strokeWidth="5"
            />
            <path
              d="M94 410h24v14h-24ZM152 408h24v14h-24ZM124 440h26v14h-26ZM118 417H152M164 422V432L150 442M106 424V432L124 444"
              fill="none"
              stroke="#6f5aa8"
              strokeWidth="2.6"
            />
            <path
              d="M100 466L92 548M172 466L180 548"
              stroke={WOOD}
              strokeWidth="5"
            />
          </g>
          {range(6).map((i) => (
            <Person
              key={i}
              x={206 + i * 41}
              y={522}
              s={0.98}
              shirt={i % 2 ? "#8f74c4" : VIOLET}
              skin={SKIN[i % 3]}
              hair={i % 3 ? "#2b211c" : "#4a3226"}
              up={(["", "l", "", "r", "", "lr"] as const)[i]}
            />
          ))}
          {range(7).map((i) => (
            <Person
              key={i}
              x={94 + i * 46}
              y={562}
              s={1.06}
              shirt={i % 2 ? VIOLET : "#8f74c4"}
              skin={SKIN[(i + 1) % 3]}
              hair={i % 2 ? "#2b211c" : "#1c1614"}
              up={(["l", "", "", "", "r", "", ""] as const)[i]}
            />
          ))}
          <g transform="translate(436 562)">
            <path
              d="M-24 0L-18 -28H22L28 0"
              fill="none"
              stroke={WOOD}
              strokeWidth="5"
            />
            <path d="M-30 -28H34V-36H-30Z" fill={INK} />
            <path
              d={range(4)
                .map((i) => `M${-30 + i * 16} -36h8v8h-8Z`)
                .join("")}
              fill={NIGHT}
            />
            <path
              d="M-20 -36V-46M-23 -36H-17M-20 -46a3 3 0 1 1 .1 0M-4 -36L-2 -50H4L6 -36ZM-3 -50H5V-54H-3ZM18 -36L19 -52L22 -58L25 -52L26 -36Z"
              fill="#8c2f45"
              stroke="#8c2f45"
              strokeWidth="2"
            />
          </g>
          <Label
            x={270}
            y={586}
            w={236}
            c={dark(VIOLET, 0.68)}
            t={light(VIOLET, 0.4)}
            s={15}
          >
            UPES IET Community: 13
          </Label>
        </g>
        {/* PR for two clubs, with visiting teams */}
        <g data-key="4" className="g-paper-obj">
          <path d="M770 548H1170L1180 566H760Z" fill={dark(ROSE, 0.3)} />
          <path d="M760 566H1180V580H760Z" fill={dark(ROSE, 0.55)} />
          <path d="M800 400H1140V446H800Z" fill="#fffaf0" />
          <path d="M800 400V548M1140 400V548" stroke={WOOD} strokeWidth="6" />
          <path d="M800 400H1140V407H800ZM800 439H1140V446H800Z" fill={ROSE} />
          <T x={970} y={430} s={20} mid>
            Riwaayat-e-Prastav
          </T>
          {[
            [842, TEAL, "r"],
            [902, ORANGE, ""],
            [962, "#c25d71", "lr"],
            [1022, LEAF, ""],
            [1082, BLUE, "l"],
          ].map(([x, c, up], i) => (
            <g key={i}>
              <Person
                x={Number(x)}
                y={556}
                s={1.24}
                shirt={String(c)}
                skin={SKIN[i % 3]}
                hair={i % 2 ? "#2b211c" : "#4a3226"}
                up={up as "r" | "l" | "lr" | ""}
              />
            </g>
          ))}
          <g transform="translate(862 474) rotate(-16)">
            <path d="M-4 -5L26 -17V15L-4 5Z" fill={ROSE} />
            <path d="M-12 -6H-3V6H-12Z" fill={INK} />
            <path
              d="M32 -12L42 -17M33 -1H45M32 10L42 15"
              stroke={GOLD}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
          {[1128, 1152].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 562V486`} stroke={STEEL} strokeWidth="3" />
              <path
                d={`M${x} 486H${x + 26}L${x + 19} 495L${x + 26} 504H${x}Z`}
                fill={i ? GOLD : TEAL}
              />
            </g>
          ))}
          <Label
            x={970}
            y={586}
            w={246}
            c={dark(ROSE, 0.68)}
            t={light(ROSE, 0.4)}
            s={15}
          >
            IEEE CIS and Manthan
          </Label>
        </g>
        {SPOTS.map(([k, x, y, w]) => (
          <path
            key={k}
            data-key={k}
            className="g-paper-spot"
            d={`M${620 + (x - 620) * 0.7 - 14} -20H${620 + (x - 620) * 0.7 + 14}L${x + w} ${y + 190}H${x - w}Z`}
            fill="#fff3cf"
          />
        ))}
        <path
          data-key="5"
          className="g-paper-spot"
          d="M606 660L60 10Q620 60 1180 10L634 660Z"
          fill="#fff3cf"
        />
      </g>
    ),
  },
  {
    depth: 6,
    art: (
      <g>
        {/* Mayank, from behind, at the desk of the conductor */}
        <path d="M528 640L546 588H694L712 640Z" fill="#8c2f45" />
        <path d="M536 588H704V578H536Z" fill={GOLD} />
        <path
          d="M604 470L560 446L526 398M636 470L686 440L700 388"
          stroke="#1d2027"
          strokeWidth="21"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M526 398L522 390M700 388L702 380"
          stroke="#fffaf0"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <circle cx="520" cy="380" r="10" fill="#c98f68" />
        <circle cx="703" cy="370" r="10" fill="#c98f68" />
        <path
          d="M703 368L742 304"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="703" cy="372" r="5" fill={WOOD} />
        <path
          d="M582 580V478Q582 446 620 446T658 478V580Q640 592 632 626L620 584L608 626Q600 592 582 580Z"
          fill="#1d2027"
        />
        <path d="M620 452V584" stroke="#2c3039" strokeWidth="3" />
        <circle cx="612" cy="556" r="2.6" fill={GOLD} />
        <circle cx="628" cy="556" r="2.6" fill={GOLD} />
        <path d="M606 440H634V456Q620 464 606 456Z" fill="#fffaf0" />
        <path d="M609 424H631V444H609Z" fill="#b97f58" />
        <circle cx="596" cy="408" r="6" fill="#c98f68" />
        <circle cx="644" cy="408" r="6" fill="#c98f68" />
        <path
          d="M595 412C588 366 652 366 645 412C644 432 632 438 620 438S596 432 595 412Z"
          fill="#241c19"
        />
        <path
          d="M602 396Q610 380 624 380M612 432Q620 436 630 431"
          stroke="#3b2d27"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <Label x={620} y={616} w={86} c={NIGHT} t={GOLD} s={18}>
          Mayank
        </Label>
      </g>
    ),
  },
];
