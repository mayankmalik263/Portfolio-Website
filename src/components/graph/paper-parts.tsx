import type { ReactNode } from "react";
import { dark, light, range, Robot } from "./release-scenes";

/** Small paper parts that the home scenes share: colours, text, labels, robots and trees. */
export const INK = "#eeeae3";
export const NIGHT = "#141518";
export const GOLD = "#e9b64f";
export const LEAF = "#9cc28d";
export const ROSE = "#ee7f93";
export const ORANGE = "#f0a35e";
export const BLUE = "#7db4ff";
export const VIOLET = "#c9a6ff";
export const TEAL = "#8fd0e6";
export const STEEL = "#b9b3a8";
export const WOOD = "#a07048";
export const YELLOW = "#ffb20f";
export const PINK = "#e0167f";

type TProps = {
  x?: number;
  y?: number;
  s: number;
  c?: string;
  mid?: boolean;
  children: ReactNode;
};
export const T = ({ x = 0, y = 0, s, c = NIGHT, mid, children }: TProps) => (
  <text
    x={x}
    y={y}
    fontSize={s}
    fontWeight="700"
    fill={c}
    textAnchor={mid ? "middle" : undefined}
    style={{ fontFamily: "var(--g-display)" }}
  >
    {children}
  </text>
);
export const ICON: Record<string, ReactNode> = {
  doc: <path d="M-6 -4H6M-6 0H6M-6 4H2" stroke="#54585f" strokeWidth="1.8" />,
  bar: <path d="M-6 6V1M-1 6V-3M4 6V-6" stroke="#33588d" strokeWidth="3.4" />,
  ok: (
    <path d="M-5 0L-1 4L6 -4" fill="none" stroke="#3f6b35" strokeWidth="2.6" />
  ),
  mag: (
    <path
      d="M-6 -2a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M1 1L6 6"
      fill="none"
      stroke="#7a57b8"
      strokeWidth="2.2"
    />
  ),
  mail: (
    <path
      d="M-7 -4H7V5H-7ZM-7 -4L0 1L7 -4"
      fill="#fff"
      stroke="#a83a52"
      strokeWidth="1.5"
    />
  ),
  star: (
    <path d="M0 -7L2 -2L7 -2L3 1L5 6L0 3L-5 6L-3 1L-7 -2L-2 -2Z" fill={GOLD} />
  ),
  tool: (
    <path
      d="M-5 5L3 -3M1 -6a4 4 0 1 0 5 5"
      stroke="#54585f"
      strokeWidth="2.6"
      fill="none"
    />
  ),
  sound: (
    <path
      d="M-6 -2V2M-3 -5V5M0 -3V3M3 -6V6M6 -2V2"
      stroke="#33588d"
      strokeWidth="1.8"
    />
  ),
  shield: <path d="M0 -6L6 -4Q6 3 0 6Q-6 3 -6 -4Z" fill="#5a78b8" />,
};
export const Bot = ({
  x,
  y,
  s = 1,
  c,
  f = 1,
  i = "doc",
  children,
}: {
  x: number;
  y: number;
  s?: number;
  c: string;
  f?: 1 | -1;
  i?: string;
  children?: ReactNode;
}) => (
  <g transform={`translate(${x} ${y - 33 * s}) scale(${s})`}>
    <Robot x={0} y={0} color={c} flip={f}>
      {ICON[i]}
    </Robot>
    {children}
  </g>
);
export const Tree = ({
  x,
  y,
  s = 1,
  c = "#73a56a",
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-4 0L-2 -34L-12 -46M2 -30L11 -44M4 0L2 -34"
      stroke="#6b4630"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
    />
    {range(34).map((i) => (
      <circle
        key={i}
        cx={Math.cos(i * 2.4) * Math.sqrt(i) * 5.2}
        cy={-64 + Math.sin(i * 2.4) * Math.sqrt(i) * 5}
        r={8 - (i % 3) * 1.6}
        fill={i % 3 ? c : i % 2 ? dark(c, 0.22) : light(c, 0.22)}
      />
    ))}
  </g>
);
export const Label = ({
  x,
  y,
  w,
  children,
  c = NIGHT,
  t = INK,
  s = 13,
}: {
  x: number;
  y: number;
  w: number;
  children: ReactNode;
  c?: string;
  t?: string;
  s?: number;
}) => (
  <g>
    <rect x={x - w / 2} y={y - s} width={w} height={s * 1.55} rx="4" fill={c} />
    <T x={x} y={y + 0.5} s={s} c={t} mid>
      {children}
    </T>
  </g>
);
