"use server";

import { ContactFormSchema, type Letter } from "./schemas";

const FORM = "https://formspree.io/f/xojrnyld";

/** Sends the letter of the Contact page to Mayank's inbox (Formspree). */
export async function sendEmail(letter: Letter): Promise<{ success: true } | { error: string }> {
  const checked = ContactFormSchema.safeParse(letter);
  if (!checked.success) return { error: "The letter is not complete." };
  const reply = await fetch(FORM, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(checked.data),
  }).catch((e) => void console.error("Formspree did not answer:", e));
  if (reply?.ok) return { success: true };
  if (reply) console.error("Formspree refused the letter:", reply.status, await reply.text());
  return { error: "The letter was not sent." };
}
