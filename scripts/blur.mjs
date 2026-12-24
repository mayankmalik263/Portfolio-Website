// Makes src/data/blur.json: a tiny copy of each project picture. The site shows it until the real picture arrives.
// Run it after you add or change a picture: node scripts/blur.mjs  (sharp comes with Next.js)
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const { projects } = JSON.parse(readFileSync("src/data/projects.json", "utf8"));
const blur = {};
for (const { src } of projects.flatMap((p) => p.media ?? []))
  if (/^\/.*\.(webp|png|jpe?g)$/.test(src)) {
    const tiny = await sharp("public" + src).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
    blur[src] = "data:image/webp;base64," + tiny.toString("base64");
  }
writeFileSync("src/data/blur.json", JSON.stringify(blur, null, 2) + "\n");
console.log(Object.keys(blur).length, "pictures");
