import Link from "next/link";
import { notebookFonts } from "@/components/notebook/fonts";
import { tree, Walker } from "@/components/notebook/projects/buildings";
import Shell from "@/components/notebook/projects/Shell";
import "@/components/notebook/plain.css";

/** The road of the Projects page ends here. */
export default function NotFound() {
  return (
    <Shell fonts={notebookFonts}>
      <header className="np-head">
        <h1>The road ends here</h1>
        <p>This page does not exist. I may have moved or deleted it.</p>
      </header>
      <svg aria-hidden="true" viewBox="0 0 900 380" preserveAspectRatio="xMidYMid slice" className="nb-ink nl-end">
        <g className="is-rough">
          <path className="is-road" d="M-10 292C120 300 260 262 420 268L446 262 438 282 462 290 440 304 458 322 424 330C280 326 130 366 -10 356Z" />
          <path className="is-line" d="M0 324C130 332 270 294 410 298" />
          <path d="M486 330C560 326 700 334 860 328M520 348H566M640 352H720M770 344H806" />
          {tree(640, 326, 1.3)}
          {tree(712, 330, 0.9)}
          {tree(806, 326, 1.5)}
          {tree(120, 270, 1)}
          {tree(212, 262, 0.8)}
          <path d="M532 330V206M541 330V206" />
          <path className="nb-f" d="M462 138L612 130 616 204 466 210Z" />
        </g>
        <text x="539" y="188" fontSize="54" transform="rotate(-2.5 539 170)">404</text>
        <g transform="translate(372 306) scale(1.35)"><g className="is-man"><Walker /></g></g>
      </svg>
      <p className="nl-ways">
        <Link href="/">Back to home</Link>
        <Link href="/projects">See the projects</Link>
      </p>
    </Shell>
  );
}
