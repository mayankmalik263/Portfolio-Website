"use client";

// The About page (since 23 Dec 2026): a comic strip about Mayank, with his own drawings and facts. The scroll moves the strip sideways, and each panel draws itself when it comes in.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ART, Face, HERO } from "./art";
import { Edges, End, Menu, useClickLines, useScroll } from "./Frame";
import "./comic.css";

const L = ({ d, w = 3.4, c }: { d: string; w?: number; c?: string }) => <path pathLength={1} d={d} strokeWidth={w} className={"nb-l " + (c ?? "")} />;

function Panel({ w, h = 600, top, foot, children, className = "" }: { w: number; h?: number; top?: ReactNode; foot?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={"nc-panel " + className} style={{ "--pw": w, "--ph": h } as CSSProperties}>
      {children}
      {top && <p className="nc-cap">{top}</p>}
      {foot && <p className="nc-cap is-foot">{foot}</p>}
    </section>
  );
}
const Scene = ({ w, h = 600, children }: { w: number; h?: number; children: ReactNode }) => (
  <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className="nb-ink nc-scene">{children}</svg>
);

/** Heads in rows for the school assembly. */
const CROWD = Array.from({ length: 5 }, (_, r) => Array.from({ length: 13 - r }, (_, i) => [((i + 0.5) * 380) / (13 - r) - 10, 176 + r * 27, 8 + r * 1.9])).flat();
/** The other 12 people of the IET team, from the back. */
const TEAM = [[222, 190], [252, 188], [282, 191], [312, 188], [342, 190], [372, 188], [207, 216], [238, 217], [268, 215], [298, 217], [328, 215], [358, 217]];
const WINDOWS = (x: number, y: number, c: number, r: number) => Array.from({ length: c * r }, (_, i) => `M${x + (i % c) * 13} ${y + ((i / c) | 0) * 17}v6`).join("");

