// Supporter records in Cloudflare KV, one per PayPal subscription ("sub:I-…").
// No email or payment details are kept: only the level, dates, the chosen name and the Discord link.
import { type Env, type Tier, TIERS, WALL_TIERS, rank, tierInfo } from "./config";

export interface Sub {
  id: string;
  tier: Tier | null;
  /** PayPal status: ACTIVE, SUSPENDED, CANCELLED, EXPIRED… ("UNKNOWN" until PayPal tells us). */
  status: string;
  /** First day the subscription was active (null: never confirmed by PayPal). */
  since: string | null;
  /** Rewards end at this moment (end of the last paid month after a cancellation). */
  until: string | null;
  lastPaidAt: string | null;
  name: string | null;
  nameStatus: "approved" | "pending" | "none";
  /** The person agreed to have their name on the Wall of Honour. */
  wall: boolean;
  /** Highest level ever held (for the wall: Benefactor and up). */
  topTier: Tier | null;
  discordId: string | null;
  /** Answered the optional questions on /supporter (the answers go to #team only, they are not kept here). */
  surveyed: boolean;
  /** Time of the last PayPal event applied (older events arriving late are ignored). */
  lastEventAt: string | null;
  updatedAt: string;
}

export const now = () => new Date().toISOString();

export function blank(id: string): Sub {
  return { id, tier: null, status: "UNKNOWN", since: null, until: null, lastPaidAt: null, name: null, nameStatus: "none", wall: false, topTier: null, discordId: null, surveyed: false, lastEventAt: null, updatedAt: now() };
}

export async function getSub(env: Env, id: string): Promise<Sub | null> {
  const raw = await env.SUPPORTERS.get("sub:" + id);
  return raw ? { ...blank(id), ...JSON.parse(raw) } : null;
}

export async function putSub(env: Env, s: Sub) {
  s.updatedAt = now();
  await env.SUPPORTERS.put("sub:" + s.id, JSON.stringify(s));
}

export async function allSubs(env: Env): Promise<Sub[]> {
  const out: Sub[] = [];
  let cursor: string | undefined;
  do {
    const page = await env.SUPPORTERS.list({ prefix: "sub:", cursor });
    for (const k of page.keys) {
      const s = await getSub(env, k.name.slice(4));
      if (s) out.push(s);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return out;
}

/** Rewards are on while PayPal says ACTIVE, and after a cancellation until the paid month ends. */
export function isCurrent(s: Sub, at = Date.now()): boolean {
  if (!s.since || !s.tier) return false;
  if (s.status === "ACTIVE") return true;
  return !!s.until && Date.parse(s.until) > at;
}

const day = (iso: string | null) => (iso ? iso.slice(0, 10) : null);

/**
 * Rebuilds the public lists after any change:
 * - supporters: every approved name, for the games (credits, items, loading screens, NPCs…).
 *   Names stay in the list after the support ends ("until"), so a game can keep the names it already had.
 * - wall: names that agreed to the Wall of Honour (Benefactor and up at some point).
 * - places: how many limited places are taken.
 */
export async function publish(env: Env) {
  const subs = await allSubs(env);
  const byName = new Map<string, { name: string; tier: Tier; current: boolean; since: string; until: string | null }>();
  for (const s of subs) {
    if (!s.since || !s.tier || s.nameStatus !== "approved" || !s.name) continue;
    const cur = isCurrent(s);
    const entry = { name: s.name, tier: s.tier, current: cur, since: day(s.since)!, until: cur ? null : day(s.until ?? s.updatedAt) };
    const key = s.name.toLowerCase();
    const old = byName.get(key);
    // Same name twice (for example after changing level): keep the current one, then the highest level.
    if (!old || (cur && !old.current) || (cur === old.current && rank(s.tier) > rank(old.tier))) {
      byName.set(key, { ...entry, since: old && old.since < entry.since ? old.since : entry.since });
    }
  }
  const supporters = [...byName.values()].sort((a, b) => rank(b.tier) - rank(a.tier) || a.since.localeCompare(b.since));

  const wall = subs
    .filter((s) => s.wall && s.name && s.nameStatus === "approved" && s.topTier && WALL_TIERS.includes(s.topTier))
    .map((s) => ({ name: s.name!, tier: isCurrent(s) && s.tier && WALL_TIERS.includes(s.tier) ? s.tier : null, since: s.since ?? "" }))
    .sort((a, b) => a.since.localeCompare(b.since))
    .map(({ name, tier }) => ({ name, tier }));

  const places: Record<string, { limit: number; taken: number }> = {};
  for (const t of TIERS) if (t.places) places[t.tier] = { limit: t.places, taken: subs.filter((s) => s.tier === t.tier && isCurrent(s)).length };

  const updatedAt = now();
  await env.SUPPORTERS.put("public:supporters", JSON.stringify({
    _readme: "Monthly supporters of Bible Games Project who chose a name for our games. tier: their level; current: still supporting today; since/until: dates (YYYY-MM-DD). Names already in a game stay there after 'until'.",
    updatedAt,
    levels: TIERS.map((t) => ({ tier: t.tier, name: t.name })),
    supporters,
  }));
  await env.SUPPORTERS.put("public:wall", JSON.stringify({ updatedAt, people: wall }));
  await env.SUPPORTERS.put("public:places", JSON.stringify({ updatedAt, places }));
}

export function describe(s: Sub) {
  const t = tierInfo(s.tier);
  return {
    found: !!s.since,
    level: t?.name ?? null,
    current: isCurrent(s),
    until: isCurrent(s) && s.status !== "ACTIVE" ? s.until : null,
    name: s.name,
    nameStatus: s.nameStatus,
    wall: s.wall,
    canWall: !!s.topTier && WALL_TIERS.includes(s.topTier),
    discord: !!s.discordId,
    surveyed: s.surveyed,
  };
}
