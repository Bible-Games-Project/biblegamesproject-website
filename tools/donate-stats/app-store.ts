// App Store: players (first-time downloads) and paid purchases, from App Store Connect
// Sales and Trends summary reports. Needs ASC_ISSUER_ID, ASC_KEY_ID, ASC_PRIVATE_KEY (the .p8
// file of an API key with the "Sales" role) and ASC_VENDOR_NUMBER (Payments and Financial Reports).
// Yearly reports for past years, monthly for this year, daily for this month.
import { gunzipSync } from "node:zlib";
import { decodeText, http, jwt, num, parseTable } from "./lib";

// First-time downloads (re-downloads 3/3F/3T/F3 and updates 7/7F/7T/F7 are left out).
const FIRST = new Set(["1", "1F", "1T", "F1", "1E", "1EP", "1EU"]);

export async function appStore(env: Record<string, string | undefined>, firstYear: number) {
  let token = "", tokenAt = 0;
  const auth = () => {
    const now = Math.floor(Date.now() / 1000);
    if (now - tokenAt > 600) {
      token = jwt("ES256", { kid: env.ASC_KEY_ID }, { iss: env.ASC_ISSUER_ID, iat: now, exp: now + 1100, aud: "appstoreconnect-v1" }, env.ASC_PRIVATE_KEY!);
      tokenAt = now;
    }
    return token;
  };

  /** Rows of one report, [] when Apple has no sales for it, null when it is not available. */
  async function report(frequency: "YEARLY" | "MONTHLY" | "DAILY", reportDate: string) {
    const q = new URLSearchParams({
      "filter[frequency]": frequency, "filter[reportDate]": reportDate, "filter[reportSubType]": "SUMMARY",
      "filter[reportType]": "SALES", "filter[vendorNumber]": env.ASC_VENDOR_NUMBER!, "filter[version]": "1_0",
    });
    let res: Response;
    try {
      res = await http(`https://api.appstoreconnect.apple.com/v1/salesReports?${q}`,
        { headers: { Authorization: `Bearer ${auth()}`, Accept: "application/a-gzip" } }, `App Store sales report ${frequency} ${reportDate}`);
    } catch (e) {
      // 410: older than Apple keeps it (daily 365 days, monthly/yearly 5 years). Treat it as not available, so a
      // missing yearly report falls back to the monthly ones instead of failing the whole run (2026-12-09 run).
      if (/HTTP 410/.test(String(e))) { console.log(`App Store: ${frequency} ${reportDate} no longer available (410)`); return null; }
      throw e;
    }
    if (res.status === 404) return null;
    let buf = new Uint8Array(await res.arrayBuffer());
    if (buf[0] === 0x1f && buf[1] === 0x8b) buf = new Uint8Array(gunzipSync(buf));
    return parseTable(decodeText(buf), "\t");
  }

  let players = 0, purchases = 0;
  const add = (rows: Record<string, string>[]) => {
    for (const r of rows) {
      const units = num(r["Units"]);
      if (FIRST.has(r["Product Type Identifier"])) players += units;
      if (num(r["Customer Price"]) !== 0) purchases += units; // refunds have negative units
    }
  };
  const pad = (n: number) => String(n).padStart(2, "0");
  const daysOf = (y: number, m: number, until: Date) => {
    const out: string[] = [];
    for (let d = new Date(Date.UTC(y, m - 1, 1)); d < until && d.getUTCMonth() === m - 1; d.setUTCDate(d.getUTCDate() + 1)) out.push(d.toISOString().slice(0, 10));
    return out;
  };
  const now = new Date();
  const year = now.getUTCFullYear(), month = now.getUTCMonth() + 1;
  const todayStart = new Date(Date.UTC(year, month - 1, now.getUTCDate()));

  async function addMonth(y: number, m: number) {
    const rows = await report("MONTHLY", `${y}-${pad(m)}`);
    if (rows) return add(rows);
    // Not published yet (the first days of the next month): add up its daily reports.
    if ((year - y) * 12 + (month - m) <= 2) for (const d of daysOf(y, m, todayStart)) add((await report("DAILY", d)) ?? []);
  }

  for (let y = firstYear; y < year; y++) {
    const rows = await report("YEARLY", String(y));
    if (rows) add(rows);
    else for (let m = 1; m <= 12; m++) await addMonth(y, m);
  }
  for (let m = 1; m < month; m++) await addMonth(year, m);
  for (const d of daysOf(year, month, todayStart)) add((await report("DAILY", d)) ?? []);

  return { players: Math.round(players), purchases: Math.round(purchases) };
}