export default function Comic({ fonts }: { fonts: string }) {
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useClickLines(root);
  useScroll(root, move);

  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")), { threshold: 0.3 });
    wrap.current!.classList.add("is-ready");
    wrap.current!.querySelectorAll(".nc-panel").forEach((p) => seen.observe(p));
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={root} className={"nb nc " + fonts}>
      <Edges />
      <div className="nb-stage">
        <Menu />
        <div ref={wrap} className="nc-wrap">
          <div className="nc-view" tabIndex={0} role="region" aria-label="Comic: the story of Mayank">
            <div className="nc-strip">
              <section className="nc-panel nc-cover" style={{ "--pw": 450, "--ph": 600 } as CSSProperties}>
                <p className="nc-issue">Issue 1<br />2010 to 2026</p>
                <h1>Mayank</h1>
                <p className="nc-sub">A comic about school, a lot of teams and a few AI agents</p>
                <svg aria-hidden="true" viewBox="0 0 200 200" className="nc-burst"><path d="M100 4l18 38 34-26-4 42 42-6-26 34 34 20-40 10 18 38-42-8-2 42-32-28-28 32-10-42-40 14 16-38-40-10 34-22-24-34 42 4-4-42 34 26Z" /></svg>
                <Image src="/img/me-aws.webp" width={989} height={1057} alt="Mayank Malik with both thumbs up" priority sizes="520px" />
              </section>
  
              <div className="nc-pair">
                <Panel w={372} h={292} foot="I played badminton at national level.">
                  <Scene w={372} h={292}>
                    <L c="is-tone" d="M0 214H372V292H0Z" />
                    <L d="M0 214H372M306 120V236M306 128L372 120M306 146L372 138M306 164L372 156M320 126V160M336 124V158M352 122V156" w={2.4} />
                    <L c="nb-f" d="M116 112C108 134 108 160 114 182H158C164 158 164 134 156 112Z" w={4} />
                    <L d="M118 182L86 204L58 186M58 186L46 192M152 182L186 200L176 234M176 234L190 238" w={5} />
                    <L d="M112 124L78 142L66 118M158 122L196 104L212 78" w={5} />
                    <g transform="translate(102 52)"><Face /></g>
                    <L c="nb-f" d="M214 74C204 52 216 26 238 22S274 40 268 60S230 92 214 74Z" /><L d="M222 40L262 70M232 28L268 54M216 56L246 78M254 26L218 62M268 40L230 78" w={1.8} />
                    <g transform="translate(272 74) rotate(34) scale(.5)">{ART.shuttle[2]}</g>
                    <L d="M24 90H60M14 112H48M26 160H44M288 40l14-12M296 56l18-4" w={2.6} />
                    <text x="20" y="54" className="nc-sfx" transform="rotate(-9 20 54)">SMASH!</text>
                  </Scene>
                </Panel>
                <Panel w={372} h={292} top="Grade 12. I was Head Boy for about 1,160 students.">
                  <Scene w={372} h={292}>
                    <L d="M20 96L186 62L352 96M36 94V168M336 94V168M70 90V166M302 90V166" w={2.6} />
                    <g transform="translate(152 74)"><Face /></g>
                    <L c="is-full" d="M146 136H226L216 176H156Z" /><L d="M186 136V124M186 124l10-10" w={3} />
                    {CROWD.map(([x, y, r]) => <L key={`${x}${y}`} c="nb-f" w={2.6} d={`M${x - r * 1.5} ${y + r * 3}C${x - r * 1.5} ${y + r} ${x + r * 1.5} ${y + r} ${x + r * 1.5} ${y + r * 3}M${x} ${y - r}a${r} ${r} 0 1 1-.1 0`} />)}
                  </Scene>
                </Panel>
              </div>
  
              <Panel w={520} top="August 2024. UPES, Dehradun." foot="B.Tech in computer science, with AI and machine learning.">
                <Scene w={520}>
                  <L c="is-sun" d="M392 96a52 52 0 1 1-.1 0" />
                  <L c="is-tone" d="M0 330L92 214L150 282L236 150L318 262L380 200L520 340V420H0Z" /><L d="M0 330L92 214L150 282L236 150L318 262L380 200L520 340M200 206l20 12 18-14 14 16 20-8M72 240l16 10 18-12" />
                  <L c="nb-f" d="M0 400C90 350 180 380 260 372S440 330 520 372V600H0Z" />
                  <L c="is-road" d="M196 600C236 540 420 520 402 462C390 424 300 430 318 392L330 392C322 424 446 420 450 466C452 530 330 548 312 600Z" />
                  <L c="nb-f" d="M280 392V312H400V392ZM268 312L340 270L412 312Z" /><L d="M300 330h16v18h-16ZM332 330h16v18h-16ZM364 330h16v18h-16ZM330 392V364H350V392M340 270V246L364 252L340 260" />
                  <g transform="translate(-24 330) scale(.72)">{ART.pines[2]}</g>
                  <g transform="translate(150 398)"><Face s={0.9} /><L c="is-full" d="M8 60C0 76 -2 108 4 122H56C62 104 60 76 52 60Z" /><L c="nb-f" d="M52 66C70 64 78 78 76 98C74 114 62 116 56 112" /><L d="M16 122L12 156M44 122L52 154M12 156H2M52 154H64M8 70L-8 96" w={5} /></g>
                  <L d="M440 130q12-10 20 0q8-10 20 0M96 120q10-8 17 0q7-8 17 0" w={2.6} />
                </Scene>
              </Panel>
  
              <div className="nc-pair">
                <Panel w={390} h={292} top="One role led to the next.">
                  <Scene w={390} h={292}>
                    <L c="is-tone" d="M0 260H96V218H190V176H284V134H390V292H0Z" /><L d="M0 260H96V218H190V176H284V134H390" w={4} />
                    <text x="36" y="282" className="nc-step">class rep</text><text x="104" y="240" className="nc-step">changemaker</text><text x="200" y="198" className="nc-step">lead</text><text x="294" y="156" className="nc-step">mentor</text>
                    <g transform="translate(196 66) scale(.8)"><Face /><L c="is-full" d="M12 62C8 78 8 90 12 102H56C60 88 60 76 56 62Z" /><L d="M20 102L8 134M46 102L82 100L88 84M56 70L82 56M12 70L-8 88" w={5} /></g>
                    <L d="M350 134V74L384 84L350 96" /><L d="M150 110l-16-8M146 130h-18M154 148l-14 6" w={2.6} />
                  </Scene>
                </Panel>
                <Panel w={390} h={292} foot="UPES IET Community. I built a team of 13. In July 2026, I became Vice President.">
                  <Scene w={390} h={292}>
                    <L c="is-tone" d="M70 0H146L214 292H8Z" />
                    <L d="M0 16Q98 38 196 16T390 16" w={2.6} /><L c="nb-f" d="M22 21L34 40L42 24M74 27L88 45L94 27M126 25L142 42L146 22M232 11L240 30L254 9M284 8L296 27L306 10M336 12L350 30L356 15" w={2.6} />
                    <L c="nb-f" d="M204 52C254 48 322 51 372 48C376 86 373 122 375 160C320 163 258 160 206 162C202 124 206 88 204 52Z" w={4.4} />
                    <text x="290" y="92" textAnchor="middle" className="nc-iet">UPES IET</text><L d="M226 104Q288 98 352 103" w={2.6} />
                    <text x="217" y="126" className="nc-step">System Crash</text><text x="217" y="148" className="nc-step">Carlsen Checkmate</text>
                    <L d="M240 163L236 180M340 162L344 180" w={3.6} />
                    <L d="M100 212L96 262H85M122 212L127 262H139" w={5} />
                    <L c="is-full" d="M92 120C80 134 78 176 80 216H142C144 176 142 134 130 120Z" />
                    <L c="nb-f" d="M97 120L111 150L125 120Z" w={3} /><L d="M111 128V144" w={5} />
                    <g transform="translate(72 42) scale(1.15)"><Face /></g>
                    <L d="M86 140L50 166L60 134" w={5} /><L d="M58 140L73 116" w={6} /><L c="is-full" d="M78 100C86 101 87 113 78 116C69 117 66 103 78 100Z" />
                    <L d="M138 138L172 160L190 128M190 128L184 114M190 128L195 113M190 128L203 120" w={5} />
                    <L d="M58 96l-16-7M54 110H36M66 84L56 70" w={2.6} />
                    {TEAM.map(([x, y]) => <L key={`${x}${y}`} c="nb-f" w={2.6} d={`M${x - 14} ${y + 28}C${x - 14} ${y + 9} ${x + 14} ${y + 9} ${x + 14} ${y + 28}M${x} ${y - 9}a9 9 0 1 1-.1 0`} />)}
                  </Scene>
                </Panel>
              </div>
  
              <Panel w={570} top="Then I built agents." foot="In Parakh, four agents plan a startup, and a critic looks for the weak points.">
                <Scene w={570}>
                  <L c="is-tone" d="M0 470H570V600H0Z" />
                  <g transform="translate(20 62)">{HERO[2]}</g>
                </Scene>
              </Panel>
  
              <div className="nc-pair">
                <Panel w={372} h={292} foot="June 2026. Newcycl: two live websites, and one of the 2 top interns.">
                  <Scene w={372} h={292}>
                    <L d="M186 118L20 20M186 118L110 -10M186 118L186 -10M186 118L262 -10M186 118L352 20M186 118L372 90M186 118L0 90M186 118L0 180M186 118L372 180" w={2} />
                    <g transform="translate(90 28)">{ART.trophy[2]}</g>
                    <text x="252" y="70" className="nc-sfx" transform="rotate(8 252 70)">TOP 2!</text>
                  </Scene>
                </Panel>
                <Panel w={372} h={292} className="is-blue" top="August 2026. Launch7: the full site, the backend and the admin panel.">
                  <Scene w={372} h={292}>
                    <g transform="translate(178 52) rotate(24) scale(.74)">
                      <L c="is-light" d="M108 46C136 76 144 122 138 186H78C72 122 80 76 108 46ZM76 148L52 184 56 214 80 194ZM140 148L164 184 160 214 136 194ZM86 194H130L124 210H92Z" />
                      <L c="is-cut" d="M108 98a15 15 0 1 1-.1 0M94 76Q108 82 122 76M82 164H134" />
                      <L d="M98 216Q92 260 108 300Q124 260 118 216M104 222Q102 246 108 270Q114 246 112 222M80 226V262M136 226V262" />
                    </g>
                    <L d="M30 250h.5M60 120h.5M320 220h.5M340 140h.5M28 180h16M36 172v16M308 266h14M315 259v14M120 262h.5" w={4} />
                  </Scene>
                </Panel>
              </div>
  
              <Panel w={640} top="November 2026. From Dehradun, I joined the sales team of KASA Traders in Dubai." foot="After 25 days, they moved me to tech. Now I build their internal business system.">
                <Scene w={640}>
                  <L c="is-night" d="M350 0H640V600H262Z" /><L d="M350 0L262 600" w={5} />
                  <L c="is-tone" d="M0 330L70 240L120 300L186 214L304 340L288 440H0Z" /><L d="M0 330L70 240L120 300L186 214L304 340M160 250l14 10 14-12 14 14" />
                  <L d="M10 452H284" w={4} />
                  <g transform="translate(118 314)"><Face s={1.15} /></g>
                  <L c="is-full" d="M96 450C96 412 114 392 138 388H176C200 392 214 412 214 450Z" /><L c="nb-f" d="M106 398H208L218 452H96Z" /><L d="M152 424l10-6v14Z" />
                  <L c="nb-f" d="M18 138H98V218H18ZM18 158H98" /><L d="M36 130V146M80 130V146" /><text x="34" y="206" className="nc-day">25</text>
                  <g className="nc-light">
                    <L d="M300 452H640" w={4} />
                    <L d="M452 452V260L462 210L470 120L478 210L488 260V452M462 210H478M452 300H488M452 350H488" /><L d="M524 452V270C560 296 584 360 588 452M524 300H548M524 340H568M524 380H578" />
                    <L d="M334 452V330H376V452M392 452V290L420 276V452M602 452V340H634V452" /><L d={WINDOWS(342, 344, 3, 6) + WINDOWS(400, 306, 2, 8) + WINDOWS(610, 354, 2, 5)} w={2.4} />
                    <L d="M572 136a26 26 0 1 0 18 44a30 30 0 0 1-18-44M410 160h.5M540 220h.5M520 130h.5M398 230h.5" w={3.4} />
                  </g>
                  <path d="M196 330C250 220 330 180 424 250" className="nc-route" />
                  <g transform="translate(286 178) rotate(14) scale(.42)">{ART.plane[2]}</g>
                </Scene>
              </Panel>
  
              <Panel w={400} className="nc-last">
                <Scene w={400}>
                  <g transform="translate(64 330) rotate(-38)"><L c="nb-f" d="M0 0H190V34H0ZM190 0L234 17L190 34ZM-26 0H0V34H-26Z" /><L d="M0 11H190M0 23H190" w={2.2} /><path className="nb-solid" d="M220 11L236 17L220 23Z" /></g>
                  <L d="M258 214C300 190 330 220 306 238S250 246 262 224" w={2.8} />
                </Scene>
                <div>
                  <h2>Next issue: your team?</h2>
                  <p>I am open to internships in Summer 2027.</p>
                  <Link href="/contact">Write to me</Link>
                  <Link href="/work">See all my work</Link>
                </div>
              </Panel>
            </div>
          </div>
        </div>
        <End />
      </div>
    </div>
  );
}

/** The scroll through the tall box moves the strip to the left, 1 px for 1 px. */
function move(el: HTMLDivElement) {
  const wrap = el.querySelector<HTMLElement>(".nc-wrap")!;
  const view = wrap.firstElementChild as HTMLElement;
  const strip = view.firstElementChild as HTMLElement;
  const far = strip.offsetWidth - view.clientWidth;
  wrap.style.height = `${view.offsetHeight + far}px`;
  strip.style.transform = `translateX(${-Math.min(far, Math.max(0, -wrap.getBoundingClientRect().top))}px)`;
}
