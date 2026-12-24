// Makes every site icon from the drawing below: node scripts/icons.mjs
// After a change, raise ?v= in src/app/layout.tsx, because browsers keep old tab icons for a long time.
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const BLUE = "#2776EA";
const CREAM = "#F2E3CF";
/** A square with uneven sides, like the stamps at the page edges. */
const STAMP = `<path fill="${BLUE}" d="M58 9C104 5 156 6 201 9C231 11 246 27 248 57C251 104 250 152 247 200C245 231 229 246 199 248C152 251 104 250 56 247C26 245 11 229 9 199C6 152 6 104 9 57C11 27 28 11 58 9Z"/>`;
const FULL = `<path fill="${BLUE}" d="M0 0H256V256H0Z"/>`;
const M = "M40 62C47 96 47 132 43 168C52 116 74 66 100 68C126 70 118 128 116 166C126 114 150 65 176 68C203 72 182 140 192 159C199 171 212 164 219 152";
const line = (d, w) => `<path fill="none" stroke="${CREAM}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><title>Mayank Malik</title>${body}</svg>\n`;
const around = (s, body) => `<g transform="translate(128 128) scale(${s}) translate(-129.5 -131)">${body}</g>`;

const written = line(M, 29) + line("M48 214C100 203 158 202 210 207", 16);
/** Tab size: no line below, because it is too thin there. */
const small = svg(STAMP + `<g transform="translate(128 128) scale(1 1.2) translate(-129.5 -115)">${line(M, 28)}</g>`);
const big = svg(STAMP + written);

const png = (source, size) => sharp(Buffer.from(source), { density: (72 * size) / 256 * 4 }).resize(size, size).png().toBuffer();
const out = (name, data) => writeFileSync(new URL(`../public/${name}`, import.meta.url), data);

out("favicon.svg", small);
out("icon-192.png", await png(big, 192));
out("icon-512.png", await png(big, 512));
out("apple-touch-icon.png", await png(svg(FULL + around(0.92, written)), 180)); // iOS rounds the corners itself.
out("maskable-512.png", await png(svg(FULL + around(0.7, written)), 512)); // Android can cut a circle.

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(small, s)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let at = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e);
  head.writeUInt8(s, e + 1);
  head.writeUInt16LE(1, e + 4);
  head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(images[i].length, e + 8);
  head.writeUInt32LE(at, e + 12);
  at += images[i].length;
});
out("favicon.ico", Buffer.concat([head, ...images]));
