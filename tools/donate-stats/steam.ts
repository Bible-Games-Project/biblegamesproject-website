// Steam: copies sold (net of refunds), from the Steamworks Partner Financials API.
// Needs STEAM_FINANCIAL_API_KEY (Steamworks → Users & Permissions → Manage Groups → a group
// with the "Financial API" key; it can only read sales data).
// Steam has changed dates since the last run; the units of each date are kept in
// tools/donate-stats/state/steam.json so only changed dates are read again.
// "Lifetime unique users" (players) have no API: they come from manual.json.
import fs from "node:fs";
import path from "node:path";
import { json, num } from "./lib";

const API = "https://partner.steam-api.com/IPartnerFinancialsService";
const STATE = path.join(import.meta.dir, "state", "steam.json");

interface State { highwatermark: string; units: Record<string, number> }

export async function steamSales(key: string) {
  const state: State = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : { highwatermark: "0", units: {} };
  const changed = await json<{ response: { dates?: string[]; result_highwatermark: string } }>(
    `${API}/GetChangedDatesForPartner/v001/?key=${encodeURIComponent(key)}&highwatermark=${state.highwatermark}`, {}, "Steam changed dates");

  for (const date of changed.response.dates ?? []) {
    let units = 0;
    for (let mark = "0"; ;) {
      const r = await json<{ response: { results?: any[]; max_id: string } }>(
        `${API}/GetDetailedSales/v001/?key=${encodeURIComponent(key)}&date=${encodeURIComponent(date)}&highwatermark_id=${mark}`, {}, "Steam sales");
      for (const row of r.response.results ?? []) {
        // Paid copies only: free licences have no sales amount.
        if (num(row.gross_sales_usd) !== 0 || num(row.net_sales_usd) !== 0) units += num(row.net_units_sold);
      }
      if (!r.response.max_id || r.response.max_id === mark) break;
      mark = r.response.max_id;
    }
    state.units[date] = units;
  }
  state.highwatermark = changed.response.result_highwatermark ?? state.highwatermark;
  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify(state, null, 1) + "\n");
  return { purchases: Object.values(state.units).reduce((s, n) => s + n, 0) };
}
