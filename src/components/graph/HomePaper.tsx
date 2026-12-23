"use client";

import { useMemo } from "react";
import { CITIES } from "./cities-scene";
import { HALL } from "./hall-scene";
import PaperStage from "./PaperStage";
import { RAILWAY, STOPS, TRAIN } from "./railway-scene";

/** The three large paper pictures of the home page. They load together, after the page. */
export default function HomePaper({
  scene,
  job,
  active,
  onPick,
  onClick,
}: {
  scene: "railway" | "hall" | "cities";
  /** Railway only: the train stops at this job. */
  job?: string;
  active: string | null;
  onPick: (key: string | null) => void;
  onClick: (key: string) => void;
}) {
  const stop = job ? STOPS[job] : 0;
  const layers = useMemo(() => {
    if (scene === "hall") return HALL;
    if (scene === "cities") return CITIES;
    return [
      ...RAILWAY,
      {
        depth: 1,
        art: TRAIN,
        className: "g-paper-train",
        style: { transform: `translateX(${(stop / 1240) * 100}%)` },
      },
    ];
  }, [scene, stop]);
  const pass = { layers, active, onPick, onClick };
  if (scene === "railway")
    return <PaperStage width={1240} height={580} view={stop} {...pass} />;
  if (scene === "hall")
    return <PaperStage width={1240} height={640} view={620} {...pass} />;
  return <PaperStage width={1240} height={620} view={190} {...pass} />;
}
