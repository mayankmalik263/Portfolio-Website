import { PROJECTS } from "./project-names";

/** One place that the guide can show. `sel` is the thing on the page that it points at. */
export type Place = { id: string; name: string; path: string; sel?: string; words: string; does?: "resume" | "story" };

const job = (name: string) => `.nw-job[aria-label="${name}"] h2`;

/** Every place that the guide knows. `words` are other names that a visitor can use. The model gets this list too. */
export const PLACES: Place[] = [
  { id: "home", name: "Home page", path: "/", words: "home|start page|front page" },
  { id: "about", name: "About page (a comic about Mayank)", path: "/about", words: "about|about page|comic|your story|who is mayank" },
  { id: "work", name: "Work page", path: "/work", words: "work|work page|experience|jobs|career" },
  { id: "kasa", name: "KASA Traders (job)", path: "/work", sel: job("KASA Traders"), words: "kasa|kasa traders" },
  { id: "iet", name: "UPES IET Community (role)", path: "/work", sel: job("UPES IET Community"), words: "iet|iet community|upes iet" },
  { id: "launch7", name: "Launch7 (job)", path: "/work", sel: job("Launch7"), words: "launch7|launch 7" },
  { id: "newcycl", name: "Newcycl (job)", path: "/work", sel: job("Newcycl"), words: "newcycl|newcycle|new cycle" },
  { id: "roles", name: "List of every role", path: "/work", sel: ".nw-log section h3", words: "roles|all roles|every role|leadership" },
  { id: "education", name: "Education", path: "/work", sel: ".nw-log section:last-of-type h3", words: "education|college|university|studies|degree" },
  { id: "projects", name: "Projects page (a road with 15 buildings)", path: "/projects", words: "projects|all projects|project page|your projects" },
  { id: "agents", name: "Projects: AI agents and LLM apps", path: "/projects", sel: ".nl-row:has(#agents) .nl-sign b", words: "ai projects|agent projects|ai agents|llm projects" },
  { id: "web", name: "Projects: full-stack web apps", path: "/projects", sel: ".nl-row:has(#web) .nl-sign b", words: "web projects|web apps|full stack projects|websites" },
  { id: "data", name: "Projects: machine learning and data", path: "/projects", sel: ".nl-row:has(#data) .nl-sign b", words: "ml projects|machine learning projects|data projects" },
  { id: "games", name: "Projects: games", path: "/projects", sel: ".nl-row:has(#games) .nl-sign b", words: "games|game projects" },
  ...Object.entries(PROJECTS).flatMap(([slug, { name }]): Place[] => [
    { id: slug, name: `${name} (project, short text)`, path: "/projects", sel: `[id="w-${slug}"] .np-about h2`, words: `${name.toLowerCase().replace(/[^a-z0-9 .]/g, "")}|${slug.replace(/-/g, " ")}` },
    { id: `${slug}-story`, name: `${name} (full story)`, path: "/projects", sel: `[id="w-${slug}"] .np-main`, words: "", does: "story" },
  ]),
  { id: "contact", name: "Contact page", path: "/contact", words: "contact|contact page|hire|get in touch" },
  { id: "letter", name: "Letter (contact form)", path: "/contact", sel: '.nk-line label[for="name"]', words: "letter|form|contact form|message" },
  { id: "email", name: "Email address", path: "/contact", sel: ".nk-doors li:nth-child(1) b", words: "email|mail|email address" },
  { id: "linkedin", name: "LinkedIn link", path: "/contact", sel: ".nk-doors li:nth-child(2) b", words: "linkedin" },
  { id: "github", name: "GitHub link", path: "/contact", sel: ".nk-doors li:nth-child(3) b", words: "github|git hub" },
  { id: "faq", name: "Questions people ask", path: "/contact", sel: "#faq", words: "faq|questions" },
  { id: "resume", name: "Resume (three versions in a pop-up)", path: "", words: "resume|cv|resumes", does: "resume" },
  { id: "privacy", name: "Privacy page", path: "/privacy", words: "privacy|privacy policy|cookies" },
];

export const findPlace = (id: string) => PLACES.find((p) => p.id === id);

/** A thing that the guide can open in a new tab. The list is in links.ts. */
export type Opens = { id: string; name: string; href: string };

/** One action of the guide. `say` is a short text for this stop of a tour. */
export type Step =
  | { do: "show"; id: string; say?: string }
  | { do: "open" | "save" | "play"; id: string }
  | { do: "scroll"; to: "down" | "up" | "top" | "bottom" }
  | { do: "copy" | "back" | "close" }
  | { do: "write"; name?: string; email?: string; message?: string };
