import type { ReactNode } from "react";
import { MONTHS } from "@/data/home";
import type { PaperLayer } from "./PaperStage";
import {
  BLUE,
  Bot,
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
 * "Where I committed" as a railway from June to December, in a 1240 x 580 view. One month is 163 wide.
 * Each platform is as long as its job, and each station shows what the job was. The season changes from left to right.
 */
const X = (month: number) => 50 + month * 163;
const G = 452; // the top of the platforms

const Page = ({
  x,
  y,
  s = 1,
  c,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  c: string;
  children?: ReactNode;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width="92" height="62" rx="4" fill="#fffaf0" />
    <path d="M0 4Q0 0 4 0H88Q92 0 92 4V12H0Z" fill="#2a2d34" />
    <circle cx="7" cy="6" r="2" fill={ROSE} />
    <circle cx="13" cy="6" r="2" fill={GOLD} />
    <circle cx="19" cy="6" r="2" fill={LEAF} />
    <rect x="6" y="18" width="38" height="24" rx="2" fill={c} />
    <path
      d="M50 21H84M50 27H78M50 33H82M6 48H84M6 54H62"
      stroke="#c9c1b0"
      strokeWidth="2.4"
    />
    {children}
  </g>
);

const Newcycl = () => (
  <g data-key="Newcycl" className="g-paper-obj">
    <path d={`M${X(0) + 34} ${G}V292H${X(0) + 292}V${G}Z`} fill="#4f8f7a" />
    <path
      d={range(13)
        .map((i) => `M${X(0) + 44 + i * 20} 300V${G}`)
        .join("")}
      stroke="#468370"
      strokeWidth="6"
    />
    <path
      d={`M${X(0) + 22} 296L${X(0) + 60} 252H${X(0) + 266}L${X(0) + 304} 296Z`}
      fill="#2f6353"
    />
    <path
      d={range(9)
        .map((i) => `M${X(0) + 68 + i * 23} 256L${X(0) + 48 + i * 28} 292`)
        .join("")}
      stroke="#3b7564"
      strokeWidth="3"
    />
    <rect
      x={X(0) + 84}
      y="216"
      width="158"
      height="40"
      rx="6"
      fill={NIGHT}
      stroke={LEAF}
      strokeWidth="3"
    />
    <image
      href="/logos/newcycl_logo.jpg"
      x={X(0) + 90}
      y="222"
      width="28"
      height="28"
    />
    <T x={X(0) + 126} y={244} s={22} c={INK}>
      Newcycl
    </T>
    {/* the two websites */}
    <Page x={X(0) + 48} y={308} c={LEAF}>
      <T x={25} y={33} s={7.4} mid>
        rawbin.in
      </T>
    </Page>
    <Page x={X(0) + 150} y={308} c={TEAL}>
      <T x={25} y={33} s={8} mid>
        Newcycl
      </T>
    </Page>
    {/* reels on a phone */}
    <rect x={X(0) + 252} y="306" width="32" height="62" rx="5" fill={NIGHT} />
    <rect x={X(0) + 255} y="311" width="26" height="50" rx="2" fill={ROSE} />
    <path d={`M${X(0) + 263} 328V344L${X(0) + 276} 336Z`} fill="#fff" />
    {/* the sorting belt */}
    <rect x={X(0) + 40} y="414" width="168" height="12" rx="6" fill="#23262c" />
    {range(8).map((i) => (
      <circle key={i} cx={X(0) + 48 + i * 22} cy="420" r="4" fill={STEEL} />
    ))}
    <path
      d={`M${X(0) + 56} 426V${G}M${X(0) + 190} 426V${G}`}
      stroke="#23262c"
      strokeWidth="6"
    />
    <path
      d={`M${X(0) + 52} 414V398L${X(0) + 55} 392H${X(0) + 61}L${X(0) + 64} 398V414Z`}
      fill={TEAL}
    />
    <path
      d={`M${X(0) + 80} 414V394H${X(0) + 104}V414ZM${X(0) + 80} 394L${X(0) + 86} 388H${X(0) + 110}L${X(0) + 104} 394`}
      fill="#c58a54"
      stroke="#9a6838"
    />
    <path d={`M${X(0) + 122} 414V396H${X(0) + 136}V414Z`} fill={STEEL} />
    <path
      d={`M${X(0) + 122} 402H${X(0) + 136}M${X(0) + 122} 408H${X(0) + 136}`}
      stroke="#8f8a82"
    />
    <path
      d={`M${X(0) + 152} 414L${X(0) + 156} 392H${X(0) + 176}L${X(0) + 180} 414Z`}
      fill="#fffaf0"
    />
    {[BLUE, LEAF, GOLD].map((c, i) => (
      <g key={c} transform={`translate(${X(0) + 214 + i * 27} ${G})`}>
        <path d="M0 0L-2 -32H24L22 0Z" fill={c} />
        <path d="M-4 -32H26V-38H-4Z" fill={dark(c, 0.3)} />
        <path
          d="M6 -18L11 -26L16 -18M17 -14H5"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
        />
      </g>
    ))}
    {/* top 2 */}
    <g transform={`translate(${X(0) + 292} 262)`}>
      <path d="M-10 12L-16 42L-4 34L2 44L6 14Z" fill="#a83a52" />
      <path
        d={range(12)
          .map(
            (i) =>
              `M0 0L${(Math.cos(i * 0.524) * 25).toFixed(1)} ${(Math.sin(i * 0.524) * 25).toFixed(1)}`,
          )
          .join("")}
        stroke={GOLD}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle r="18" fill="#fff1d6" />
      <T y={-1} s={11} mid>
        Top
      </T>
      <T y={12} s={14} mid>
        2
      </T>
    </g>
  </g>
);

const Launch7 = () => (
  <g data-key="Launch7" className="g-paper-obj">
    {/* gantry and rocket */}
    <path
      d={`M${X(2) + 104} ${G}V120M${X(2) + 132} ${G}V120`}
      stroke="#d1495f"
      strokeWidth="5"
    />
    <path
      d={range(11)
        .map(
          (i) =>
            `M${X(2) + 104} ${G - i * 30}L${X(2) + 132} ${G - 30 - i * 30}M${X(2) + 104} ${G - 30 - i * 30}H${X(2) + 132}`,
        )
        .join("")}
      stroke="#d1495f"
      strokeWidth="2.4"
    />
    <path
      d={`M${X(2) + 60} 190H${X(2) + 104}M${X(2) + 60} 290H${X(2) + 104}`}
      stroke="#8e2d40"
      strokeWidth="6"
    />
    <g transform={`translate(${X(2) + 48} ${G - 24})`}>
      <path
        d="M-26 -30L-48 4V-34L-26 -80ZM26 -30L48 4V-34L26 -80Z"
        fill="#2a2ad8"
      />
      <path d="M-26 0V-190Q-26 -250 0 -292Q26 -250 26 -190V0Z" fill={INK} />
      <path d="M8 0V-262Q26 -232 26 -190V0Z" fill="#cfc9be" />
      <path d="M-19 -232Q-12 -268 0 -292Q12 -268 19 -232Z" fill="#2a2ad8" />
      <circle
        cy="-186"
        r="14"
        fill="#33588d"
        stroke="#2a2ad8"
        strokeWidth="5"
      />
      <Bot x={0} y={-170} s={0.38} c={GOLD} i="star" />
      <image
        href="/logos/launch7_logo.jpg"
        x="-19"
        y="-146"
        width="38"
        height="38"
      />
      <path d="M-26 -84H26V-74H-26ZM-26 -60H26V-54H-26Z" fill="#2a2ad8" />
      <path d="M-20 0H20L26 14H-26Z" fill="#54585f" />
    </g>
    <path d={`M${X(2) + 2} ${G}V${G - 10}H${X(2) + 96}V${G}Z`} fill="#54585f" />
    {/* control room */}
    <path d={`M${X(2) + 142} ${G}V322H${X(2) + 230}V${G}Z`} fill="#4c5aa8" />
    <path
      d={`M${X(2) + 136} 322H${X(2) + 236}V308H${X(2) + 136}Z`}
      fill="#2f3875"
    />
    <rect
      x={X(2) + 138}
      y="272"
      width="96"
      height="34"
      rx="6"
      fill={NIGHT}
      stroke={BLUE}
      strokeWidth="3"
    />
    <T x={X(2) + 186} y={296} s={20} c={INK} mid>
      Launch7
    </T>
    <rect x={X(2) + 150} y="332" width="72" height="46" rx="3" fill="#0f1420" />
    <path
      d={`M${X(2) + 156} 340h16v30h-16ZM${X(2) + 177} 340h16v20h-16ZM${X(2) + 198} 340h16v26h-16Z`}
      fill="#27304a"
    />
    <path
      d={`M${X(2) + 158} 344h12M${X(2) + 158} 350h9M${X(2) + 179} 344h12M${X(2) + 200} 344h12M${X(2) + 200} 350h8M${X(2) + 200} 356h11`}
      stroke={LEAF}
      strokeWidth="2.4"
    />
    <Label x={X(2) + 186} y={392} w={76} c="#2f3875" t={INK} s={11}>
      Admin panel
    </Label>
    {/* packs and pages */}
    {[
      [146, G, VIOLET],
      [178, G, GOLD],
      [162, G - 26, LEAF],
    ].map(([x, y, c], i) => (
      <g key={i} transform={`translate(${X(2) + Number(x)} ${y})`}>
        <path d="M0 0V-25H30V0Z" fill={String(c)} />
        <path d="M12 -25H18V0H12Z" fill={dark(String(c), 0.25)} />
        <path
          d="M0 -25L5 -30H35L30 -25ZM30 -25L35 -30V-5L30 0Z"
          fill={light(String(c), 0.3)}
        />
      </g>
    ))}
    <Person x={X(2) + 224} y={G} s={0.86} shirt="#2a2ad8" up="r" />
  </g>
);

const Synk = () => (
  <g data-key="SYNK" className="g-paper-obj">
    <path
      d={`M${X(3) + 84} ${G}V330Q${X(3) + 84} 270 ${X(3) + 122} 270T${X(3) + 160} 330V${G}Z`}
      fill="#c9d8c2"
    />
    <path
      d={`M${X(3) + 93} ${G}V332Q${X(3) + 93} 280 ${X(3) + 122} 280T${X(3) + 151} 332V${G}Z`}
      fill="#6f8f78"
    />
    <circle
      cx={X(3) + 122}
      cy="252"
      r="29"
      fill="#fffaf0"
      stroke="#3f5a48"
      strokeWidth="4"
    />
    <clipPath id="rw-synk">
      <circle cx={X(3) + 122} cy="252" r="26" />
    </clipPath>
    <image
      href="/logos/synk_logo.jpg"
      x={X(3) + 95}
      y="225"
      width="54"
      height="54"
      clipPath="url(#rw-synk)"
    />
    <Label x={X(3) + 122} y={316} w={62} c={NIGHT} t={INK} s={17}>
      SYNK
    </Label>
    <g fill="none" stroke="#c9d8c2" strokeWidth="1.8">
      {[-20, 0, 20].map((x) =>
        [0, 1].map((k) => (
          <path
            key={`${x}${k}`}
            d={`M${X(3) + 122 + x} 340L${X(3) + 122 + (k ? 10 : -10)} 366`}
          />
        )),
      )}
    </g>
    {[-20, 0, 20].map((x) => (
      <circle key={x} cx={X(3) + 122 + x} cy="340" r="5" fill={GOLD} />
    ))}
    {[-10, 10].map((x) => (
      <circle key={x} cx={X(3) + 122 + x} cy="366" r="5" fill={ROSE} />
    ))}
    <Bot x={X(3) + 122} y={G} s={1.05} c={LEAF} i="mag" />
  </g>
);

const ROLLS = [ROSE, GOLD, TEAL, "#d9774f", VIOLET, LEAF];
const Kasa = () => (
  <g data-key="KASA Traders" className="g-paper-obj">
    <path d={`M${X(5) + 12} ${G}V262H${X(5) + 312}V${G}Z`} fill="#e3c394" />
    <path
      d={`M${X(5) + 4} 262H${X(5) + 320}V246H${X(5) + 4}Z`}
      fill="#c79c63"
    />
    <path
      d={range(20)
        .map((i) => `M${X(5) + 8 + i * 16} 246v-12h9v12Z`)
        .join("")}
      fill="#c79c63"
    />
    <path
      d={range(4)
        .map((r) => `M${X(5) + 12} ${290 + r * 44}H${X(5) + 312}`)
        .join("")}
      stroke="#d5b27f"
      strokeWidth="2"
    />
    <rect
      x={X(5) + 66}
      y="196"
      width="196"
      height="42"
      rx="6"
      fill="#0d2c22"
      stroke={GOLD}
      strokeWidth="3"
    />
    <image
      href="/logos/kasa_traders_logo.jpg"
      x={X(5) + 72}
      y="201"
      width="32"
      height="32"
    />
    <T x={X(5) + 112} y={225} s={21} c="#f4e3bd">
      KASA Traders
    </T>
    {/* textiles */}
    <path
      d={`M${X(5) + 24} ${G}V318Q${X(5) + 24} 278 ${X(5) + 66} 278T${X(5) + 108} 318V${G}Z`}
      fill="#5b3a26"
    />
    {range(4).map((r) => (
      <g key={r}>
        {range(4).map((c) => (
          <g key={c}>
            <circle
              cx={X(5) + 38 + c * 19}
              cy={330 + r * 22}
              r="8.5"
              fill={ROLLS[(r * 3 + c) % 6]}
            />
            <circle
              cx={X(5) + 38 + c * 19}
              cy={330 + r * 22}
              r="3"
              fill="#fffaf0"
            />
          </g>
        ))}
        <path
          d={`M${X(5) + 27} ${341 + r * 22}H${X(5) + 105}`}
          stroke="#8a6446"
          strokeWidth="3"
        />
      </g>
    ))}
    <path d={`M${X(5) + 34} ${G}V424H${X(5) + 98}V${G}Z`} fill={WOOD} />
    <path
      d={`M${X(5) + 40} 424Q${X(5) + 66} 414 ${X(5) + 92} 424Z`}
      fill={ROSE}
    />
    {/* the office with its system */}
    <path
      d={`M${X(5) + 120} ${G}V318Q${X(5) + 120} 278 ${X(5) + 166} 278T${X(5) + 212} 318V${G}Z`}
      fill="#16382d"
    />
    <rect
      x={X(5) + 129}
      y="306"
      width="74"
      height="52"
      rx="4"
      fill="#0f1420"
      stroke={GOLD}
      strokeWidth="2"
    />
    <path
      d={`M${X(5) + 134} 312h19v40h-19ZM${X(5) + 157} 312h19v40h-19ZM${X(5) + 180} 312h18v40h-18Z`}
      fill="#24304a"
    />
    <path
      d={`M${X(5) + 137} 317h13v7h-13ZM${X(5) + 137} 327h13v7h-13ZM${X(5) + 160} 317h13v7h-13Z`}
      fill={GOLD}
    />
    <path
      d={`M${X(5) + 183} 317h12v7h-12ZM${X(5) + 183} 327h12v7h-12ZM${X(5) + 183} 337h12v7h-12Z`}
      fill={LEAF}
    />
    <Label x={X(5) + 166} y={375} w={78} c={GOLD} t={NIGHT} s={12}>
      KASA Office
    </Label>
    <Person x={X(5) + 166} y={G} s={1.05} shirt={ORANGE} up="r" />
    <path
      d={`M${X(5) + 126} ${G}V420H${X(5) + 150}V${G}M${X(5) + 182} ${G}V420H${X(5) + 208}V${G}`}
      fill={WOOD}
    />
    {/* audit log and furniture */}
    <path
      d={`M${X(5) + 224} ${G}V318Q${X(5) + 224} 278 ${X(5) + 264} 278T${X(5) + 304} 318V${G}Z`}
      fill="#5b3a26"
    />
    <rect
      x={X(5) + 238}
      y="308"
      width="52"
      height="58"
      rx="4"
      fill="#777c85"
      stroke="#3a3e44"
      strokeWidth="3"
    />
    <circle
      cx={X(5) + 264}
      cy="334"
      r="14"
      fill="#54585f"
      stroke={STEEL}
      strokeWidth="3"
    />
    <path
      d={`M${X(5) + 264} 322V346M${X(5) + 252} 334H${X(5) + 276}`}
      stroke={STEEL}
      strokeWidth="2.6"
    />
    <Label x={X(5) + 264} y={384} w={62} c={NIGHT} t={INK} s={12}>
      Audit log
    </Label>
    <path
      d={`M${X(5) + 226} ${G - 4}V424Q${X(5) + 226} 416 ${X(5) + 234} 416V400Q${X(5) + 234} 394 ${X(5) + 242} 394H${X(5) + 286}Q${X(5) + 294} 394 ${X(5) + 294} 400V416Q${X(5) + 302} 416 ${X(5) + 302} 424V${G - 4}Z`}
      fill="#33796b"
    />
    <path
      d={`M${X(5) + 236} 432V418H${X(5) + 292}V432ZM${X(5) + 264} 418V432`}
      fill="#46988a"
      stroke="#2a6458"
      strokeWidth="2"
    />
  </g>
);

const Flowers = ({ x0, x1, c }: { x0: number; x1: number; c: string }) => (
  <g>
    {range(Math.floor((x1 - x0) / 15)).map((i) => (
      <g
        key={i}
        transform={`translate(${x0 + i * 15} ${522 + ((i * 7) % 4) * 4})`}
      >
        <path d="M0 0V-9" stroke="#4f7a48" strokeWidth="1.6" />
        <circle cy="-10" r="3" fill={i % 3 ? c : "#fffaf0"} />
      </g>
    ))}
  </g>
);

export const RAILWAY: PaperLayer[] = [
  {
    depth: -9,
    art: (
      <g>
        <defs>
          <linearGradient id="rw-sky" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8cc4e6" />
            <stop offset="0.36" stopColor="#b4c3d2" />
            <stop offset="0.6" stopColor="#cda596" />
            <stop offset="0.8" stopColor="#74688f" />
            <stop offset="1" stopColor="#2b3358" />
          </linearGradient>
        </defs>
        <rect x="-40" y="-40" width="1320" height="660" fill="url(#rw-sky)" />
        <circle cx="116" cy="84" r="40" fill="#ffd766" />
        <path
          d={range(12)
            .map(
              (i) =>
                `M${(116 + Math.cos(i * 0.5236) * 52).toFixed(1)} ${(84 + Math.sin(i * 0.5236) * 52).toFixed(1)}L${(116 + Math.cos(i * 0.5236) * 68).toFixed(1)} ${(84 + Math.sin(i * 0.5236) * 68).toFixed(1)}`,
            )
            .join("")}
          stroke="#ffd766"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="1180" cy="70" r="26" fill="#fff0cf" />
        <circle cx="1172" cy="62" r="5" fill="#e6d3a6" />
        <circle cx="1189" cy="78" r="7" fill="#e6d3a6" />
        {range(46).map((i) => (
          <circle
            key={i}
            cx={880 + ((i * 83) % 370)}
            cy={(i * 47) % 190}
            r={i % 5 ? 1 : 1.9}
            fill={INK}
            opacity="0.85"
          />
        ))}
        {cloud(270, 80, 1.5, "#fff", 0.9)}
        {cloud(480, 56, 1.1, "#fff", 0.8)}
        {cloud(700, 96, 1.4, "#f4d3b4", 0.8)}
      </g>
    ),
  },
  {
    depth: -6,
    art: (
      <g>
        <path
          d="M-40 340Q90 230 220 300T470 270T700 330V620H-40Z"
          fill="#79a978"
        />
        <path d="M-40 390Q140 310 330 360T700 340V620H-40Z" fill="#649664" />
        {[20, 120, 330, 380].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${366 - (i % 2) * 18}l14 -44l14 44ZM${x + 4} ${346 - (i % 2) * 18}l10 -34l10 34Z`}
            fill="#3f7050"
          />
        ))}
        {/* Dubai */}
        <g fill="#454a78">
          <path d="M1010 420V200L1016 120L1020 40L1024 120L1030 200V420ZM996 420V210H1044V420ZM984 420V280H1056V420Z" />
          <path d="M860 420V250H892V420ZM900 420V206L930 190V420ZM940 420V270H972V420ZM1080 420V230H1108V420ZM1116 420V180Q1150 200 1150 300V420ZM1160 420V250H1196V420ZM1204 420V220H1240V420Z" />
        </g>
        {range(90).map((i) => (
          <rect
            key={i}
            x={864 + ((i * 37) % 370)}
            y={224 + ((i * 29) % 190)}
            width="4"
            height="6"
            fill={i % 3 ? "#ffd98a" : "#8fa7d9"}
            opacity="0.8"
          />
        ))}
        <path d="M800 440Q940 380 1080 420T1290 400V620H800Z" fill="#d9a871" />
      </g>
    ),
  },
  {
    depth: -3,
    art: (
      <g>
        {/* October: a mountain and a tunnel */}
        <path
          d={`M${X(4) - 60} 500L${X(4) + 20} 290L${X(4) + 54} 330L${X(4) + 96} 236L${X(4) + 236} 500Z`}
          fill="#8a5a44"
        />
        <path
          d={`M${X(4) + 96} 236L${X(4) + 60} 316L${X(4) + 84} 300L${X(4) + 100} 326L${X(4) + 118} 300L${X(4) + 136} 314Z`}
          fill="#fff"
        />
        <path
          d={`M${X(4) + 20} 290L${X(4) + 2} 336L${X(4) + 18} 326L${X(4) + 30} 344L${X(4) + 42} 316Z`}
          fill="#fff"
        />
        <path
          d={`M${X(4) + 96} 236L${X(4) + 118} 420L${X(4) + 236} 500Z`}
          fill="#6f4535"
        />
        {[-10, 28, 146, 176].map((x, i) => (
          <Tree
            key={x}
            x={X(4) + x}
            y={474 - (i % 2) * 6}
            s={0.72}
            c={["#d9774f", "#e9b64f", "#c8553d", "#e08a3c"][i]}
          />
        ))}
        <Tree x={20} y={456} s={1.15} />
        <Tree x={X(2) - 8} y={456} s={0.9} />
        <g transform={`translate(${X(6) + 176} 460)`}>
          <path
            d="M0 0Q8 -60 2 -112"
            stroke="#7b5334"
            strokeWidth="9"
            fill="none"
          />
          <path
            d="M2 -112Q-28 -132 -44 -106M2 -112Q-20 -150 -46 -140M2 -112Q8 -152 34 -148M2 -112Q34 -132 50 -104M2 -112Q22 -110 32 -84M2 -112Q-14 -106 -20 -84"
            stroke="#4f8a4a"
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </g>
    ),
  },
  {
    depth: 0,
    art: (
      <g>
        <Newcycl />
        <Launch7 />
        <Synk />
        <Kasa />
        {/* platforms: each one is as long as its job */}
        <path d={`M-40 ${G}H1280V620H-40Z`} fill="#4a4038" />
        <path
          d={range(66)
            .map((i) => `M${i * 20 - 30} ${G + 26 + ((i * 7) % 3) * 4}h9`)
            .join("")}
          stroke="#6a5c50"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {(
          [
            [0, 2, "#6fae94", 0],
            [2, 4, "#6d7be0", 0],
            [3, 4, "#c9d8c2", 10],
            [5, 7, ORANGE, 0],
          ] as const
        ).map(([s, e, c, y], i) => (
          <g key={i}>
            <path
              d={`M${X(s) + 3} ${G + y}H${e === 7 ? 1290 : X(e) - 3}V${G + y + 9}H${X(s) + 3}Z`}
              fill={c}
            />
            <path
              d={`M${X(s) + 3} ${G + y}H${e === 7 ? 1290 : X(e) - 3}`}
              stroke="#fff"
              strokeOpacity="0.5"
              strokeWidth="2"
            />
          </g>
        ))}
        <path
          d={`M${X(4) + 40} ${G + 34}V424Q${X(4) + 40} 380 ${X(4) + 84} 380T${X(4) + 128} 424V${G + 34}Z`}
          fill="#b9b3a8"
        />
        <path
          d={`M${X(4) + 52} ${G + 34}V426Q${X(4) + 52} 392 ${X(4) + 84} 392T${X(4) + 116} 426V${G + 34}Z`}
          fill="#17120f"
        />
        <path
          d={range(9)
            .map((i) => {
              const a = Math.PI + (i / 8) * Math.PI;
              return `M${(X(4) + 84 + Math.cos(a) * 32).toFixed(1)} ${(425 + Math.sin(a) * 33).toFixed(1)}L${(X(4) + 84 + Math.cos(a) * 44).toFixed(1)} ${(425 + Math.sin(a) * 45).toFixed(1)}`;
            })
            .join("")}
          stroke="#8f8a82"
          strokeWidth="2"
        />
      </g>
    ),
  },
  {
    depth: 1,
    art: (
      <g>
        <path
          d={range(76)
            .map((i) => `M${i * 17 - 24} 504l-4 11h11l3 -11Z`)
            .join("")}
          fill="#7b5334"
        />
        <path d="M-40 503H1280M-40 512H1280" stroke={STEEL} strokeWidth="3.4" />
        <path d="M-40 520H1280V640H-40Z" fill="#2b3a30" />
        <path d="M640 520H1280V640H640Z" fill="#8a6446" />
        <path d="M600 520Q700 560 660 640H560V520Z" fill="#2b3a30" />
        <Flowers x0={10} x1={600} c={ROSE} />
        {/* the months */}
        {MONTHS.map((m, i) => (
          <g key={m} transform={`translate(${X(i)} 0)`}>
            <path d="M0 516V562" stroke="#8a6446" strokeWidth="5" />
            <path d="M-6 530H40L48 541L40 552H-6Z" fill={INK} />
            <T x={2} y={546.5} s={14}>
              {m}
            </T>
          </g>
        ))}
      </g>
    ),
  },
];

/** The train. Its nose is at x 0, so a translate puts it at a station. Mayank drives. */
export const TRAIN = (
  <g transform="translate(0 512)">
    {[-196, -108].map((x, i) => (
      <g key={x}>
        <path
          d={`M${x} -9V-46H${x + 80}V-9Z`}
          fill={i ? "#c9a6ff" : "#7db4ff"}
        />
        <path d={`M${x - 3} -46Q${x + 40} -56 ${x + 83} -46Z`} fill={INK} />
        {range(3).map((k) => (
          <g key={k}>
            <rect
              x={x + 7 + k * 24}
              y="-40"
              width="18"
              height="16"
              rx="3"
              fill="#ffe39a"
            />
            {(k + i) % 2 === 0 && (
              <path
                d={`M${x + 11 + k * 24} -24v-5q5 -5 10 0v5Z`}
                fill="#54585f"
              />
            )}
            {(k + i) % 2 === 0 && (
              <circle cx={x + 16 + k * 24} cy="-32" r="3.6" fill="#a87650" />
            )}
          </g>
        ))}
        <path d={`M${x} -18H${x + 80}`} stroke={INK} strokeWidth="3" />
        <path d={`M${x + 80} -12h8`} stroke="#54585f" strokeWidth="4" />
        {[14, 66].map((w) => (
          <g key={w}>
            <circle cx={x + w} cy="-6" r="7" fill={NIGHT} />
            <circle cx={x + w} cy="-6" r="3" fill={STEEL} />
          </g>
        ))}
      </g>
    ))}
    <path d="M-20 -9V-66H22V-9Z" fill={ORANGE} />
    <path d="M-25 -66H27V-73H-25Z" fill="#a85f28" />
    <rect x="-13" y="-59" width="27" height="25" rx="3" fill="#ffe39a" />
    <path d="M-9 -34V-41Q0 -48 9 -41V-34Z" fill="#33588d" />
    <circle cy="-49" r="6.4" fill="#d9a47c" />
    <path
      d="M-6.7 -49C-7.7 -60 7.7 -60 6.7 -49C5 -54 1 -54 -6.7 -49Z"
      fill="#2b211c"
    />
    <path d="M22 -9V-44H66Q78 -44 78 -30V-9Z" fill="#d17d38" />
    <path d="M36 -44V-62H50V-44ZM33 -62H53V-68H33Z" fill="#54585f" />
    <path d="M22 -30H78M58 -44V-9" stroke="#a85f28" strokeWidth="2.4" />
    <circle cx="78" cy="-34" r="5" fill="#ffe39a" />
    <path d="M78 -9H90L82 -20H78Z" fill="#a83a52" />
    <path d="M-20 -16H78" stroke={INK} strokeWidth="3" />
    {[-8, 14, 38, 62].map((x, i) => (
      <g key={x}>
        <circle cx={x} cy={i > 1 ? -7 : -6} r={i > 1 ? 8 : 7} fill={NIGHT} />
        <circle cx={x} cy={i > 1 ? -7 : -6} r="3.4" fill={STEEL} />
      </g>
    ))}
    <path d="M38 -7H62" stroke={STEEL} strokeWidth="3" />
    <g className="g-paper-smoke" fill="#fff">
      <circle cx="42" cy="-80" r="8" opacity="0.8" />
      <circle cx="30" cy="-94" r="11" opacity="0.6" />
      <circle cx="12" cy="-108" r="14" opacity="0.4" />
    </g>
  </g>
);

/** Where the nose of the train stops for each job, and the part of the picture that a phone shows. */
export const STOPS: Record<string, number> = {
  Newcycl: X(0) + 190,
  Launch7: X(2) + 110,
  SYNK: X(3) + 190,
  "KASA Traders": X(5) + 44,
};
