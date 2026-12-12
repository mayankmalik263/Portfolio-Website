import type { LucideIcon } from "lucide-react";

export type Token = string | { icon: LucideIcon; label: string };

/**
 * Words and icon chips as separate inline blocks (class `rv`), so a section timeline can
 * reveal them one by one. The source reveals each one from opacity 0, 20 px lower and a 4 px blur.
 * Icon chips also carry `rv-glyph`: their strokes draw on and off in a loop once revealed.
 * Screen readers get the whole sentence from aria-label.
 */
export default function Words({ tokens, className, id }: { tokens: Token[]; className?: string; id?: string }) {
  const label = tokens.map((t) => (typeof t === "string" ? t : t.label)).join(" ");
  return (
    <p id={id} className={className} aria-label={label}>
      {tokens.map((token, i) => (
        <span key={i} aria-hidden="true">
          {typeof token === "string" ? (
            <span className="rv inline-block">{token}</span>
          ) : (
            <span className="rv mx-[0.12em] inline-grid size-[0.62em] translate-y-[-0.06em] place-items-center rounded-full border border-paper/30 align-middle">
              <token.icon className="rv-glyph size-[0.32em]" strokeWidth={1.75} />
            </span>
          )}{" "}
        </span>
      ))}
    </p>
  );
}

/** The source's word reveal: start values for every `rv` element. */
export const RV_FROM = { opacity: 0, y: 20, filter: "blur(4px)" } as const;

