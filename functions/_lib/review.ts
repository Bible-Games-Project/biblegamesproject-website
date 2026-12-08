// Name review: an AI check first; anything it is not sure about goes to the team on Discord
// with Approve / Reject buttons. Nothing is rejected without a person deciding.
import { type Env, tierInfo } from "./config";
import { tellTeam } from "./discord";
import { type Sub, publish, putSub } from "./store";

const PROMPT = `You check display names that monthly supporters of a small Christian video game studio (Bible games for all ages) want shown in game credits, on in-game items and on a website "Wall of Honour".
Answer only with JSON: {"verdict":"ok"|"doubtful","reason":"<short reason in Spanish>"}.
"ok": a normal personal name, nickname, family name or church/group name that is respectful and fits a family game.
"doubtful": anything offensive, sexual, violent, hateful, mocking God, Jesus or the faith, political or commercial (brands, URLs, ads, social handles), contact details, impersonating God, Jesus, a saint or a famous person, gibberish, or anything you are not sure about.`;

export async function aiCheck(env: Env, name: string): Promise<{ ok: boolean; reason: string }> {
  if (!env.OPENAI_API_KEY) return { ok: false, reason: "Sin revisión automática (falta la clave de OpenAI)" };
  try {
    const auth = { Authorization: "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" };
    const mod = await fetch("https://api.openai.com/v1/moderations", { method: "POST", headers: auth, body: JSON.stringify({ model: "omni-moderation-latest", input: name }) });
    if (mod.ok && ((await mod.json()) as { results: { flagged: boolean }[] }).results[0]?.flagged) return { ok: false, reason: "Marcado por el filtro de contenido" };
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: auth,
      body: JSON.stringify({
        model: "gpt-5.4-mini",
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: PROMPT }, { role: "user", content: JSON.stringify({ name }) }],
      }),
    });
    if (!res.ok) return { ok: false, reason: `La revisión automática falló (${res.status})` };
    const out = JSON.parse(((await res.json()) as { choices: { message: { content: string } }[] }).choices[0].message.content);
    return { ok: out.verdict === "ok", reason: String(out.reason ?? "") };
  } catch (e) {
    return { ok: false, reason: "La revisión automática falló" };
  }
}

/** Reviews the name of a confirmed subscription and publishes it, or asks the team. */
export async function reviewName(env: Env, s: Sub) {
  if (!s.name || !s.since || s.nameStatus !== "pending") return;
  const check = await aiCheck(env, s.name);
  if (check.ok) {
    s.nameStatus = "approved";
    await putSub(env, s);
    await publish(env);
    return;
  }
  const level = tierInfo(s.tier)?.name ?? "?";
  await tellTeam(env,
    `🔎 **Nombre para revisar** (${level}${s.wall ? ", también en el Mur d'Honor" : ""}):\n> ${s.name.replace(/[*_`~|>]/g, "\\$&")}\nMotivo: ${check.reason || "no está claro"}\n¿Lo aceptamos?`,
    [{ type: 1, components: [
      { type: 2, style: 3, label: "Aceptar", custom_id: `name:approve:${s.id}:${hash(s.name)}` },
      { type: 2, style: 4, label: "Rechazar", custom_id: `name:reject:${s.id}:${hash(s.name)}` },
    ] }]);
}

/** Short fingerprint of a name, so an old button never approves a name that was changed afterwards. */
export function hash(s: string): string {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return (h >>> 0).toString(36);
}
