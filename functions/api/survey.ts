// Optional questions on /rewards (owner, 2026-12-10): "How did you find us?" and "What moved you to help us?".
// POST /api/survey {sub, found, why}. Only confirmed subscriptions, once each. The answers go to the team's
// #team channel with the level only (no name, no subscription ID) and are not stored.
import { type Ctx, SUB_RE, json, tierInfo } from "../_lib/config";
import { tellTeam } from "../_lib/discord";
import { getSub, putSub } from "../_lib/store";
import donate from "../../content/en/donate";

const noStore = { "Cache-Control": "no-store" };
const OPTIONS: readonly string[] = donate.supporter.surveyFoundOptions;
const clean = (v: unknown, max: number) =>
  String(v ?? "").normalize("NFC").replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, max);

export async function onRequestPost({ request, env, waitUntil }: Ctx) {
  let input: { sub?: string; found?: string; why?: string };
  try { input = await request.json(); } catch { return json({ error: "bad-request" }, 400, noStore); }
  const sub = String(input.sub ?? "").trim().toUpperCase();
  if (!SUB_RE.test(sub)) return json({ error: "bad-id" }, 400, noStore);
  const found = OPTIONS.includes(String(input.found)) ? String(input.found) : "";
  const why = clean(input.why, 1000);
  if (!found && !why) return json({ error: "empty" }, 400, noStore);

  const s = await getSub(env, sub);
  if (!s?.since) return json({ found: false }, 404, noStore);
  if (s.surveyed) return json({ ok: true }, 200, noStore);
  s.surveyed = true;
  await putSub(env, s);

  const level = tierInfo(s.tier)?.name ?? "a supporter";
  const quote = why ? "\n" + why.split("\n").map((l) => "> " + l).join("\n") : "";
  waitUntil(tellTeam(env, `📝 A ${level} answered the optional questions.\nHow they found us: **${found || "(no answer)"}**${why ? "\nWhat moved them to help us:" + quote : ""}`.slice(0, 1990)));
  return json({ ok: true }, 200, noStore);
}
