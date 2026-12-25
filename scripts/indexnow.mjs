// Tells Bing and other IndexNow search engines about every page in the live sitemap.
// Run it after a push that adds or changes pages: node scripts/indexnow.mjs
import { readdirSync } from "node:fs";

const SITE = "https://mayankmalik.is-a.dev";
const key = readdirSync(new URL("../public/", import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const live = await fetch(`${SITE}/${key}.txt`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error("The key file is not live yet.");

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const answer = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
// 200 = received, 202 = received and the key is still being checked.
console.log(`${urlList.length} addresses sent. Answer: ${answer.status} ${answer.statusText} ${await answer.text()}`);
if (!answer.ok) process.exitCode = 1;
