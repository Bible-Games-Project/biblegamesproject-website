// PayPal: donors, money received and monthly supporters, from the Transaction Search API.
// Needs PAYPAL_CLIENT_ID and PAYPAL_SECRET of a Live REST app with "Transaction search" on.
// Recomputed from scratch on every run (PayPal keeps 3 years of history).
import { json, num, toEur } from "./lib";

const API = "https://api-m.paypal.com";
// Money received as a gift or for monthly support: subscription payment, PayPal Checkout,
// mobile payment, donation. See docs/donate/STATS.md.
const INCOME = new Set(["T0002", "T0006", "T0011", "T0013"]);
const HOLDS = new Set(["T1110", "T1111"]);
const DAY = 86_400_000;

interface Txn {
  transaction_info: {
    transaction_id: string; transaction_event_code: string; transaction_initiation_date: string;
    transaction_status: string; paypal_reference_id?: string;
    transaction_amount?: { currency_code: string; value: string }; fee_amount?: { currency_code: string; value: string };
  };
  payer_info?: { account_id?: string; email_address?: string };
}

export async function paypal(env: Record<string, string | undefined>, startDate: string) {
  const auth = await json<{ access_token: string }>(`${API}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_SECRET}`).toString("base64"), "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  }, "PayPal login");
  const headers = { Authorization: `Bearer ${auth.access_token}` };

  const all: Txn[] = [];
  const end = Date.now();
  const earliest = Math.max(new Date(startDate).getTime(), end - 3 * 365 * DAY + DAY);
  for (let from = earliest; from < end; from += 31 * DAY) {
    const to = Math.min(from + 31 * DAY - 1000, end);
    for (let page = 1, pages = 1; page <= pages; page++) {
      const q = new URLSearchParams({
        start_date: new Date(from).toISOString().replace(/\.\d+Z$/, "Z"),
        end_date: new Date(to).toISOString().replace(/\.\d+Z$/, "Z"),
        fields: "transaction_info,payer_info", page_size: "500", page: String(page),
      });
      const r = await json<{ transaction_details: Txn[]; total_pages: number }>(`${API}/v1/reporting/transactions?${q}`, { headers }, "PayPal transactions");
      all.push(...(r.transaction_details ?? []));
      pages = r.total_pages || 1;
    }
  }

  const eur = async (m: { currency_code: string; value: string } | undefined, date: string) =>
    m ? toEur(num(m.value), m.currency_code, date.slice(0, 10)) : 0;

  // Gifts received.
  const gifts = new Map<string, { payer: string; gross: number; net: number; refunded: number; code: string; date: string }>();
  for (const t of all) {
    const i = t.transaction_info;
    if (!INCOME.has(i.transaction_event_code) || i.transaction_status !== "S" || num(i.transaction_amount?.value) <= 0) continue;
    if (gifts.has(i.transaction_id)) continue;
    const gross = await eur(i.transaction_amount, i.transaction_initiation_date);
    const fee = await eur(i.fee_amount, i.transaction_initiation_date);
    const payer = t.payer_info?.account_id || t.payer_info?.email_address || i.transaction_id;
    gifts.set(i.transaction_id, { payer, gross, net: gross + fee, refunded: 0, code: i.transaction_event_code, date: i.transaction_initiation_date });
  }
  // Refunds, reversals and chargebacks linked to a gift.
  const seen = new Set<string>();
  for (const t of all) {
    const i = t.transaction_info;
    const gift = i.paypal_reference_id ? gifts.get(i.paypal_reference_id) : undefined;
    if (!gift || HOLDS.has(i.transaction_event_code) || seen.has(i.transaction_id)) continue;
    const amount = await eur(i.transaction_amount, i.transaction_initiation_date);
    if (amount >= 0) continue;
    seen.add(i.transaction_id);
    const fee = await eur(i.fee_amount, i.transaction_initiation_date);
    gift.net += amount + fee;
    gift.refunded += -amount;
  }

  const kept = [...gifts.values()].filter((g) => g.refunded < g.gross - 0.005);
  const supporters = new Set(kept.map((g) => g.payer)).size;
  const contributions = Math.floor([...gifts.values()].reduce((s, g) => s + g.net, 0));

  // Monthly supporters: payers with a subscription payment in the last 35 days; their latest amount.
  const latest = new Map<string, { date: string; gross: number }>();
  for (const g of kept) {
    if (g.code !== "T0002" || end - new Date(g.date).getTime() > 35 * DAY) continue;
    const prev = latest.get(g.payer);
    if (!prev || g.date > prev.date) latest.set(g.payer, { date: g.date, gross: g.gross });
  }
  const monthlyAmount = Math.floor([...latest.values()].reduce((s, g) => s + g.gross, 0));

  return { supporters, contributions, monthlySupporters: latest.size, monthlyAmount };
}
