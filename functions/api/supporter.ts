// The supporter's own form (after subscribing, or later on /supporter with their PayPal subscription ID):
// GET  /api/supporter?sub=I-…   → what we have (level, name, Discord linked…)
// POST /api/supporter {sub, name, wall} → saves the name for the games and the Wall of Honour choice.
import { type Ctx, NAME_MAX, SUB_RE, json } from "../_lib/config";
import { reviewName } from "../_lib/review";
import { describe, getSub, publish, putSub } from "../_lib/store";

const noStore = { "Cache-Control": "no-store" };

export async function onRequestGet({ request, env }: Ctx) {
  const sub = new URL(request.url).searchParams.get("sub")?.trim().toUpperCase() ?? "";
  if (!SUB_RE.test(sub)) return json({ error: "bad-id" }, 400, noStore);
  const s = await getSub(env, sub);
  return json(s ? describe(s) : { found: false }, 200, noStore);
}

export async function onRequestPost({ request, env, waitUntil }: Ctx) {
  let input: { sub?: string; name?: string; wall?: boolean };
  try { input = await request.json(); } catch { return json({ error: "bad-request" }, 400, noStore); }
  const sub = String(input.sub ?? "").trim().toUpperCase();
  if (!SUB_RE.test(sub)) return json({ error: "bad-id" }, 400, noStore);
  const name = String(input.name ?? "").normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\s+/g, " ").trim();
  if ([...name].length > NAME_MAX) return json({ error: "too-long" }, 400, noStore);

  // Only subscriptions PayPal has confirmed (its message arrives a few seconds after paying:
  // the page tries again meanwhile).
  const s = await getSub(env, sub);
  if (!s?.since) return json({ found: false }, 404, noStore);
  if (name !== (s.name ?? "")) {
    s.name = name || null;
    s.nameStatus = name ? "pending" : "none";
  }
  s.wall = !!input.wall && !!name && describe(s).canWall;
  await putSub(env, s);
  waitUntil((async () => { await reviewName(env, s); await publish(env); })());
  return json(describe(s), 200, noStore);
}
