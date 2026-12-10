"use client";

import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";

type AgentId = "strategist" | "builder" | "economics" | "growth" | "critic";

// The five real MASS agents. The Critic runs on a different model, so it gets its own colour.
const AGENTS: { id: AgentId; color: string; hx: number; hy: number }[] = [
  { id: "strategist", color: "#FFD23F", hx: 0.16, hy: 0.3 },
  { id: "builder", color: "#FFD23F", hx: 0.48, hy: 0.16 },
  { id: "economics", color: "#FFD23F", hx: 0.82, hy: 0.36 },
  { id: "growth", color: "#FFD23F", hx: 0.3, hy: 0.68 },
  { id: "critic", color: "#F26B2A", hx: 0.66, hy: 0.7 },
];

type Step = { from: AgentId; to: AgentId | "all"; text: string };

const SAMPLE_IDEAS = [
  "drone delivery for chai",
  "a tutor marketplace for hostels",
  "AI notes for every lecture",
];

function scriptFor(idea: string): Step[] {
  return [
    { from: "strategist", to: "builder", text: `who pays for "${idea}"? students first, offices next.` },
    { from: "builder", to: "economics", text: "v1 in 14 days: Next.js, Supabase, one WhatsApp bot." },
    { from: "economics", to: "growth", text: "₹40 a sale, ₹22 cost. break-even near 900 sales a month." },
    { from: "growth", to: "strategist", text: "launch in 3 campus groups. one referral code per hostel." },
    { from: "critic", to: "economics", text: "CAC is missing from the runway math. sending it back." },
    { from: "economics", to: "critic", text: "rechecked in Python: runway is 7 months, not 11." },
    { from: "critic", to: "all", text: "plan approved after 1 revision round." },
  ];
}

type LogLine = { key: number; from: AgentId | "system"; text: string };
type Edge = { from: AgentId; to: AgentId | "all"; start: number };

const PACKET_MS = 650;

/** Types its text one character at a time; shows it whole with reduced motion. */
function TypeLine({ text, reduce }: { text: string; reduce: boolean }) {
  const [count, setCount] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return setCount(text.length);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [text, reduce]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {count < text.length && (
          <span className="ml-px inline-block h-3 w-1.5 translate-y-0.5 bg-sodium" />
        )}
      </span>
    </>
  );
}

