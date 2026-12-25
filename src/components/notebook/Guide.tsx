"use client";

// The guide at the top of every page: the visitor types or says what to see, and Dicos (Dicos.tsx) flies there and does it.
// A spoken order goes to app/api/guide/voice and comes back as text.
// Simple orders work in the browser alone (places.ts); the rest goes to the model (app/api/guide).
// It can show, open, copy, play and scroll, and it can write a draft of the letter. It never sends anything.
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { EMAIL } from "@/data/site";
import { findPlace, guess, hrefOf, order, plainName, rough, unfinished, type Opens, type Place, type Plan, type Step } from "@/data/places";
import Dicos, { type Mood } from "./Dicos";
import { canRecord, hear, type Ear } from "./hear";
import { openResume } from "./Resume";
import "./guide.css";

type Phase = "rest" | "wake" | "listen" | "think" | "move" | "show" | "write";
type Message = { role: "user" | "assistant"; content: string };
const DOING = { rest: "", wake: "One moment", listen: "Listening", think: "Thinking", move: "On my way", show: "Look here", write: "Writing" };
const MOOD: Record<Phase, Mood> = { rest: "Awake", wake: "Awake", listen: "Listening", think: "Thinking", move: "Moving", show: "Showing", write: "Showing" };
const SIZE = 66; // The width of Dicos as the cursor, as in guide.css.
const TRY = ["Give me a tour", "Open the Applied AI resume", "What can you do?"];

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const atTop = () => window.scrollY < 80;
const onScroll = (tell: () => void) => {
  window.addEventListener("scroll", tell, { passive: true });
  return () => window.removeEventListener("scroll", tell);
};
const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));
const frame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));

/** The box around the words of an element. A title is often much wider than its words. */
function boxOf(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const words = range.getBoundingClientRect();
  return words.width ? words : el.getBoundingClientRect();
}
const onScreen = (el: Element) => {
  const b = el.getBoundingClientRect();
  return b.width > 0 && b.top > 0 && b.left >= 0 && b.bottom < innerHeight && b.right <= innerWidth;
};
async function until<T>(get: () => T | null | undefined | false, alive: () => boolean, ms = 12_000) {
  for (const end = Date.now() + ms; alive() && Date.now() < end; await wait(60)) {
    const got = get();
    if (got) return got;
  }
  return null;
}

/** A place next to the words for his tip, so that he is always on the screen. */
const beside = (b: DOMRect) => [Math.min(b.right + 6, innerWidth - SIZE - 4), Math.min(b.bottom - 2, innerHeight - SIZE - 8)];

/** Writes in a field of the letter like a person. React sees each change only with the setter of the browser. */
async function type(el: HTMLInputElement | HTMLTextAreaElement, text: string, alive: () => boolean) {
  const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value")!.set!;
  const step = calm() ? text.length : Math.max(1, Math.ceil(text.length / 90)); // At most about 2 seconds.
  for (let n = step; alive(); n += step) {
    set.call(el, text.slice(0, n));
    el.dispatchEvent(new Event("input", { bubbles: true }));
    if (n >= text.length) break;
    await wait(22);
  }
}

