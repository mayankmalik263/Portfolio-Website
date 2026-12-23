// The buildings of the town and the small Mayank who walks between them. Rough on purpose, like all drawings of the site.
import type { ReactNode } from "react";
import { Face } from "../art";

const L = ({ d, b, w }: { d: string; b?: boolean; w?: number }) => <path d={d} className={b ? "no-blue" : "nb-f"} strokeWidth={w} />;

/** One building for each project (160 x 140, the ground is at 140). A new project needs a building here. */
export const BUILDINGS: Record<string, ReactNode> = {
  // The idea shop: one line goes in, and the critic's tick is on the sign.
  parakh: <><L d="M22 62H138V140H22Z" /><L b d="M14 62L30 34H130L146 62Z" /><L d="M64 92H96V140H64ZM32 78H54V100H32ZM106 78H128V100H106Z" /><L d="M80 2a17 17 0 1 0 .1 0Z" /><path d="M72 19l6 7 11-13M88 116h.5" /></>,
  // The hangar of the fleet: three agents look out.
  "agent-fleet": <><L b d="M10 140V74C24 20 136 20 150 74V140Z" /><L d="M30 140V84H130V140Z" />{[52, 80, 108].map((x) => <path key={x} className="nb-f" d={`M${x - 11} 140V112q0-8 8-8h6q8 0 8 8V140M${x} 104V96M${x - 4} 118h.5M${x + 4} 118h.5M${x - 4} 126h8`} strokeWidth={2.8} />)}<path d="M80 34V12L98 18 80 24" /></>,
  // The post office.
  "outreach-agent": <><L d="M16 58H144V140H16Z" /><L b d="M10 58H150V44H10Z" /><L d="M50 6H110V44H50Z" /><path d="M50 6L80 28L110 6" /><L b d="M66 98H94V140H66Z" /><path d="M28 78H52V98H28ZM108 78H132V98H108ZM28 118H52M108 118H132" /></>,
  // The council hall, with the scale of the bull and the bear.
  samiksha: <><L b d="M12 62L80 24L148 62Z" /><L d="M20 62H140V128H20Z" /><path d="M36 64V126M58 64V126M102 64V126M124 64V126" strokeWidth={5} /><L d="M10 128H150V140H10Z" /><path d="M80 24V4M64 10H96M64 10l-6 10h12ZM96 10l-6 10h12Z" strokeWidth={2.6} /><L d="M70 96H90V128H70Z" /></>,
  // The waffle stall.
  "waffle-da": <><L d="M20 74H140V140H20Z" /><path d="M20 104H140" /><L b d="M10 74L24 48H136L150 74Q138 86 127 74Q115 86 103 74Q92 86 80 74Q68 86 57 74Q45 86 33 74Q22 86 10 74Z" /><L d="M66 24a14 14 0 1 1 28 0L80 50Z" /><path d="M68 28L84 42M92 28L76 42M36 122H124" strokeWidth={2.6} /></>,
  // The garden house of the composter.
  "rawbin-in": <><L d="M18 72L60 42L102 72V140H18Z" /><path d="M18 72H102M46 72V140M74 72V140M18 106H102" strokeWidth={2.6} /><L b d="M112 84H146V140H112Z" /><path d="M110 84H148M122 104H136" /><path className="nb-f" d="M129 84C129 66 120 58 108 56C108 72 116 78 129 80C130 64 138 54 152 54C152 70 142 78 129 80" strokeWidth={2.8} /></>,
  // The school, with a level flag.
  "zero-to-modern-ai": <><L d="M12 80H148V140H12Z" /><L b d="M48 80L80 50L112 80Z" /><L d="M52 80H108V140H52Z" /><path d="M80 50V14L106 22L80 30" /><L b d="M70 108H90V140H70Z" /><path d="M24 96H40V114H24ZM120 96H136V114H120ZM80 88a5 5 0 1 0 .1 0" strokeWidth={2.8} /></>,
  // The airport.
  apix: <><L d="M58 88H150V140H58Z" /><path d="M58 112H150M80 112V140M104 112V140M128 112V140" strokeWidth={2.8} /><L d="M24 56H46V140H24Z" /><L b d="M14 30H56L50 56H20Z" /><path d="M35 30V14" /><path className="nb-f" d="M84 60L148 28L124 72L112 60L100 72L102 58Z" /></>,
  // The weather station that reads the air.
  "delhi-ncr-aqi-classification-engine": <><L d="M66 84H146V140H66Z" /><L b d="M22 48H46L50 140H18Z" /><path d="M34 40C20 30 34 20 46 24C46 8 70 8 72 20C88 14 94 32 82 36" /><L d="M80 100H98V118H80ZM114 100H132V118H114Z" /><path d="M106 84V56M92 56H120M92 56a4 4 0 1 0 .1 0M120 56a4 4 0 1 0 .1 0" strokeWidth={2.8} /></>,
  // Two radio towers that share one channel.
  "ml-enhanced-dynamic-mac-protocol-optimization": <><path d="M14 140L34 44L54 140M20 112H48M26 82H42M20 112L42 82M106 140L126 44L146 140M112 112H140M118 82H134M140 112L118 82" /><L b d="M58 108H102V140H58Z" /><path d="M34 44V34M126 44V34M46 26q8 10 0 20M56 20q13 16 0 32M114 26q-8 10 0 20M104 20q-13 16 0 32M72 124h.5M88 124h.5" strokeWidth={2.8} /></>,
  // The tablet: a screen as large as a house, and the desk dog on its roof.
  hub: <><L b d="M12 42H148V132H12Z" /><L d="M24 53H136V121H24Z" /><path d="M34 66l9 8-9 8M50 83H66M34 104H40M46 98V110M52 92V116M58 99V109M64 104H70M86 66H126M86 78H112" strokeWidth={2.8} /><L d="M86 90H126V112H86Z" w={2.8} /><path d="M40 132L32 140M120 132L128 140" /><path className="nb-f" d="M62 42V28H56V14L62 18H70L76 14V24H98L106 12V28H100V42H92V34H70V42Z" strokeWidth={2.8} /><path d="M63 24h.5M70 24h.5" /></>,
  // The pool hall: the 8-ball on the roof, one lamp and one table.
  "momo-pool-point": <><L d="M14 56H146V140H14Z" /><L b d="M8 56H152V44H8Z" /><L b d="M80 6a19 19 0 1 0 .1 0Z" /><L d="M80 15a10 10 0 1 0 .1 0Z" w={2.6} /><path d="M80 19a3 3 0 1 0 .1 0M80 25a3.4 3.4 0 1 0 .1 0M80 56V68" strokeWidth={2.2} /><L d="M66 78L74 68H86L94 78Z" w={2.8} /><L b d="M34 98H126V114H34Z" /><path d="M42 114V134M118 114V134M56 92a4 4 0 1 0 .1 0M70 92a4 4 0 1 0 .1 0M124 66L92 94" strokeWidth={2.8} /></>,
  // The power line and the house whose next hour it guesses.
  "energy-forecast": <><path d="M14 140L36 26L58 140M18 118H54M23 90H49M18 118L49 90M54 118L23 90M12 44H60M18 60H54M36 26V14" strokeWidth={2.8} /><path d="M60 44Q74 62 92 60" strokeWidth={2.4} /><L b d="M72 88L110 56L148 88Z" /><L d="M80 88H140V140H80Z" /><path d="M88 128L98 114L108 120L118 102" strokeWidth={2.8} /><path d="M118 102L132 96" strokeWidth={2.8} strokeDasharray="4 5" /><path className="nb-f" d="M112 60L102 76H110L106 87L120 71H111L116 60Z" strokeWidth={2.4} /></>,
  // The auction house: three cards on the stage, and the hammer above the door.
  agenda: <><L d="M14 54H146V140H14Z" /><L b d="M8 54L26 32H134L152 54Z" /><path d="M70 22L88 8M66 16L76 28M82 2L92 14M82 18L100 32" strokeWidth={4} /><L b d="M14 54H34Q32 92 14 104ZM146 54H126Q128 92 146 104Z" />{[[38, 78, -5], [66, 70, 0], [94, 78, 5]].map(([x, y, r]) => <g key={x} transform={`rotate(${r} ${x + 14} ${y + 20})`}><L d={`M${x} ${y}H${x + 28}V${y + 40}H${x}Z`} w={2.8} /><path d={`M${x + 14} ${y + 8}a6 6 0 1 0 .1 0M${x + 5} ${y + 34}q9-14 18 0`} strokeWidth={2.4} /></g>)}<path d="M14 126H146" /></>,
  // The castle of the game engine.
  jade: <><L d="M44 72H116V140H44Z" /><L b d="M16 46H26V56H36V46H46V140H16ZM114 46H124V56H134V46H144V140H114Z" /><path d="M44 72V62H56V72H68V62H80V72H92V62H104V72H116" /><L b d="M66 140V116Q80 98 94 116V140Z" /><path d="M80 62V20H104V38H80M56 88H66V98H56ZM94 88H104V98H94Z" strokeWidth={2.8} /></>,
};

/** Mayank, 98 units high. His feet are at 0, 0. */
export const Walker = () => <g><path d="M-6-22L-9 0M6-22L9 0" strokeWidth={5} /><path className="no-blue" d="M-14-22C-16-42-10-50 0-50S16-42 14-22Z" /><g transform="translate(-26 -98) scale(.76)"><Face /></g></g>;

export const tree = (x: number, y: number, s = 1) => <path key={x} className="nb-f" transform={`translate(${x} ${y}) scale(${s})`} d="M0 0V-14M-18-14H18L6-34H13L0-58L-13-34H-6Z" />;
