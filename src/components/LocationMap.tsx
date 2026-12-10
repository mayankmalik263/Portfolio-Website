"use client";

import map from "@/data/north-india-map.json";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe, MapPin } from "lucide-react";
import { useState } from "react";
import { EASE } from "./Reveal";

type Place = {
  id: string;
  name: string;
  region: string;
  coords?: [number, number]; // lon, lat
  status: string;
  detail: string;
};

// Remote first, always.
const PLACES: Place[] = [
  {
    id: "remote",
    name: "Remote",
    region: "Anywhere",
    status: "Available for remote work",
    detail:
      "Open to fully remote roles, collaborating online from wherever I am.",
  },
  {
    id: "Dehradun",
    name: "Dehradun",
    region: "Uttarakhand",
    coords: [78.0322, 30.3165],
    status: "Based here",
    detail: "Where I study at UPES. Available on-site now.",
  },
  {
    id: "Rohtak",
    name: "Rohtak",
    region: "Haryana",
    coords: [76.6066, 28.8955],
    status: "Available on-site",
    detail: "Where I went to school. Open to on-site and hybrid roles.",
  },
  {
    id: "Delhi",
    name: "Delhi",
    region: "NCT of Delhi",
    coords: [77.209, 28.6139],
    status: "Available on-site",
    detail: "Open to on-site and hybrid roles in Delhi NCR.",
  },
  {
    id: "Gurgaon",
    name: "Gurgaon",
    region: "Haryana",
    coords: [77.0266, 28.4595],
    status: "Available on-site",
    detail: "Open to on-site and hybrid roles in Delhi NCR.",
  },
];

// Label side per city, so the NCR cluster doesn't overlap.
const LABEL_SIDE: Record<string, "left" | "right"> = {
  Dehradun: "right",
  Rohtak: "left",
  Delhi: "right",
  Gurgaon: "left",
};

const HOME: [number, number] = [78.0322, 30.3165];
const HIGHLIGHT = new Set(["Haryana", "Delhi", "Uttarakhand"]);

function km([lon1, lat1]: [number, number], [lon2, lat2]: [number, number]) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) *
      Math.cos(lat2 * r) *
      Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return Math.round(6371 * 2 * Math.asin(Math.sqrt(a)));
}

const { width: W, height: H } = map.region;
const cities: Record<string, number[]> = map.region.cities;

const fmt = ([lon, lat]: [number, number]) => `${lat.toFixed(2)}°N  ${lon.toFixed(2)}°E`;