/** `voice`: the server has a key for the speech service. Without it there is no microphone button. */
export default function Guide({ fonts, links, voice }: { fonts: string; links: Opens[]; voice: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const [phase, setPhase] = useState<Phase>("rest");
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState("");
  const [blocked, setBlocked] = useState<Opens[]>([]); // The browser stopped these new tabs. The visitor can click them.
  const [small, setSmall] = useState(false);
  const [focus, setFocus] = useState(false);
  const top = useSyncExternalStore(onScroll, atTop, () => true);
  const [glad, setGlad] = useState(false); // For a moment after the work is done.
  const [asleep, setAsleep] = useState(false);
  const loud = useRef(0);
  const aim = useRef(0);
  const canHear = useSyncExternalStore(() => () => {}, canRecord, () => false) && voice;

  const field = useRef<HTMLInputElement>(null);
  const seat = useRef<HTMLButtonElement>(null);
  const hand = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGSVGElement>(null);
  const talk = useRef<Message[]>([]);
  const job = useRef(0); // A new number stops the work of the old one.
  const call = useRef<AbortController>(undefined);
  const ear = useRef<Ear>(undefined);
  const last = useRef<string>(undefined); // The last place or project, for "open its code".
  const tabs = useRef(0); // New tabs of this order.
  const pages = useRef(-1); // Page changes since the first page, so that "go back" never leaves the site.
  useEffect(() => void pages.current++, [path]);

  const hide = useCallback(() => {
    hand.current?.classList.remove("is-on");
    aim.current = 0;
    ring.current?.classList.remove("is-on");
  }, []);
  const stop = useCallback(() => {
    job.current++;
    call.current?.abort();
    ear.current?.cancel();
    hide();
    setPhase("rest");
  }, [hide]);

  const told = useRef(0); // The time of the last "I stopped". It stays for a moment, also while the page still scrolls.
  // The visitor can always stop the cursor: with the wheel, a click, a touch or Escape. A mouse move does not stop it,
  // because people move the mouse without a reason. The guide always says why it stopped.
  useEffect(() => {
    if (phase === "rest") return;
    const quit = (why: string) => {
      stop();
      told.current = Date.now();
      setAnswer(`I stopped, because you ${why}.`);
    };
    let far = 0;
    const wheel = (e: WheelEvent) => {
      far += Math.abs(e.deltaY);
      if (far > 150) quit("scrolled");
    };
    const press = (e: PointerEvent) => !(e.target as Element).closest?.(".gd") && quit(e.pointerType === "touch" ? "touched the page" : "clicked");
    const key = (e: KeyboardEvent) => e.key === "Escape" && quit("pressed Escape");
    window.addEventListener("keydown", key);
    if (phase !== "wake" && phase !== "listen" && phase !== "think") {
      window.addEventListener("pointerdown", press);
      window.addEventListener("wheel", wheel, { passive: true });
    }
    return () => {
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [phase, stop]);

  // Dicos falls asleep when nothing happens for 25 seconds. Any sign of the visitor wakes him.
  useEffect(() => {
    if (phase !== "rest") return;
    let timer = 0;
    const signs = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    const awake = () => {
      setAsleep(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setAsleep(true), 25_000);
    };
    awake();
    signs.forEach((s) => window.addEventListener(s, awake, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      signs.forEach((s) => window.removeEventListener(s, awake));
    };
  }, [phase]);
  useEffect(() => {
    if (!glad) return;
    const timer = window.setTimeout(() => setGlad(false), 2200);
    return () => window.clearTimeout(timer);
  }, [glad]);

  // While the visitor reads down the page, only Dicos stays. At the top, the whole bar is there again.
  const shut = useRef(false); // Closed with the × button: it opens only with a click.
  useEffect(() => {
    if (phase !== "rest" || focus) return;
    let from = window.scrollY;
    const scroll = () => {
      if (atTop()) {
        from = 0;
        if (!shut.current) setSmall(false);
      } else if (Date.now() - told.current < 3000) from = window.scrollY;
      else if (Math.abs(window.scrollY - from) > 240) {
        setSmall(true);
        setAnswer("");
        setBlocked([]);
      }
    };
    const now = requestAnimationFrame(scroll); // The page can already be at the top.
    const off = onScroll(scroll);
    return () => {
      cancelAnimationFrame(now);
      off();
    };
  }, [phase, focus, path]);

  useEffect(() => () => {
    job.current++;
    call.current?.abort();
    ear.current?.cancel();
  }, []);

  /** Dicos flies to a thing on the screen. The thing can still move, so the way is new in each frame. */
  async function fly(el: Element, alive: () => boolean, press: boolean) {
    const me = hand.current!;
    if (!me.classList.contains("is-on")) {
      const b = seat.current!.getBoundingClientRect();
      me.dataset.x = String(b.left + 5);
      me.dataset.y = String(b.top + 3);
    }
    const [x0, y0] = [Number(me.dataset.x), Number(me.dataset.y)];
    const goal = () => {
      const b = boxOf(el);
      return press ? [b.left + b.width / 2, b.top + b.height / 2] : beside(b);
    };
    const [gx, gy] = goal();
    const time = calm() ? 1 : Math.min(1100, 420 + Math.hypot(gx - x0, gy - y0) * 0.6);
    // In the air his tip points the way. Before he lands, he turns back, because the tip is the point that presses.
    const way = calm() || Math.hypot(gx - x0, gy - y0) < 160 ? 0 : (((Math.atan2(gy - y0, gx - x0) * 180) / Math.PI + 129 + 540) % 360) - 180;
    const start = performance.now();
    for (let t = 0; t < 1 && alive(); ) {
      t = Math.min(1, (performance.now() - start) / time);
      const k = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      const [x1, y1] = goal();
      const x = x0 + (x1 - x0) * k;
      const y = y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * Math.min(60, Math.abs(x1 - x0) * 0.12); // A small arc, like a hand.
      me.style.transform = `translate(${x}px, ${y}px)`;
      [me.dataset.x, me.dataset.y] = [String(x), String(y)];
      aim.current = t < 0.62 ? way : 0;
      me.classList.add("is-on");
      await frame();
    }
    if (press && alive()) {
      me.classList.add("is-down");
      await wait(170);
      me.classList.remove("is-down");
    }
  }

  /** Draws a line around the words and stays there for a moment. */
  async function circle(el: Element, alive: () => boolean, ms = 3200) {
    const me = ring.current!;
    me.classList.remove("is-on");
    me.getBoundingClientRect(); // The line starts again from zero.
    const end = performance.now() + ms;
    me.classList.add("is-on");
    while (alive() && performance.now() < end) {
      const b = boxOf(el);
      const p = Math.min(22, 8 + b.height * 0.2);
      me.style.transform = `translate(${b.left - p * 1.4}px, ${b.top - p}px)`;
      me.style.width = `${b.width + p * 2.8}px`;
      me.style.height = `${b.height + p * 2}px`;
      hand.current!.style.transform = `translate(${beside(b).join("px, ")}px)`;
      await frame();
    }
    if (alive()) hide();
  }

  /** Scrolls to a thing and waits until the page is still. */
  async function bring(el: Element, alive: () => boolean) {
    el.scrollIntoView({ block: "center", behavior: calm() ? "instant" : "smooth" });
    let y = NaN;
    for (let still = 0, end = Date.now() + 4000; alive() && still < 8 && Date.now() < end; await frame()) {
      const now = el.getBoundingClientRect().top;
      still = Math.abs(now - y) < 0.6 ? still + 1 : 0;
      y = now;
    }
  }

  /** Does one action. A text as the result takes the place of the answer. */
  async function act(step: Step, alive: () => boolean): Promise<string | void> {
    const still = calm() ? "instant" : "smooth";
    const popup = document.querySelector<HTMLElement>(".ns-pop");
    switch (step.do) {
      case "show":
        if (step.say) setAnswer(step.say);
        return go(findPlace(step.id)!, alive);
      case "open": {
        const link = hrefOf(step.id, links)!;
        const seen = [...document.querySelectorAll(`a[href="${link.href}"]`)].find(onScreen);
        if (seen && !document.hidden) await fly(seen, alive, true); // Behind a new tab, the page draws nothing.
        if (!alive()) return;
        hide();
        const tab = window.open(link.href, "_blank");
        if (tab) {
          tab.opener = null;
          tabs.current++;
        } else {
          // A browser allows one new tab for each click or key, and only for some seconds after it.
          setBlocked((b) => [...b, link]);
          return tabs.current ? "Your browser lets me open one new tab for each order. Click for the rest:" : "Your browser stopped the new tab. Click here to open it:";
        }
        return;
      }
      case "save": {
        const link = hrefOf(step.id, links)!;
        const a = document.createElement("a");
        a.href = link.href;
        a.download = `Mayank-Malik-${link.href.slice(1)}`;
        a.click();
        return;
      }
      case "play": {
        const slug = step.id.replace(/-film$/, "");
        if (location.pathname !== `/projects/${slug}`) await go(findPlace(`${slug}-story`)!, alive);
        const film = await until(() => document.querySelector<HTMLVideoElement>(".ns-sheet video"), alive);
        if (!film || !alive()) return;
        await wait(calm() ? 0 : 600); // The sheet comes up first.
        await bring(film, alive);
        if (alive()) await fly(film, alive, true);
        if (alive()) await film.play().catch(() => {});
        return hide();
      }
      case "copy": {
        const ok = await Promise.resolve().then(() => navigator.clipboard.writeText(EMAIL)).then(() => true, () => false);
        return ok ? `Copied: ${EMAIL}` : `Your browser stopped the copy. The address is ${EMAIL}`;
      }
      case "scroll": {
        const box = popup ?? document.documentElement;
        const top = { down: box.scrollTop + innerHeight * 0.8, up: box.scrollTop - innerHeight * 0.8, top: 0, bottom: box.scrollHeight }[step.to];
        (popup ?? window).scrollTo({ top, behavior: still });
        return void (await wait(700));
      }
      case "back":
        if (pages.current < 1) return "This is the first page of your visit.";
        router.back();
        return void (await wait(500));
      case "close": {
        const close = document.querySelector<HTMLElement>(".ns-close");
        if (!close) return "Nothing is open.";
        await fly(close, alive, true);
        if (alive()) close.click();
        return hide();
      }
      case "write": {
        await go(findPlace("letter")!, alive, 500);
        for (const name of ["name", "message", "email"] as const) {
          const el = document.querySelector<HTMLInputElement>(`.nk-letter:not([inert]) [name="${name}"]`);
          if (!alive() || !step[name]) continue;
          if (!el || el.readOnly) return "The letter is not open for changes now.";
          setPhase("write");
          await bring(el, alive);
          await fly(el, alive, true);
          await type(el, step[name], alive);
        }
        const send = document.querySelector(".nk-send");
        if (!send || !alive()) return;
        await bring(send, alive);
        await fly(send, alive, false);
        if (!alive()) return;
        setPhase("show");
        await circle(send, alive);
        return;
      }
    }
  }

  /** Goes to a place: the right page, then the right part, then the cursor shows it. */
  async function go(place: Place, alive: () => boolean, ms?: number) {
    const popup = document.querySelector<HTMLElement>(".ns-close");
    if (popup && place.path === "/projects") {
      await fly(popup, alive, true);
      if (!alive()) return;
      popup.click();
      await until(() => !document.querySelector(".ns-close"), alive);
      await wait(120);
    }
    if (place.does === "resume") {
      const link = [...document.querySelectorAll(".nb-nav a[aria-haspopup]")].find(onScreen);
      if (link && !popup) await fly(link, alive, true);
      if (!alive()) return;
      hide();
      return openResume();
    }
    if (!alive()) return;
    if (location.pathname !== place.path) {
      const link = popup ? undefined : [...document.querySelectorAll<HTMLElement>(`.nb a[href="${place.path}"]`)].find(onScreen);
      if (link) await fly(link, alive, true);
      if (!alive()) return;
      if (link) link.click();
      else router.push(place.path);
      await until(() => location.pathname === place.path && document.querySelector(".nb .nb-nav"), alive);
      await wait(450); // The new page first goes to its top (SmoothScroll.tsx).
    } else if (!place.sel) window.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
    if (!alive()) return;
    if (!place.sel) {
      const title = document.querySelector(".nb h1");
      if (title && onScreen(title)) {
        await fly(title, alive, false);
        if (alive()) await wait(1500);
      }
      if (alive()) hide();
      return;
    }
    const el = await until(() => document.querySelector(place.sel!), alive);
    if (!el || !alive()) return;
    await bring(el, alive);
    await fly(el, alive, place.does === "story");
    if (!alive()) return;
    if (place.does === "story") {
      hide();
      (el as HTMLElement).click();
    } else {
      setPhase("show");
      await circle(el, alive, ms);
    }
  }

  async function ask(said: string, spoken = false) {
    const question = said.trim();
    if (!question) return;
    stop();
    const mine = ++job.current;
    const alive = () => job.current === mine;
    setSmall(false);
    shut.current = false;
    setGlad(false);
    setText("");
    setAnswer(spoken ? `You said: “${question}”` : "");
    setBlocked([]);
    field.current?.blur(); // The phone keyboard goes away, so that the page is visible.

    tabs.current = 0;
    let plan = order(question, links, last.current ?? location.pathname.match(/^\/projects\/(.+)/)?.[1]);
    if (!plan) {
      setPhase("think");
      call.current = new AbortController();
      const slow = window.setTimeout(() => alive() && setAnswer("Still thinking. This can take some seconds."), 4000);
      const reply: Plan & { error?: string } = await fetch("/api/guide", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: [...talk.current, { role: "user", content: question }].slice(-6), page: location.pathname }),
        signal: call.current.signal,
      }).then((r) => r.json()).catch(() => ({ error: "down" }));
      window.clearTimeout(slow);
      if (!alive()) return;
      if (reply.error) {
        const clear = rough(question, links, last.current);
        const place = guess(question);
        const why = reply.error === "busy" ? "That is a lot of questions. Please wait a minute." : "My brain is stuck in a queue.";
        plan = clear ?? (place ? { steps: [{ do: "show", id: place.id }], say: `${why} But this place fits: ${plainName(place.name)}.` } : { steps: [], say: `${why} Try “show me the projects”, or write to ${EMAIL}.` });
      } else plan = { steps: reply.steps, say: reply.say || "Here you go." };
    }
    talk.current = [...talk.current, { role: "user" as const, content: question }, { role: "assistant" as const, content: plan.say || "Done." }].slice(-6);
    setAnswer(plan.say);
    const named = plan.steps.findLast((s) => "id" in s);
    if (named && "id" in named) last.current = named.id.replace(/-(story|live|code|film)$/, "");
    let fine = plan.steps.length > 0;
    for (const step of plan.steps) {
      setPhase("move");
      const news = await act(step, alive);
      if (!alive()) return;
      if (news) setAnswer(news);
      if (news && !news.startsWith("Copied")) fine = false;
    }
    setGlad(fine);
    setPhase("rest");
  }

  async function listen() {
    stop();
    setAnswer("");
    setBlocked([]);
    const mine = ++job.current;
    const alive = () => job.current === mine;
    const end = (why: string) => {
      if (!alive()) return;
      setPhase("rest");
      setAnswer(why);
    };
    setPhase("wake");
    const open = (nobody?: number) => (ear.current = hear(() => alive() && setPhase((p) => (p === "wake" ? "listen" : p)), (n) => void (loud.current = n), nobody));
    let me = open();
    let said = "";
    for (let more = 2; ; more--) {
      let sound: Blob | null;
      try {
        sound = await me.sound;
      } catch (e) {
        if (said) break;
        return end((e as Error).name === "NotAllowedError" ? "The microphone is off for this site. You can type to me." : "I can not find a microphone. You can type to me.");
      }
      if (!alive()) return;
      if (!sound) {
        if (said) break;
        return end("I did not hear anything. Please try again, or type to me.");
      }
      setPhase("think");
      // The microphone stays on while the words come back: when the sentence is not finished, no word is lost.
      const next = more ? open(6000) : undefined;
      next?.sound.catch(() => {}); // Often nobody waits for it.
      call.current = new AbortController();
      const heard: { text?: string; error?: string } = await fetch("/api/guide/voice", { method: "POST", headers: { "content-type": sound.type }, body: sound, signal: call.current.signal })
        .then((r) => r.json())
        .catch(() => ({ error: "down" }));
      if (!alive()) return;
      if (heard.text) said = `${said} ${heard.text}`.trim();
      if (!next || !heard.text || !unfinished(heard.text)) {
        next?.cancel();
        if (said) break;
        return end(heard.error === "busy" ? "Too many people talk to me now. Please type to me." : heard.error ? "My ears do not work right now. Please type to me." : "I did not understand that. Please try again, or type to me.");
      }
      said = said.replace(/[\s.…,-]+$/, "");
      setAnswer(`“${said} …” Go on, I am listening.`);
      setPhase("listen");
      me = next;
    }
    return ask(said, true);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };
  const close = () => {
    stop();
    shut.current = true;
    setAnswer("");
    setBlocked([]);
    setText("");
    setSmall(true);
    seat.current?.focus({ preventScroll: true });
  };
  const open = () => {
    if (!small) return field.current?.focus();
    shut.current = false;
    setSmall(false);
    window.setTimeout(() => field.current?.focus({ preventScroll: true }));
  };
  const busy = phase !== "rest";
  const mood = busy ? MOOD[phase] : glad ? "Happy" : asleep ? "Asleep" : "Awake";
  const mode = busy ? "is-busy" : small ? (top ? "is-small" : "is-small is-side") : "is-rest";

  return (
    <div className={`gd ${mode} ${fonts}`}>
      <noscript><style>{".gd{display:none}"}</style></noscript>
      <section aria-label="Guide" className="gd-bar" onKeyDown={(e) => e.key === "Escape" && phase === "rest" && !small && close()}>
        <button ref={seat} type="button" className="gd-seat" onClick={open} aria-label={small ? "Open the guide, Dicos" : "Ask Dicos"} tabIndex={small ? undefined : -1}>
          <Dicos mood={mood} loud={loud} />
        </button>
        {busy ? (
          <p className="gd-pill gd-doing">
            <span>{DOING[phase]}</span>
            <button type="button" onClick={() => (phase === "listen" ? ear.current?.done() : stop())} aria-label={phase === "listen" ? "Done talking" : "Stop"}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 8.300L16 7.800 16.200 16 7.800 16.200Z" /></svg></button>
          </p>
        ) : !small && (
          <form className="gd-pill" onSubmit={submit}>
            <input ref={field} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} placeholder="Ask Dicos to do it" aria-label="Tell Dicos, the guide, what to do" maxLength={600} autoComplete="off" enterKeyHint="go" />
            {text ? (
              <button type="submit" className="gd-go" aria-label="Go"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12.500C10 11.500 14 12 20 12M14 6C16 9 18 11 20 12C17 13 15 16 14 18" /></svg></button>
            ) : canHear && (
              <button type="button" className="gd-go" onClick={() => void listen()} aria-label="Talk to Dicos" title="A speech service (Groq) turns your voice into text."><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3C9 3 9 5 9 8S9 14 12 14 15 11 15 8 15 3 12 3ZM5.500 11C5.500 20 18.500 20 18.500 11M12 18V21.500M9 21.500H15" /></svg></button>
            )}
            <button type="button" className="gd-close" onClick={close} aria-label="Close the guide"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 7L17 17.500M17 6.500L7 17" /></svg></button>
          </form>
        )}
        <p role="status" className="gd-say">{answer}</p>
        {blocked.length > 0 && <ul className="gd-try">{blocked.map((l) => <li key={l.id}><a href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => {
          setBlocked((b) => b.filter((x) => x !== l));
          if (blocked.length === 1) setAnswer("");
        }}>{l.name}</a></li>)}</ul>}
        {focus && !text && !answer && !busy && (
          <ul className="gd-try">
            {/* The field keeps the focus, so the list is still there for the click. */}
            {TRY.map((t) => <li key={t}><button type="button" onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()} onClick={() => void ask(t)}>{t}</button></li>)}
          </ul>
        )}
      </section>
      <svg ref={ring} aria-hidden="true" viewBox="0 0 109 46" preserveAspectRatio="none" className="gd-ring"><path pathLength={1} d="M78 6C46 0 6 6 5 24S46 44 70 41 106 30 103 18 60 1 32 6" /></svg>
      <div ref={hand} aria-hidden="true" className="gd-hand"><Dicos mood={mood} aim={aim} /></div>
    </div>
  );
}
