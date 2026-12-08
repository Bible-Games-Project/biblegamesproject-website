// Public settings of the rewards bot (IDs only: nothing here is secret).
// Secrets live only in Cloudflare (Pages project → Settings → Variables and secrets):
//   DISCORD_BOT_TOKEN, DISCORD_CLIENT_SECRET, OPENAI_API_KEY, PAYPAL_WEBHOOK_ID (+ KV binding SUPPORTERS).
// The bot never holds the PayPal Secret: it can not take, send or refund money.

export type Tier = "friend" | "supporter" | "patron" | "benefactor" | "pillar" | "co-creator";

/** Lowest to highest. planId must match static/assets/donate/config.js (the build checks it). */
export const TIERS: { tier: Tier; name: string; amount: number; planId: string; roleId: string; places: number | null }[] = [
  { tier: "friend", name: "Friend", amount: 3, planId: "P-3H208932KN112482BNML3O7Y", roleId: "1579780234977222730", places: null },
  { tier: "supporter", name: "Supporter", amount: 5, planId: "P-1UW53220XH923525TNML3QUY", roleId: "1579780236223057990", places: null },
  { tier: "patron", name: "Patron", amount: 10, planId: "P-9H216172RH6796105NML3SAI", roleId: "1579780237414236160", places: null },
  { tier: "benefactor", name: "Benefactor", amount: 25, planId: "P-35647527WL2229432NML3SWQ", roleId: "1579780238613684254", places: 72 },
  { tier: "pillar", name: "Pillar", amount: 50, planId: "P-45S46616TK384202WNML3TGQ", roleId: "1579780239939338341", places: 12 },
  { tier: "co-creator", name: "Co-Creator", amount: 100, planId: "P-96D63787P8581445RNML3TWA", roleId: "1579780240912154624", places: 4 },
];

/** Levels whose names go on the Wall of Honour. */
export const WALL_TIERS: Tier[] = ["benefactor", "pillar", "co-creator"];

export const DISCORD = {
  appId: "1576532437167775805",
  publicKey: "7c872431a7fdcf71c35ae25667d345e6cc65176177dcd7b57ba48c0cfb86d393",
  guildId: "1576523586905309264",
  /** Private channel where the bot tells the team about new supporters and asks about names. */
  teamChannelId: "1576540471872720906",
};

export const NAME_MAX = 40;

export const tierByPlan = (planId: string | undefined) => TIERS.find((t) => t.planId === planId);
export const tierInfo = (tier: Tier | null | undefined) => TIERS.find((t) => t.tier === tier);
export const rank = (tier: Tier | null | undefined) => TIERS.findIndex((t) => t.tier === tier);

export interface Env {
  SUPPORTERS: KVNamespace;
  DISCORD_BOT_TOKEN?: string;
  DISCORD_CLIENT_SECRET?: string;
  OPENAI_API_KEY?: string;
  PAYPAL_WEBHOOK_ID?: string;
}

// Minimal types of the Cloudflare runtime, so the code reads without extra packages.
export interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
  list(o?: { prefix?: string; cursor?: string }): Promise<{ keys: { name: string }[]; list_complete: boolean; cursor?: string }>;
}
export type Ctx = { request: Request; env: Env; waitUntil(p: Promise<unknown>): void };

export const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...extra } });

/** A PayPal subscription ID looks like I-ABC123DEF456. */
export const SUB_RE = /^I-[A-Z0-9]{10,20}$/;
