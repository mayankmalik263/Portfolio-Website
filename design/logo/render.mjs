// Render SVG files to exact-size transparent PNGs with Playwright's Chromium.
// Why: the logo skill's headless-Chrome screenshot cuts off the bottom of square renders on this machine.
// Usage: node design/logo/render.mjs <playwright-node_modules-parent> <out.png>=<in.svg>@<w>x<h> ...
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(process.argv[2] + "/");
const { chromium } = require("playwright");
const browser = await chromium.launch();
const page = await browser.newPage();
for (const job of process.argv.slice(3)) {
  const [out, rest] = job.split("=");
  const [svg, size] = rest.split("@");
  const [w, h] = size.split("x").map(Number);
  const data = readFileSync(svg).toString("base64");
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(
    `<html><body style="margin:0;background:transparent"><img style="display:block;width:${w}px;height:${h}px" src="data:image/svg+xml;base64,${data}"></body></html>`,
  );
  await page.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  console.log("wrote", out, `${w}x${h}`);
}
await browser.close();