/** A HUD map: pick a city and the crosshair slides to it; "Remote" lifts the map away. */
export default function LocationMap() {
  const [selected, setSelected] = useState(PLACES[1]);
  const remote = selected.id === "remote";
  const target = cities[remote ? "Dehradun" : selected.id];
  const tx = (target[0] / W) * 100;
  const ty = (target[1] / H) * 100;

  return (
    <div className="grid gap-4 md:grid-cols-[1.15fr_1fr]">
      {/* Map */}
      <div className="surface-panel relative overflow-hidden border border-line bg-panel/85">
        <div className="hud flex items-center justify-between border-b border-line px-4 py-2.5">
          <span>North India</span>
          <span className="tabular-nums text-sodium">
            {remote ? "Signal: anywhere" : fmt(selected.coords!)}
          </span>
        </div>
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${remote ? "opacity-30" : ""}`}
            role="img"
            aria-label="Map of North India showing Dehradun, Rohtak, Delhi and Gurgaon"
          >
            {map.region.states.map((s) => (
              <path
                key={s.name}
                d={s.d}
                className={
                  HIGHLIGHT.has(s.name)
                    ? "fill-sodium/[0.08] stroke-sodium/45"
                    : "fill-bone/[0.03] stroke-bone/15"
                }
                strokeWidth={1}
                strokeLinejoin="round"
              />
            ))}
            {map.region.labels.map((l) => (
              <text
                key={l.name}
                x={l.at[0]}
                y={l.at[1]}
                textAnchor="middle"
                className="fill-hud font-mono text-[12px]"
              >
                {l.name}
              </text>
            ))}
          </svg>

          {/* Crosshair: two hairlines that slide to the chosen city. */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-px bg-sodium/35"
            initial={false}
            animate={{ top: `${ty}%`, opacity: remote ? 0 : 1 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          />
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-sodium/35"
            initial={false}
            animate={{ left: `${tx}%`, opacity: remote ? 0 : 1 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          />

          {/* City markers are real buttons, positioned over the map. */}
          {PLACES.filter((p) => p.coords).map((p) => {
            const [x, y] = cities[p.id];
            const active = p.id === selected.id;
            const side = LABEL_SIDE[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p)}
                aria-pressed={active}
                aria-label={`${p.name}, ${p.region}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
              >
                {active && !remote && (
                  <span className="animate-pulse-ring absolute inset-0 m-auto size-3 rounded-full border border-sodium" />
                )}
                <span
                  className={`relative block rounded-full border-2 border-graphite transition-[transform,background-color] duration-200 group-hover:scale-125 group-active:scale-95 ${
                    active && !remote ? "size-3.5 bg-sodium" : "size-3 bg-hud"
                  }`}
                />
                <span
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-graphite/90 px-1.5 py-0.5 font-mono text-[11px] transition-colors ${
                    side === "right" ? "left-full ml-0.5" : "right-full mr-0.5"
                  } ${active && !remote ? "text-sodium" : "text-hud group-hover:text-bone"}`}
                >
                  {p.name}
                </span>
              </button>
            );
          })}

          {/* India inset: where this region sits. */}
          <svg
            viewBox={`0 0 ${map.inset.width} ${map.inset.height}`}
            className="absolute right-3 top-3 w-16 sm:w-20"
            aria-hidden="true"
          >
            <path d={map.inset.d} className="fill-bone/10 stroke-bone/30" strokeWidth={0.6} />
            <rect
              x={map.inset.box[0]}
              y={map.inset.box[1]}
              width={map.inset.box[2]}
              height={map.inset.box[3]}
              className="fill-sodium/25 stroke-sodium"
              strokeWidth={0.8}
            />
          </svg>

          <AnimatePresence>
            {remote && (
              <motion.div
                className="absolute inset-0 grid place-items-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <span className="flex items-center gap-2 border border-sodium bg-graphite/90 px-4 py-2 font-mono text-xs text-sodium">
                  <Globe className="size-4" aria-hidden="true" /> Remote, from anywhere
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* List + details */}
      <div className="flex flex-col gap-3">
        <ul className="flex flex-col border border-line" aria-label="Work locations">
          {PLACES.map((p) => {
            const active = p.id === selected.id;
            return (
              <li key={p.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-pressed={active}
                  className={`relative flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors duration-200 ${
                    active ? "text-graphite" : "text-bone/80 hover:bg-panel hover:text-bone"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="location-active"
                      className="absolute inset-0 bg-bone"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                    />
                  )}
                  <span className="relative">
                    {p.coords ? (
                      <MapPin className="size-4" aria-hidden="true" />
                    ) : (
                      <Globe className="size-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="relative font-medium">{p.name}</span>
                  <span
                    className={`relative font-mono text-[11px] ${active ? "text-graphite/70" : "text-hud"}`}
                  >
                    {p.region}
                  </span>
                  {active && <Check className="relative ml-auto size-4" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div
          className="surface-panel relative min-h-[8.5rem] overflow-hidden border border-line bg-panel/85 p-4"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex flex-col gap-2"
            >
              <span className="hud flex items-center gap-2 text-sodium">
                <span aria-hidden="true" className="size-1.5 bg-sodium" />
                {selected.status}
              </span>
              <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-[0.005em]">
                {selected.name}
              </span>
              <p className="text-sm text-bone/75">{selected.detail}</p>
              {selected.coords && selected.id !== "Dehradun" && (
                <p className="hud">About {km(HOME, selected.coords)} km from Dehradun</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
