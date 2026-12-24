"use server";

import { ContactFormSchema, type Letter } from "./schemas";

const FORM = "https://formspree.io/f/xojrnyld";

/** Sends the letter of the Contact page to Mayank's inbox (Formspree). `lost`: no answer came back, so the letter can be there or not. */
export async function sendEmail(letter: Letter): Promise<"done" | "fail" | "lost"> {
  const checked = ContactFormSchema.safeParse(letter);
  if (!checked.success) return "fail";
  const reply = await fetch(FORM, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(checked.data),
    signal: AbortSignal.timeout(10_000),
  }).catch((e) => void console.error("Formspree did not answer:", e));
  if (!reply) return "lost";
  if (reply.ok) return "done";
  console.error("Formspree refused the letter:", reply.status, await reply.text().catch(() => ""));
  return "fail";
}
