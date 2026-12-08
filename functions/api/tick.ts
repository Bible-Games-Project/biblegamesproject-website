// Daily check (called by the donate-stats GitHub Action): removes the Discord role of people whose
// paid month after cancelling has ended, and refreshes the public lists. Safe to call by anyone:
// it only applies what is already due.
import { type Ctx, json } from "../_lib/config";
import { syncRoles } from "../_lib/discord";
import { allSubs, publish } from "../_lib/store";

export async function onRequestPost({ env }: Ctx) {
  const last = Number((await env.SUPPORTERS.get("tick:last")) ?? 0);
  if (Date.now() - last < 60 * 60 * 1000) return json({ ok: true, skipped: "ran less than an hour ago" });
  await env.SUPPORTERS.put("tick:last", String(Date.now()));
  const subs = await allSubs(env);
  const ids = [...new Set(subs.map((s) => s.discordId).filter(Boolean))] as string[];
  for (const id of ids) await syncRoles(env, id, subs).catch((e) => console.error("tick roles", id, e));
  await publish(env);
  return json({ ok: true, members: ids.length });
}