export default function ArenaSim({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<Edge | null>(null);
  const runRef = useRef(0);
  const visibleRef = useRef(true);
  const userIdeaRef = useRef(false);
  const sampleRef = useRef(0);
  const keyRef = useRef(0);

  const [log, setLog] = useState<LogLine[]>([]);
  const [status, setStatus] = useState("IDLE");
  const [idea, setIdea] = useState("");
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
  }, []);

  const push = useCallback((from: LogLine["from"], text: string) => {
    keyRef.current += 1;
    const key = keyRef.current;
    setLog((prev) => [...prev, { key, from, text }].slice(-7));
  }, []);

  const wait = (ms: number, run: number) =>
    new Promise<boolean>((resolve) =>
      setTimeout(() => resolve(runRef.current === run), ms),
    );

  const play = useCallback(
    async (rawIdea: string) => {
      runRef.current += 1;
      const run = runRef.current;
      const clean = rawIdea.trim().slice(0, 60) || SAMPLE_IDEAS[0];
      setLog([]);
      setStatus("SPAWNING");
      push("system", `pitch received: ${clean}`);
      if (!(await wait(700, run))) return;
      setStatus("ARGUING");
      for (const step of scriptFor(clean)) {
        edgeRef.current = { from: step.from, to: step.to, start: performance.now() };
        if (!(await wait(PACKET_MS, run))) return;
        push(step.from, step.text);
        if (!(await wait(step.text.length * 16 + 900, run))) return;
      }
      edgeRef.current = null;
      setStatus("PLAN READY");
      push("system", "plan ready. open MASS to run it for real.");
      // Loop through sample pitches until a visitor types their own.
      if (!(await wait(7000, run))) return;
      if (!userIdeaRef.current && visibleRef.current) {
        sampleRef.current = (sampleRef.current + 1) % SAMPLE_IDEAS.length;
        play(SAMPLE_IDEAS[sampleRef.current]);
      }
    },
    [push],
  );

  // Canvas: agents wander, faint links join them, a packet runs along the active link.
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const font = getComputedStyle(canvas).fontFamily;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phases = AGENTS.map((_, i) => i * 1.7 + 0.4);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pos = (i: number, t: number) => {
      const a = AGENTS[i];
      const p = phases[i];
      const k = reduced ? 0 : 1;
      return {
        x: a.hx * w + k * (Math.sin(t * 0.0006 + p) * 16 + Math.sin(t * 0.0013 + p * 2) * 7),
        y: a.hy * h + k * (Math.cos(t * 0.0007 + p) * 10 + Math.sin(t * 0.0011 + p) * 5),
      };
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const pts = AGENTS.map((_, i) => pos(i, t));

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(236,235,230,0.07)";
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }

      const edge = edgeRef.current;
      const fromIdx = edge ? AGENTS.findIndex((a) => a.id === edge.from) : -1;
      if (edge && fromIdx >= 0) {
        const targets =
          edge.to === "all"
            ? AGENTS.map((_, i) => i).filter((i) => i !== fromIdx)
            : [AGENTS.findIndex((a) => a.id === edge.to)];
        const progress = reduced ? 1 : Math.min(1, (t - edge.start) / PACKET_MS);
        const color = AGENTS[fromIdx].color;
        for (const ti of targets) {
          const a = pts[fromIdx];
          const b = pts[ti];
          ctx.strokeStyle = color + "8c";
          ctx.setLineDash([4, 4]);
          ctx.lineDashOffset = reduced ? 0 : -t * 0.03;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.setLineDash([]);
          if (progress < 1) {
            const px = a.x + (b.x - a.x) * progress;
            const py = a.y + (b.y - a.y) * progress;
            ctx.fillStyle = color;
            ctx.shadowColor = color;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(px, py, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      ctx.font = `11px ${font}`;
      ctx.textBaseline = "middle";
      pts.forEach((p, i) => {
        const a = AGENTS[i];
        const speaking = edge && edge.from === a.id;
        if (speaking && !reduced) {
          const pulse = ((t - edge!.start) % 1200) / 1200;
          ctx.strokeStyle = a.color;
          ctx.globalAlpha = 1 - pulse;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7 + pulse * 18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = a.color + "2e";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, speaking ? 7 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = speaking ? "#ECEBE6" : "#9AA0AA";
        ctx.textAlign = "center";
        ctx.fillText(a.id, p.x, p.y + 20);
      });
    };

    const loop = (t: number) => {
      draw(t);
      if (!reduced && visibleRef.current && !document.hidden) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    resize();
    kick();
    const ro = new ResizeObserver(() => {
      resize();
      kick();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      kick();
    });
    io.observe(wrap);
    document.addEventListener("visibilitychange", kick);
    // With reduced motion there is no loop, so redraw a few times a second for new links.
    const still = reduced ? setInterval(kick, 250) : undefined;

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      if (still) clearInterval(still);
    };
  }, []);

  // Start the first replay shortly after load.
  useEffect(() => {
    const id = setTimeout(() => play(SAMPLE_IDEAS[0]), 1400);
    return () => {
      clearTimeout(id);
      runRef.current += 1;
    };
  }, [play]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "surface-graphite border border-line bg-graphite/85 backdrop-blur-sm",
        className,
      )}
    >
      <div className="hud flex items-center justify-between gap-3 border-b border-line px-3 py-2">
        <span>Main stage: MASS replay</span>
        <span className="flex items-center gap-2 text-bone">
          <span className="relative flex size-2">
            {status !== "PLAN READY" && status !== "IDLE" && (
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-sodium" />
            )}
            <span className="relative size-2 rounded-full bg-sodium" />
          </span>
          {status}
        </span>
      </div>

      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,15rem)]">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="h-44 w-full font-mono sm:h-48"
        />
        <ol
          role="log"
          aria-live="polite"
          aria-label="Agent conversation"
          className="flex h-44 flex-col justify-end gap-1 overflow-hidden border-t border-line p-3 font-mono text-[11px] leading-[1.5] sm:h-48 sm:border-l sm:border-t-0"
        >
          {log.map((line) => (
            <li key={line.key}>
              <span
                className={cn(
                  line.from === "critic"
                    ? "text-[#F26B2A]"
                    : line.from === "system"
                      ? "text-hud"
                      : "text-sodium",
                )}
              >
                {line.from}:
              </span>{" "}
              <span className="text-bone/90">
                <TypeLine text={line.text} reduce={reduce} />
              </span>
            </li>
          ))}
        </ol>
      </div>

      <form
        className="flex border-t border-line focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-sodium"
        onSubmit={(e) => {
          e.preventDefault();
          userIdeaRef.current = true;
          play(idea);
        }}
      >
        <label htmlFor="arena-idea" className="sr-only">
          Pitch a startup idea to the agents
        </label>
        <span aria-hidden="true" className="flex items-center pl-3 font-mono text-sodium">
          &gt;
        </span>
        <input
          id="arena-idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          maxLength={60}
          autoComplete="off"
          placeholder="pitch an idea: drone delivery for chai"
          className="h-12 min-w-0 flex-1 bg-transparent px-3 text-[15px] text-bone placeholder:text-hud/70 focus-visible:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 bg-sodium px-4 font-mono text-[12px] uppercase tracking-[0.06em] text-graphite transition-[background-color,transform] duration-150 hover:bg-bone active:scale-[0.97] sm:px-5 sm:text-[13px]"
        >
          Spawn 5 agents
        </button>
      </form>

      <p className="hud border-t border-line px-3 py-2 normal-case tracking-normal">
        A scripted replay of how MASS works. The real agents run at{" "}
        <a
          href="https://mass-sim.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-bone underline decoration-line underline-offset-4 transition-colors hover:text-sodium hover:decoration-sodium"
        >
          mass-sim.vercel.app
        </a>
        .
      </p>
    </div>
  );
}
