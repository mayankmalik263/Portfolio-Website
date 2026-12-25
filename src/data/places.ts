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
  // Last, because a project in the same sentence comes first ("the tools of Hub").
  { id: "tools", name: "Tools I use (tech stack and skills)", path: "/work", sel: ".nw-title:has(+ .nt)", words: "tech stack|tools|skills|technologies|toolbox" },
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

const clean = (text: string) => text.toLowerCase().replace(/[’']s\b/g, "").replace(/\b(open|pull|bring) up\b/g, "open").replace(/\b(check out|look at|have a look at)\b/g, "show").replace(/\b(head over|jump|navigate|switch|move over) to\b/g, "go to").replace(/\blinked in\b(?! an? )/g, "linkedin").replace(/\bgit hub\b/g, "github").replace(/\b(linkedin|github) (profile|account|page|link)\b/g, "$1").replace(/\bai\s*[/&]\s*ml\b/g, "aiml").replace(/[^a-z0-9 .]/g, " ").replace(/\.(?= |$)/g, "").replace(/\s+/g, " ").trim();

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
    if (place.id !== "tools" || !best) for (const word of place.words.split("|")) if (word.length > (best?.word.length ?? 0) && said.includes(` ${word} `)) best = { place, word };
  return best && { place: best.place, rest: said.replace(` ${best.word} `, " ").trim() };
}

const SMALL = /\b(please|can|could|would|you|open|show|go|take|bring|me|to|the|a|an|your|my|his|mayank|page|project|section|i|want|see|let|us|now|hey|hi|hello|full|story|of|on|for|in|and|visit|find|where|is|just|it|its|this|that|dicos|both|too|as|well|kindly|pls|first|next|with|like|need|love|now|same|after|okay|ok|thanks|thank|read|at)\b/g;
const rest = (text: string) => text.replace(SMALL, "").replace(/\s+/g, " ").trim();
const TAB = /\b((in|on|into) )?((a|an|the|their|its|two|three|each) )*((brand|one|new|another|other|separate|different|next|second|third|own) )+(browser )?(tabs?|windows?)( each)?\b|\bin (a |an )?(new|another|separate|different)$/;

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

/** The name of a step for the answer: "LinkedIn profile". */
const label = (s: Step, links: Opens[]) =>
  s.do === "show" ? (s.id.endsWith("-story") ? "the story of " : "") + plainName(findPlace(s.id)!.name) : s.do === "open" || s.do === "save" || s.do === "play" ? hrefOf(s.id, links)!.name : { scroll: "a scroll", copy: "the email address", back: "the page before", close: "close this", write: "the letter" }[s.do];

/** What the guide says while it does the steps. */
function tell(steps: Step[], links: Opens[]) {
  const [s] = steps;
  if (steps.length > 1) return `First ${steps.map((x) => label(x, links)).join(", then ")}.`;
  if (s.do === "show") return `Here you go: ${label(s, links)}.`;
  if (s.do === "open") return `${label(s, links)}: in a new tab.`;
  if (s.do === "save") return `${label(s, links)}: your browser saves the file.`;
  if (s.do === "play") return `Here is the film: ${plainName(label(s, links))}.`;
  return "";
}

const VERB = /\b(open|show|go|take|bring|visit|see|find|play|watch|download|save|copy|scroll|close|give|get|read)\b/;
const PART = /\s*(?:[,;&]|[.!?](?=\s|$)|\b(?:and|then|also|plus|as well as|after that|afterwards|followed by|finally)\b)\s*/i;
const THING = /\b(code|source|repo|repository|live|website|site|demo|film|video|story)\b/;
const RESUME = /\b(applied|full ?stack|aiml|ml|machine learning)\b/;
// Questions, conditions and "do not" need the model.
const HARD = /\b(don ?t|not|never|without|except|instead|if|unless|compare|why|what|how|which|who|when|tell|explain|describe|write|say|says|saying|send|best|or)\b/;

/**
 * Cuts a long order into short, complete orders: "open his LinkedIn in a new tab and GitHub in another new tab" gives
 * "open linkedin in new tab" and "open github in new tab". A part without a verb takes the verb, the new tab and the kind
 * ("the code of Parakh and Hub") from its neighbours. "it" and "its" are the last project or place (`last` is its id).
 */
function parts(text: string, last?: string) {
  const list = text.replace(/\bai\s*(?:\/|&|and)\s*ml\b/gi, "aiml").split(PART).map((t) => spell(clean(t))).filter((t) => t && (rest(t) || /\b(it|its|this|that)\b/.test(t)));
  const groups: string[][] = [];
  for (const t of list) {
    if (!groups.length || VERB.test(t)) groups.push([t]);
    else groups.at(-1)!.push(t);
  }
  let resume = false; // Also for later parts: "open the resume, then download the applied AI one".
  return groups.flatMap((all) => {
    const group = all.filter((t, i) => !i || rest(t.replace(TAB, " ")) || /\b(it|its|this|that)\b/.test(t)); // Not "both in new tabs".
    const verb = group[0].match(VERB)?.[0] ?? "";
    const tab = all.some((t) => TAB.test(t));
    resume ||= group.some((t) => /\b(resumes?|cvs?)\b/.test(t));
    let kind = "";
    return group.flatMap((t) => {
      if (/\b(all|every|each|three)\b.*\bresumes?\b/.test(t) && (tab || /^(open|download|save|get)$/.test(verb))) return ["applied ai", "full stack", "aiml"].map((k) => `${verb || "open"} ${k} resume`);
      let said = t.replace(TAB, " ").replace(/\b(code|repo|website|site|demo|film|video)s\b/g, (w, one) => (named(t)?.place.id === "web" ? w : one)).replace(/\brepositories\b/, "repository").replace(/\bstories\b/, "story");
      const its = /\b(it|its|this|that)\b/.test(said);
      if (its && PROJECTS[last ?? ""]) said = said.replace(/\bgithub\b/, "code");
      const place = named(said.replace(/\b(website|site|demo|code|live|film|video|story)\b/g, " "))?.place ?? named(said)?.place;
      const own = said.match(THING)?.[0] ?? "";
      if (place) last = place.id;
      else if (last && findPlace(last) && !/\b(resumes?|cvs?|scroll|copy|close|back)\b/.test(said) && (its ? !resume : own && PROJECTS[last])) {
        said = `${said.replace(/\b(it|its|this|that|one)\b/g, " ")} ${findPlace(last)!.words.split("|")[0]}`;
        if (PROJECTS[last] && !own && !tab && verb === "open") said += " story"; // "Go to Parakh and open it."
      }
      if (own) kind = own;
      else if (kind && place && PROJECTS[place.id]) said += ` ${kind}`;
      if (resume && !place && RESUME.test(said) && !/\b(resumes?|cvs?)\b/.test(said)) said += " resume";
      return `${VERB.test(said) ? "" : verb} ${said} ${tab ? "in new tab" : ""}`.replace(/\s+/g, " ").trim();
    });
  });
}
const same = (a?: Step, b?: Step) => JSON.stringify(a) === JSON.stringify(b);

/** What Dicos says about himself. The model gets the same facts (api/guide/route.ts). */
export const DICOS = "I'm Dicos: part cursor, part tour guide, zero coffee breaks. Mayank made me for this website, so you talk and I do the clicking.";
const ME = "(?:you|u|d(?:i|e|ee|y)(?:c|k|ck)(?:o|os|oz|ose|oys|us))";
const HIM = "(?:he|mayank|mayank malik|this guy|the owner|this)";
/** "What tech stack does he use?": a word for the tools, with only small words around it. A question about one project goes to the model. */
const KIT = "(?:tech(?:nology|nical)? ?stacks?|stacks?|(?:tech(?:nical)? )?skills?(?: ?sets?)?|technolog(?:y|ies)|tools?|toolbox|frameworks?|(?:programming|coding) languages?)";
const AROUND = "(?:what|which|where|can|could|do|does|did|is|are|i|we|you|see|find|show|tell|give|list|go|open|take|me|us|about|the|a|an|all|of|to|for|in|on|at|with|and|or|that|his|your|their|he|him|they|mayank|mayank malik|has|have|got|know|knows|use|uses|used|using|work|works|good|main|kind|kinds|please|exactly|section)";
/** Questions that need no model, so the answer is there at once. Each rule fits the whole sentence: a longer one goes to the model. */
const CHAT: [RegExp, Plan][] = [
  [new RegExp(`^(who|what)( are| is| r)? ${ME}( exactly| really)?$|^(what( is)?|tell me) your name$|^(introduce yourself|(tell me )?about (yourself|${ME}))$|^tell me who ${ME} (is|are)$`), { steps: [], say: DICOS }],
  [new RegExp(`^who (made|built|created|designed|coded|wrote|programmed|developed|owns) ${ME}$|^who( is)? your (maker|creator|developer|boss|owner|coder)$`), { steps: [], say: "Mayank made me for this website. Mayank gets the credit, and I get the clicking." }],
  [new RegExp(`^(help( me)?|what (can|do|could) (${ME}|i|this) (do|say|ask|help)( .{0,30})?|how (can|do) (you help( me)?|i use (${ME}|this)|you work|this work))$`), { steps: [], say: `Almost everything except coffee. ${HELP}` }],
  [new RegExp(`^who( is)? ${HIM}$|^(tell me )?about ${HIM}$|^tell me who ${HIM} is$|^(what does|what do) ${HIM} do$|^introduce ${HIM}$`), { steps: [{ do: "show", id: "about" }], say: "Mayank Malik studies Computer Science (AI/ML) at UPES and builds AI agents and full web apps. This comic tells the rest, and I'm only a little jealous that I'm not in it." }],
  [new RegExp(`^(?:${AROUND} )*${KIT}(?: (?:${AROUND}|${KIT}))*$`), { steps: [{ do: "show", id: "tools" }], say: "Here are Mayank's tools. Python, TypeScript, Next.js and FastAPI come up most. Click one to see its projects. My own toolkit is one cursor." }],
  [new RegExp(`^(is|are) ${HIM} (free|available|open|looking)( (for|to) (hire|be hired|work|a job|jobs|an internship|internships|new roles))?( right now| now)?$|^(can|how (can|do)) (i|we) hire ${HIM}$|^(is|are) ${HIM} (hireable|for hire)$`), { steps: [{ do: "show", id: "letter" }], say: "Mayank is open to Summer 2027 internships. Write here. I can even start the letter for you, but you press send." }],
  [/^((hi|hii+|hey|hello|yo|namaste|hola)( (there|you|dicos))?|good (morning|afternoon|evening)( dicos)?)$/, { steps: [], say: "Hey! I'm Dicos. Tell me where to go, or say “tour” and I do all the work." }],
  [/^(are|r) (you|u) (an? |really an? )?(ai|bot|chat ?bot|robot|human|person|real|real person|alive|chatgpt|gpt|llm)$/, { steps: [], say: "I'm an AI guide with a pointy head, not a person. For a real human, write to Mayank." }],
  [/^how are (you|u)( doing)?( today)?$/, { steps: [], say: "Pointy, as always. Where do you want to go?" }],
  [/^((ok|okay|great|cool|nice|perfect) )?(thanks|thank you|thank u|thx|ty)( (so much|a lot|very much|dicos))*$|^(good job|well done|nice one|you are (great|awesome|cool))$/, { steps: [], say: "Any time. My tip jar is the contact page." }],
  [/^(ok |okay )?(bye|goodbye|bye bye|see you|see you later|good night)( dicos)?$/, { steps: [], say: "Bye! I'll be up here, looking busy." }],
];
const chat = (said: string) => {
  const text = said.replace(/^(hey|hi|hello|ok|okay|so|and|please|dicos) (?=(who|what|tell|how|is|can|about|introduce|are)\b)/, "").replace(/\b(who|what|that)s\b/g, "$1 is");
  return CHAT.find(([ask]) => ask.test(text))?.[1];
};

/** Orders such as "open LinkedIn and GitHub in new tabs, then show me Parakh and play its film": the guide starts at once, without the model. Anything that is not completely clear goes to the model. */
export function order(text: string, links: Opens[], last?: string): Plan | undefined {
  const said = clean(text);
  const small = chat(said);
  if (small) return small;
  const list = HARD.test(said) ? [] : parts(text, last);
  const all = list.map((t) => one(t, links));
  if (all.length && all.every((s) => typeof s === "object")) {
    const steps = (all as Step[]).filter((s, i) => !same(s, all[i - 1] as Step));
    if (steps.length <= MOST) return { steps, say: tell(steps, links) };
  }
  const whole = one(text, links);
  return whole === "tour" ? TOUR : whole && { steps: [whole], say: tell([whole], links) };
}
/** The most steps in one order. */
export const MOST = 8;

/** For when the model is late: every part of an order that is clear, and for the other parts the place in it. */
export function rough(text: string, links: Opens[], last?: string): Plan | undefined {
  const said = clean(text);
  if (!/\b(open|show|go|take|play|watch|download|save|copy|scroll|close)\b/.test(said) || /\b(don ?t|not|never|except|instead|if|unless)\b/.test(said)) return;
  const steps: Step[] = [];
  for (const t of parts(text, last)) {
    const step = one(t, links);
    const place = named(t)?.place;
    const found = typeof step === "object" ? step : !step && place ? (TAB.test(t) && hrefOf(place.id, links) ? { do: "open" as const, id: place.id } : { do: "show" as const, id: place.id }) : undefined;
    if (found && !same(found, steps.at(-1))) steps.push(found);
  }
  return steps.length ? { steps: steps.slice(0, MOST), say: tell(steps.slice(0, MOST), links) } : undefined;
}

/** True when a spoken order stops in the middle ("open it in a different ..."): the guide then listens again. */
export const unfinished = (text: string) => /(\.\.\.|…|,|-)\s*$/.test(text) || /\b(a|an|the|in|on|to|of|for|and|or|with|into|from|at|my|your|different|another|new|separate|particular|like|um|uh)$/.test(clean(text));

/** Best guess when the model does not answer. */
export const guess = (text: string) => named(text)?.place;
