import { PROJECTS } from "@/data/project-names";
import { fromHere, tooMany, visitor } from "@/lib/gate";

// The ear of the guide: a short recording comes in, and Whisper on Groq turns it into text. Nothing is saved here.
export const maxDuration = 20;

const URL_ = (process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1").replace(/\/$/, "");
const MODEL = process.env.GROQ_MODEL || "whisper-large-v3-turbo";
const MOST = 1_000_000; // 15 seconds of speech are far smaller.
// Whisper writes names in this way when it hears them.
const NAMES = `Mayank Malik's portfolio: ${Object.values(PROJECTS).map((p) => p.name).join(", ")}, KASA Traders, Launch7, Newcycl, UPES IET, resume, GitHub, LinkedIn.`;

const fail = (error: "busy" | "down" | "bad", status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!fromHere(request)) return fail("bad", 403);
  const kind = request.headers.get("content-type")?.match(/^audio\/(webm|mp4)\b/)?.[1];
  if (!kind || Number(request.headers.get("content-length")) > MOST) return fail("bad", 400);
  if (tooMany(visitor(request), 6, 30) || tooMany("everyone", 10, 100)) return fail("busy", 429);
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) return fail("down", 503);

  try {
    const sound = await request.arrayBuffer();
    if (!sound.byteLength || sound.byteLength > MOST) return fail("bad", 400);
    const form = new FormData();
    form.set("file", new Blob([sound], { type: `audio/${kind}` }), `voice.${kind}`);
    form.set("model", MODEL);
    form.set("prompt", NAMES);
    form.set("temperature", "0");
    const answer = await fetch(`${URL_}/audio/transcriptions`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}` },
      body: form,
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(12_000)]),
    });
    if (answer.status === 429) return fail("busy", 429);
    if (!answer.ok) throw new Error(String(answer.status));
    return Response.json({ text: String((await answer.json()).text ?? "").replace(/\s+/g, " ").trim().slice(0, 400) });
  } catch (e) {
    if (!request.signal.aborted) console.error("guide voice:", (e as Error).name, (e as Error).message.slice(0, 80));
    return fail("down", 502);
  }
}
