/** Everything that the visitor can go to, in the flat or on a page. The chat may only open places from this list. */
export type RoomId = "hall" | "workshop" | "study" | "office" | "library" | "balcony";
export type Spot = { id: string; name: string; room: RoomId; href: string; also: string[] };

export const ROOMS: { id: RoomId; name: string; page: string; href: string; also: string[]; ready?: true }[] = [
  { id: "hall", name: "Hall", page: "Home", href: "/", also: ["home", "start", "entrance", "main room"], ready: true },
  { id: "study", name: "Study", page: "About", href: "/about", also: ["about", "about mayank", "about you", "bio", "profile", "education", "recognition"] },
  { id: "office", name: "Office", page: "Work", href: "/work", also: ["work", "experience", "jobs", "internships", "career", "work history"] },
  { id: "workshop", name: "Workshop", page: "Projects", href: "/projects", also: ["projects", "all projects", "portfolio", "builds"], ready: true },
  { id: "library", name: "Library", page: "Writing", href: "/blog", also: ["writing", "blog", "posts", "articles", "books"] },
  { id: "balcony", name: "Balcony", page: "Contact", href: "/contact", also: ["contact", "email", "contact page", "contact form", "get in touch", "hire"] },
];

/** Short names of the projects in projects.json. The key is the slug of the project page. */
export const PROJECTS: Record<string, { name: string; also: string[] }> = {
  parakh: { name: "Parakh", also: ["ai co founder", "co founder"] },
  "agent-fleet": { name: "Agent Fleet", also: ["fleet"] },
  "outreach-agent": { name: "Outreach Agent", also: ["outreach", "cold email", "email agent"] },
  samiksha: { name: "Samiksha", also: ["stock research", "research desk"] },
  apix: { name: "APIx", also: ["airfare", "airfare index", "flight prices"] },
  "waffle-da": { name: "Waffle Da!", also: ["waffle", "waffles"] },
  "rawbin-in": { name: "Rawbin.in", also: ["rawbin", "composter"] },
  "zero-to-modern-ai": { name: "Zero to Modern AI", also: ["learning platform", "modern ai"] },
  "delhi-ncr-aqi-classification-engine": { name: "Delhi AQI", also: ["aqi", "air quality", "pollution"] },
  "ml-enhanced-dynamic-mac-protocol-optimization": { name: "MAC protocols", also: ["mac", "mac protocol", "aloha", "csma"] },
  jade: { name: "Jade", also: ["game engine", "jade engine"] },
};

export const SPOTS: Spot[] = [
  ...ROOMS.map((r) => ({ id: r.id, name: r.name, room: r.id, href: r.href, also: r.also })),
  ...Object.entries(PROJECTS).map(([slug, p]) => ({ id: slug, name: p.name, room: "workshop" as const, href: `/projects/${slug}`, also: p.also })),
  { id: "resume", name: "Resume", room: "office", href: "/resume.pdf", also: ["cv", "resume pdf"] },
];
export const spot = (id: string) => SPOTS.find((s) => s.id === id);

const flat = (s: string) => ` ${s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim()} `;
const ORDER = /^ (please |can you |could you |hey |hi )*(open|show|go|take|bring|visit|enter|see|view|launch|jump|dive|fly|walk|skydive|let me see|i want to see|i want to go|navigate)( |$)/;

/**
 * A clear order such as "open Parakh" or only the name "APIx". Returns the place, or null for a question.
 * This works in the browser, without the AI model.
 */
export function orderOf(text: string): Spot | null {
  const t = flat(text);
  const ask = text.includes("?") && !/^ (please )?(can|could) you (please )?(open|show|take|go)/.test(t);
  let best: Spot | null = null;
  let size = 0;
  let whole = false;
  for (const s of SPOTS)
    for (const n of [s.name, ...s.also]) {
      const f = flat(n);
      if (f.length > size && (t.includes(f) || t.replace(/^ (the|your|his) /, " ") === f)) [best, size, whole] = [s, f.length, f.length >= t.replace(/ (the|your|his|room|page|project) /g, " ").length];
    }
  return best && !ask && (whole || (ORDER.test(t) && t.split(" ").length < 14)) ? best : null;
}