export type Plan = { steps: Step[]; say: string };

export const plainName = (name: string) => name.replace(/ \(.*\)/, "");

/** The address of a link or of a place, for a new tab. */
export function hrefOf(id: string, links: Opens[]) {
  const link = links.find((l) => l.id === id);
  if (link) return link;
  const slug = id.replace(/-story$/, "");
  if (PROJECTS[slug]) return { id, name: PROJECTS[slug].name, href: `/projects/${slug}` };
  const place = findPlace(id);
  return place?.path ? { id, name: plainName(place.name), href: place.path } : undefined;
}

export const TOUR: Plan = {
  say: "Here is a short tour.",
  steps: [
    { do: "show", id: "about", say: "First, who Mayank is: a short comic. Scroll through it later." },
    { do: "show", id: "kasa", say: "The jobs. Each one is an object, and KASA Traders is a clothes tag." },
    { do: "show", id: "parakh", say: "Parakh: four AI agents plan a startup idea, and plain Python checks every number." },
    { do: "show", id: "apix", say: "APIx: a daily price index for air fares in India." },
    { do: "show", id: "contact", say: "That is the tour. You can write to Mayank here." },
  ],
};
export const HELP = "I can show any project or job, open a resume, a live site or the code in a new tab, play a demo film, copy the email address, start a letter for you, or give you a tour.";

