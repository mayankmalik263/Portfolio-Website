// The gate of the two guide routes: only this site may call them, and not too often.

export const fromHere = (request: Request) => {
  const from = request.headers.get("origin");
  return !!from && from.replace(/^https?:\/\//, "") === request.headers.get("host");
};
export const visitor = (request: Request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";

// ponytail: the limits live in the memory of one server. Use a shared store if strangers start to use up the key.
const seen = new Map<string, number[]>();
export function tooMany(who: string, minute: number, hour: number) {
  const now = Date.now();
  const list = (seen.get(who) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= hour || list.filter((t) => now - t < 60_000).length >= minute) return true;
  if (seen.size > 5000) seen.clear();
  seen.set(who, [...list, now]);
  return false;
}
