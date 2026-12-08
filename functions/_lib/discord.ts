// Discord: level roles, messages to the team channel, and checking that interactions come from Discord.
import { DISCORD, type Env, TIERS, rank } from "./config";
import { type Sub, allSubs, isCurrent } from "./store";

const API = "https://discord.com/api/v10";

export async function discord(env: Env, method: string, path: string, body?: unknown): Promise<Response> {
  if (!env.DISCORD_BOT_TOKEN) throw new Error("DISCORD_BOT_TOKEN is missing");
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(API + path, {
      method,
      headers: { Authorization: "Bot " + env.DISCORD_BOT_TOKEN, "Content-Type": "application/json", "X-Audit-Log-Reason": "Monthly support (website rewards bot)" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status !== 429) return res;
    const wait = Number((await res.json().catch(() => ({})) as { retry_after?: number }).retry_after ?? 1);
    await new Promise((r) => setTimeout(r, Math.min(wait, 5) * 1000));
  }
  throw new Error("Discord rate limit");
}

/** Gives a Discord member the role of their highest current level and removes the other level roles. */
export async function syncRoles(env: Env, discordId: string, subs?: Sub[]) {
  const mine = (subs ?? (await allSubs(env))).filter((s) => s.discordId === discordId && isCurrent(s));
  const best = mine.sort((a, b) => rank(b.tier) - rank(a.tier))[0];
  const want = best ? TIERS.find((t) => t.tier === best.tier)?.roleId : undefined;
  const res = await discord(env, "GET", `/guilds/${DISCORD.guildId}/members/${discordId}`);
  if (res.status === 404) return; // not on the server (yet): the role is given when they link again
  if (!res.ok) throw new Error(`Discord member ${res.status}`);
  const member = (await res.json()) as { roles: string[] };
  for (const t of TIERS) {
    const has = member.roles.includes(t.roleId);
    if (t.roleId === want && !has) await discord(env, "PUT", `/guilds/${DISCORD.guildId}/members/${discordId}/roles/${t.roleId}`);
    if (t.roleId !== want && has) await discord(env, "DELETE", `/guilds/${DISCORD.guildId}/members/${discordId}/roles/${t.roleId}`);
  }
}

/** Message in the team's private channel. Never fails the caller. */
export async function tellTeam(env: Env, content: string, components?: unknown[]) {
  try {
    await discord(env, "POST", `/channels/${DISCORD.teamChannelId}/messages`, { content, components, allowed_mentions: { parse: [] } });
  } catch (e) {
    console.error("tellTeam", e);
  }
}

const hex = (s: string) => new Uint8Array(s.match(/../g)!.map((b) => parseInt(b, 16)));

/** Discord signs every interaction with the app's public key (Ed25519). */
export async function verifyInteraction(request: Request, body: string): Promise<boolean> {
  const sig = request.headers.get("X-Signature-Ed25519");
  const ts = request.headers.get("X-Signature-Timestamp");
  if (!sig || !ts || !/^[0-9a-f]{128}$/.test(sig)) return false;
  const key = await crypto.subtle.importKey("raw", hex(DISCORD.publicKey), { name: "Ed25519" }, false, ["verify"]);
  return crypto.subtle.verify("Ed25519", key, hex(sig), new TextEncoder().encode(ts + body));
}