const clean = (text: string) => text.toLowerCase().replace(/[’']s\b/g, "").replace(/\bopen up\b/g, "open").replace(/\bai\s*[/&]\s*ml\b/g, "aiml").replace(/[^a-z0-9 .]/g, " ").replace(/\.(?= |$)/g, "").replace(/\s+/g, " ").trim();

/** True when two words differ by one letter: one more, one less or another one. */
function near(a: string, b: string) {
  if (a.length > b.length) [a, b] = [b, a];
  if (b.length - a.length > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(a.length === b.length ? i + 1 : i) === b.slice(i + 1);
}
const NAMES = [...new Set(Object.values(PROJECTS).flatMap((p) => clean(p.name).split(" ")).filter((w) => w.length > 4))];
/** The consonants of a word. The speech service writes "Parakh" as "Purok" or "Parrock". */
const sound = (w: string) => w[0] + w.slice(1).replace(/[aeiouhy]/g, "").replace(/[cq]/g, "k").replace(/(.)\1+/g, "$1");
/** Corrects small mistakes in project names: one wrong letter ("Parak"), or a name that sounds the same. */
const spell = (text: string) => text.split(" ").map((w) => (w.length < 5 || NAMES.includes(w) ? w : (NAMES.find((n) => near(w, n)) ?? NAMES.find((n) => sound(n).length > 2 && sound(w) === sound(n)) ?? w))).join(" ");

/** The place with the longest name in the text. It needs no model. */
function named(text: string) {
  const said = ` ${spell(clean(text))} `;
  let best: { place: Place; word: string } | undefined;
  for (const place of PLACES)
    for (const word of place.words.split("|")) if (word.length > (best?.word.length ?? 0) && said.includes(` ${word} `)) best = { place, word };
  return best && { place: best.place, rest: said.replace(` ${best.word} `, " ").trim() };
}

const SMALL = /\b(please|can|could|would|you|open|show|go|take|bring|me|to|the|a|an|your|my|his|mayank|page|project|section|i|want|see|let|us|now|hey|hi|full|story|of|on|for|in|and|visit|find|where|is|just|it|this|that)\b/g;
const rest = (text: string) => text.replace(SMALL, "").replace(/\s+/g, " ").trim();
const TAB = /\b(in |on )?(a |an )?(new|another|other|separate|different|next) (browser )?(tab|window)\b|\bin (a |an )?(new|another|separate|different)$/;

function one(text: string, links: Opens[]): Step | "tour" | undefined {
  const all = clean(text);
  const tab = TAB.test(all);
  const said = all.replace(TAB, " ");
  const core = rest(said);
  const has = (id: string) => links.some((l) => l.id === id);

  if (/^(give |start |do )?(quick |short |guided )?tour( around)?( website| site| portfolio)?$/.test(core)) return "tour";
  const way = core.match(/^(?:scroll|move)?(?: ?(?:a )?(?:bit|little|more))? ?(down|up|top|bottom|end)?(?: (?:bit|little|more|further))?$/);
  if (way && core && (way[1] || core.startsWith("scroll"))) return { do: "scroll", to: way[1] === "end" ? "bottom" : ((way[1] ?? "down") as "down") };
  if (/^back$|^previous$/.test(core)) return { do: "back" };
  if (/^(close|exit|hide)( pop ?up| popup| window| resume)?$/.test(core)) return { do: "close" };
  if (/^copy (e?mail)( address| id)?$/.test(core)) return { do: "copy" };

  if (/\b(resumes?|cv)\b/.test(said)) {
    const kinds = Object.entries({ "resume-applied-ai": /\bapplied\b/, "resume-full-stack": /\bfull ?stack\b|\bweb\b/, "resume-ai-ml": /\b(aiml|ml|machine learning)\b/ }).filter(([, r]) => r.test(said));
    if (kinds.length > 1) return; // Two resumes are two steps.
    const more = said.replace(/\b(applied|full ?stack|web|aiml|ml|machine learning|ai|resumes?|cv|download|save|get|give|pdf|engineer|developer|version|role|file|one)\b/g, "");
    const doing = /\b(download|save)\b/.test(said) ? "save" : "open";
    if (!rest(more)) return kinds.length ? { do: doing, id: kinds[0][0] } : { do: "show", id: "resume" };
    // People talk with extra words: "go into the resume folder and open this one, like the full stack resume". One named resume is enough,
    // but only when the rest names no other place and no other action.
    const rough = kinds.length === 1 && /\b(open|show|see|download|save|get|give)\b/.test(said) && !named(more) && !/\b(not|then|copy|scroll|play|write|tell|say|says|compare|close|back|tour|why|what|how|which)\b/.test(more);
    return rough ? { do: doing, id: kinds[0][0] } : undefined;
  }

  const KIND = /\b(live|website|site|demo|app|code|source|repo|repository|github|film|video|play|watch|run|start|try|link)\b/g;
  const hit = named(said.replace(KIND, " "));
  if (hit && PROJECTS[hit.place.id] && !rest(hit.rest)) {
    const id = hit.place.id;
    if (/\b(play|watch|film|video)\b/.test(said) && has(`${id}-film`)) return { do: "play", id: `${id}-film` };
    if (/\b(code|source|repo|repository|github)\b/.test(said) && has(`${id}-code`)) return { do: "open", id: `${id}-code` };
    if (/\b(live|website|site|demo|app|try)\b/.test(said) && has(`${id}-live`)) return { do: "open", id: `${id}-live` };
  }

  const place = named(said);
  if (!place || rest(place.rest)) return;
  if (!/\b(open|show|go|take|bring|visit|see|find)\b/.test(said) && said.split(" ").length > 3) return;
  const { id } = place.place;
  if (tab || (/\bopen\b/.test(said) && (id === "github" || id === "linkedin"))) return hrefOf(id, links) && { do: "open", id };
  return { do: "show", id: /\bstory\b/.test(said) && findPlace(`${id}-story`) ? `${id}-story` : id };
}

/** What the guide says while it does the steps. */
function tell(steps: Step[], links: Opens[]) {
  const [s] = steps;
  if (steps.length > 1) return "Sure, one after the other.";
  if (s.do === "show") return `Here you go: ${plainName(findPlace(s.id)!.name)}.`;
  if (s.do === "open") return `${hrefOf(s.id, links)!.name}: in a new tab.`;
  if (s.do === "save") return `${hrefOf(s.id, links)!.name}: your browser saves the file.`;
  if (s.do === "play") return `Here is the film: ${plainName(hrefOf(s.id, links)!.name)}.`;
  return "";
}

/** Simple orders such as "open Parakh and then copy the email": the guide starts at once, without the model. Anything more goes to the model. */
export function order(text: string, links: Opens[]): Plan | undefined {
  if (/^(help|what can (you|i|this) (do|say|ask).*|what (do|are) you.*)$/.test(clean(text))) return { steps: [], say: HELP };
  const whole = one(text, links);
  const parts = whole ? [whole] : text.split(/\s*(?:,\s*(?:and\s+)?(?:then\s+)?|\band then\b|\bthen\b|\band\b)\s*/i).filter(Boolean).map((t) => one(t, links));
  if (!parts.length || parts.length > 5 || parts.includes(undefined)) return;
  if (parts[0] === "tour") return parts.length === 1 ? TOUR : undefined;
  const steps = parts.filter((p): p is Step => typeof p === "object");
  return steps.length === parts.length ? { steps, say: tell(steps, links) } : undefined;
}

/** True when a spoken order stops in the middle ("open it in a different ..."): the guide then listens again. */
export const unfinished = (text: string) => /(\.\.\.|…|,|-)\s*$/.test(text) || /\b(a|an|the|in|on|to|of|for|and|or|with|into|from|at|my|your|different|another|new|separate|particular|like|um|uh)$/.test(clean(text));

/** Best guess when the model does not answer. */
export const guess = (text: string) => named(text)?.place;
