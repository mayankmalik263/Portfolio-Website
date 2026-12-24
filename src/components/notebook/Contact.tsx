"use client";

// The Contact page: a letter in an envelope. The form is the letter; the links next to it are always there.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import faq from "@/data/faq.json";
import { EMAIL, LINKS } from "@/data/site";
import { sendEmail } from "@/lib/actions";
import { ContactFormSchema } from "@/lib/schemas";
import { Drawing, Face } from "./art";
import { Edges, End, Menu, useClickLines, useScroll } from "./Frame";
import { ResumeLink } from "./Resume";
import "./contact.css";

type Letter = z.infer<typeof ContactFormSchema>;
/** write: the visitor writes; check: the visitor confirms the email address; send; done; fail: it did not go out; lost: no answer, so it can be there or not. */
type Step = "write" | "check" | "send" | "done" | "fail" | "lost";

const DOORS = [
  { art: "email", name: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
  { art: "linkedin", name: "LinkedIn", text: "in/mayankmalik263", href: LINKS.linkedin },
  { art: "github", name: "GitHub", text: "mayankmalik263", href: LINKS.github },
];

/** Mayank waits at his letter box. */
const Postbox = () => (
  <svg viewBox="0 0 360 226" className="nb-ink nk-postbox" role="img" aria-label="Drawing of Mayank next to his letter box">
    <path d="M6 214C90 209 250 218 354 212M30 214q-3-12-9-16M35 214q0-14 3-21M40 214q3-11 10-14M322 213q-3-12-9-16M327 213q0-14 3-21M332 213q3-11 10-14" />
    <path className="nk-blue" d="M92 116C80 130 78 160 80 184H142C144 160 142 130 130 116Z" />
    <path d="M100 184L97 212H86M122 184L127 212H139" strokeWidth={5} />
    <g transform="translate(77 42) scale(1)"><Face /></g>
    <path d="M86 130L58 150L62 176M136 130L166 142L196 116" strokeWidth={5} />
    <g transform="translate(212 104) rotate(-12)"><path className="nb-f" d="M-22 -14H22V14H-22Z" /><path d="M-22 -14L0 4L22 -14" /></g>
    <path className="nk-blue" d="M224 128V84C224 58 262 58 262 84V128ZM243 65H300C318 65 326 74 326 90V128H262" />
    <path d="M268 128V212M284 128V212M232 88H254M232 98H248M300 65V38H318V50H300" strokeWidth={4} />
    <path d="M204 80l-9-10M222 70l-4-13M196 92l-14-3" strokeWidth={2.6} />
  </svg>
);

export default function Contact({ fonts }: { fonts: string }) {
  const root = useRef<HTMLDivElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("write");
  const [copied, setCopied] = useState("Copy");
  const copyTimer = useRef(0);
  const [time, setTime] = useState("");
  const { register, handleSubmit, reset, getValues, setFocus, formState: { errors } } = useForm<Letter>({ resolver: zodResolver(ContactFormSchema), defaultValues: { name: "", email: "", message: "" } });
  useClickLines(root);
  useScroll(root);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 10000);
    return () => window.clearInterval(id);
  }, []);

  const send = async () => {
    if (trap.current?.value) return setStep("fail"); // Only a robot fills in the hidden field.
    setStep("send");
    // The server waits 10 s for Formspree. Without any answer from the server, stop after 15 s.
    const late = new Promise<"lost">((stop) => window.setTimeout(() => stop("lost"), 15000));
    const result = await Promise.race([sendEmail(getValues()), late]).catch(() => "lost" as const);
    if (result === "done") reset();
    setStep(result);
  };
  const copy = async () => {
    // A browser can refuse the clipboard.
    const ok = await Promise.resolve().then(() => navigator.clipboard.writeText(EMAIL)).then(() => true, () => false);
    setCopied(ok ? "Copied!" : "Failed");
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied("Copy"), 2000);
  };
  const busy = step === "send" || step === "done";
  const error = (name: keyof Letter) => errors[name] && <span id={`${name}-error`} className="nk-error" role="alert">{errors[name]!.message}</span>;
  const field = (name: keyof Letter) => ({ id: name, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined, readOnly: step === "check" || busy, ...register(name) });

  return (
    <div ref={root} className={"nb nk " + fonts}>
      <Edges />
      <div className="nb-stage">
        <Menu />
        <header className="nk-head">
          <h1>Write me a letter</h1>
          <p>Email is the fastest way to reach me. The letter below works too.</p>
        </header>

        <div className="nk-desk">
          <form className={"nk-post is-" + step} noValidate onSubmit={handleSubmit(() => setStep("check"))}>
            <div className="nk-fold">
              <div className="nk-letter" inert={step === "done"}>
                <div className="nk-stamp" aria-hidden="true">
                  <svg viewBox="0 0 68 64" className="nb-ink"><Face /></svg><span>Dehradun</span>
                  <svg viewBox="0 0 120 70" className="nb-ink nk-mark"><path d="M35 4a31 31 0 1 1-.1 0ZM35 13a22 22 0 1 1-.1 0ZM70 22q12-7 24 0t24 0M72 34q12-7 24 0t24 0M70 46q12-7 24 0t24 0" /></svg>
                </div>
                <p className="nk-hi">Hi Mayank,</p>
                <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="nk-trap" />
                <p className="nk-line"><label htmlFor="name">my name is</label><input type="text" placeholder="Asha Verma" autoComplete="name" {...field("name")} />{error("name")}</p>
                <p className="nk-line is-area"><label htmlFor="message">and I write to you because</label><textarea rows={5} data-lenis-prevent placeholder="A role, a project, feedback on the site, or just hi." {...field("message")} />{error("message")}</p>
                <p className="nk-line"><label htmlFor="email">Please write back to</label><input type="email" placeholder="asha@company.com" autoComplete="email" {...field("email")} />{error("email")}</p>
              </div>
            </div>
            <div className="nk-pocket">
              <svg aria-hidden="true" viewBox="0 0 740 230" preserveAspectRatio="none"><path className="nk-paper" d="M0 0L370 96L740 0V214Q740 230 724 230H16Q0 230 0 214Z" /><path d="M8 224L300 78M732 224L440 78" /></svg>
              <div className="nk-ask" aria-live="polite">
                {step === "write" && <><button type="submit" className="nk-send">Send the letter</button><p>By sending it, you agree to the <Link href="/privacy">privacy policy</Link>.</p></>}
                {step === "check" && <><p className="nk-big">I will write back to <b>{getValues("email")}</b>. Is this correct?</p><div><button type="button" className="nk-send" autoFocus onClick={send}>Yes, send it</button><button type="button" className="nk-fix" onClick={() => (setStep("write"), window.setTimeout(() => setFocus("email")))}>Fix it</button></div></>}
                {step === "send" && <p className="nk-big">Sending your letter…</p>}
                {step === "fail" && <><p className="nk-big">The letter did not go out. Your text is still here.</p><div><button type="button" className="nk-send" onClick={(e) => handleSubmit(send)(e)}>Try again</button><a className="nk-fix" href={`mailto:${EMAIL}`}>Email me</a></div></>}
                {step === "lost" && <><p className="nk-big">No answer came back, so your letter may have arrived or not. Your text is still here.</p><div><a className="nk-send" href={`mailto:${EMAIL}`}>Email me</a><button type="button" className="nk-fix" onClick={(e) => handleSubmit(send)(e)}>Send it again</button></div></>}
                {step === "done" && <><p className="nk-big">Your letter is on its way. Thank you!</p><button type="button" className="nk-fix" onClick={() => setStep("write")}>Write another one</button></>}
              </div>
            </div>
            <span className="nk-plane" aria-hidden="true"><Drawing name="plane" /></span>
          </form>

          <aside className="nk-doors" aria-label="Other ways to reach me">
            <Postbox />
            <ul>
              {DOORS.map((d) => (
                <li key={d.name}>
                  <a href={d.href}><span><Drawing name={d.art} /></span><b>{d.name}</b><small>{d.text}</small></a>
                  {d.art === "email" && <button type="button" onClick={copy} aria-label="Copy the email address">{copied}</button>}
                </li>
              ))}
            </ul>
            <p className="nk-now">I am in Dehradun, India (GMT+5:30).{time && <> It is {time} here now.</>} I am open to internships in Summer 2027. <ResumeLink>Read my resume</ResumeLink></p>
          </aside>
        </div>

        <section className="nk-faq" aria-labelledby="faq">
          <h2 id="faq">Questions people ask</h2>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
          {faq.map((f) => <details key={f.question}><summary>{f.question}<i aria-hidden="true">+</i></summary><p>{f.answer}</p></details>)}
        </section>
        <End />
      </div>
    </div>
  );
}
