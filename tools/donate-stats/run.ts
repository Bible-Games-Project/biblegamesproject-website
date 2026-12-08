// Daily job: reads each platform's official figures and writes static/data/stats.json, which
// the donate page shows. Run by .github/workflows/donate-stats.yml; keys come from GitHub
// secrets and never go into a file. A platform without keys is "not-configured"; one that
// fails keeps its last verified figures with status "error" and the reason in "lastError".
// Usage: bun tools/donate-stats/run.ts
import fs from "node:fs";
import path from "node:path";
import { paypal } from "./paypal";
import { steamSales } from "./steam";
import { googlePlay } from "./google-play";
import { appStore } from "./app-store";

const ROOT = path.join(import.meta.dir, "..", "..");
const OUT = path.join(ROOT, "static", "data", "stats.json");
const read = (f: string) => JSON.parse(fs.readFileSync(f, "utf8"));
const config = read(path.join(import.meta.dir, "config.json"));
const manual = read(path.join(import.meta.dir, "manual.json"));
const env = process.env;
const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");

const prev = fs.existsSync(OUT) ? read(OUT) : { platforms: {} };
const SECRETS = Object.entries(env).filter(([k, v]) => /^(PAYPAL|STEAM|GOOGLE|ASC)_/.test(k) && v && v.length > 5).map(([, v]) => v!);
const clean = (msg: string) => SECRETS.reduce((m, s) => m.split(s).join("***"), msg).slice(0, 300);

type Figures = Record<string, number | null>;
const platforms: Record<string, any> = {};
let anyOk = false;

async function platform(id: string, name: string, fields: string[], configured: boolean, read: () => Promise<Figures>) {
  const old = prev.platforms?.[id] ?? {};
  const empty = Object.fromEntries(fields.map((f) => [f, null]));
  if (!configured) {
    // Run by hand (to apply manual.json) without the keys: keep what the daily job verified.
    if (!env.GITHUB_ACTIONS && old.status && old.status !== "not-configured") { platforms[id] = old; return; }
    platforms[id] = { name, status: "not-configured", verifiedAt: null, ...empty };
    return;
  }
  try {
    const figures = await read();
    platforms[id] = { name, status: "ok", verifiedAt: now, ...empty, ...figures };
    anyOk = true;
    console.log(`${name}: ok`, figures);
  } catch (e) {
    const lastError = clean(String((e as Error)?.message ?? e));
    platforms[id] = { name, ...empty, ...Object.fromEntries(fields.map((f) => [f, old[f] ?? null])), verifiedAt: old.verifiedAt ?? null, status: "error", lastError, failedAt: now };
    console.error(`${name}: ERROR ${lastError}`);
  }
}

await platform("paypal", "PayPal", ["supporters", "contributions", "monthlySupporters", "monthlyAmount"],
  !!(env.PAYPAL_CLIENT_ID && env.PAYPAL_SECRET), () => paypal(env, config.paypalStartDate));

await platform("googlePlay", "Google Play", ["players", "purchases"],
  !!(env.GOOGLE_PLAY_SERVICE_ACCOUNT && env.GOOGLE_PLAY_BUCKET), () => googlePlay(env.GOOGLE_PLAY_SERVICE_ACCOUNT!, env.GOOGLE_PLAY_BUCKET!, config.googlePlayExclude ?? []));

await platform("appStore", "App Store", ["players", "purchases"],
  !!(env.ASC_ISSUER_ID && env.ASC_KEY_ID && env.ASC_PRIVATE_KEY && env.ASC_VENDOR_NUMBER), () => appStore(env, config.appStoreFirstYear));

await platform("steam", "Steam", ["purchases"], !!env.STEAM_FINANCIAL_API_KEY, () => steamSales(env.STEAM_FINANCIAL_API_KEY!));

// Steam players: "Lifetime unique users" typed in manual.json (no API returns them).
{
  const users = Object.values<number | null>(manual.steam.lifetimeUniqueUsers).filter((n): n is number => typeof n === "number");
  const s = platforms.steam;
  s.players = users.length ? users.reduce((a, b) => a + b, 0) : null;
  s.playersAsOf = users.length ? manual.steam.playersAsOf : null;
  s.playersStaleAfterDays = 45;
  // Steam purchases typed by hand while the Financial API key is not set.
  const units = Object.values<number | null>(manual.steam.purchases?.units ?? {}).filter((n): n is number => typeof n === "number");
  if (!env.STEAM_FINANCIAL_API_KEY && units.length) {
    s.purchases = units.reduce((a, b) => a + b, 0);
    s.purchasesAsOf = manual.steam.purchases.asOf;
    s.purchasesStaleAfterDays = 45;
  }
  if (s.status === "not-configured" && (s.players != null || s.purchases != null)) s.status = "manual";
}

// Patreon: typed in manual.json.
{
  const p = manual.patreon;
  const fields = ["supporters", "contributions", "monthlySupporters", "monthlyAmount"];
  const has = fields.some((f) => typeof p[f] === "number");
  platforms.patreon = {
    name: "Patreon", status: has ? "manual" : "not-configured", verifiedAt: has ? p.asOf : null,
    staleAfterDays: 3650, ...Object.fromEntries(fields.map((f) => [f, typeof p[f] === "number" ? p[f] : null])),
  };
}

const out = {
  _readme: "Written once a day by tools/donate-stats/run.ts (see docs/donate/STATS.md). Per platform: its figures and when they were last verified. null = not verified, so the page leaves it out. Never put estimated numbers here.",
  // Without any API run, the newest date of the figures typed by hand.
  updatedAt: anyOk ? now : ([prev.updatedAt, manual.steam.playersAsOf, manual.steam.purchases?.asOf, manual.patreon.asOf].filter(Boolean).sort().pop() ?? null),
  currency: "EUR",
  platforms,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log("Wrote", path.relative(ROOT, OUT));
