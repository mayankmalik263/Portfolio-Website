"use client";

import type { ComponentType } from "react";
import SlingButtonJs from "./SlingButton";

// React Bits ships untyped JSX; TS would infer every prop as required.
const SlingButton = SlingButtonJs as unknown as ComponentType<
  Record<string, unknown>
>;

// Arena palette: sodium pad, graphite icon, panel well, line-grey band.
const COLORS = {
  padColor: "#FFD23F",
  iconColor: "#0C0C0C",
  accentColor: "#FFD23F",
  wellColor: "#131313",
  bandColor: "#2A2A2A",
};

// Every "send" on the site uses this: tap, Enter, or pull back and release.
export default function SendButton({
  onSend,
  label = "Send",
  disabled = false,
}: {
  onSend: () => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-4">
      <SlingButton
        onSend={onSend}
        {...COLORS}
        size={56}
        strokeWidth={3}
        armAt={48}
        maxPull={160}
        launchSpeed={2600}
        recoil={0.2}
        flight={120}
        particles={14}
        spread={60}
        axis="any"
        tapSends
        disabled={disabled}
        ariaLabel={label}
      />
      <span className="flex flex-col gap-1">
        <span className="font-mono text-[13px] text-bone">{label}</span>
        <span className="hud normal-case tracking-normal">Tap, or pull back and let go</span>
      </span>
    </span>
  );
}
