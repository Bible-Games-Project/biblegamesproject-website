// Google Play: players (first installs per device) and paid purchases, from the monthly
// reports Google puts in the developer account's Cloud Storage bucket.
// Needs GOOGLE_PLAY_SERVICE_ACCOUNT (the JSON key of a service account invited in Play Console
// with "View app information" and "View financial data") and GOOGLE_PLAY_BUCKET
// (Play Console → Download reports → "Copy Cloud Storage URI", e.g. pubsite_prod_rev_0123…).
import { decodeText, http, json, jwt, num, parseTable, unzip } from "./lib";

export async function googlePlay(serviceAccount: string, bucketUri: string, exclude: string[] = []) {
  const sa = JSON.parse(serviceAccount);
  const now = Math.floor(Date.now() / 1000);
  const assertion = jwt("RS256", {}, {
    iss: sa.client_email, scope: "https://www.googleapis.com/auth/devstorage.read_only",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  }, sa.private_key);
  const token = await json<{ access_token: string }>("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  }, "Google login");
  const headers = { Authorization: `Bearer ${token.access_token}` };
  const bucket = bucketUri.replace(/^gs:\/\//, "").split("/")[0];
  const base = `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(bucket)}/o`;

  async function list(prefix: string): Promise<string[]> {
    const names: string[] = [];
    let pageToken = "";
    do {
      const r = await json<{ items?: { name: string }[]; nextPageToken?: string }>(
        `${base}?${new URLSearchParams({ prefix, ...(pageToken ? { pageToken } : {}) })}`, { headers }, "Google Play reports list");
      names.push(...(r.items ?? []).map((i) => i.name));
      pageToken = r.nextPageToken ?? "";
    } while (pageToken);
    return names;
  }
  const download = async (name: string) =>
    new Uint8Array(await (await http(`${base}/${encodeURIComponent(name)}?alt=media`, { headers }, "Google Play report")).arrayBuffer());

  // Players: "Daily Device Installs" of every app and month.
  let players = 0;
  for (const name of (await list("stats/installs/")).filter((n) => /_\d{6}_overview\.csv$/.test(n) && !exclude.some((p) => n.includes(`_${p}_`)))) {
    for (const row of parseTable(decodeText(await download(name)))) players += num(row["Daily Device Installs"]);
  }

  // Purchases: orders charged and not refunded, in the monthly sales reports (zip).
  const charged = new Set<string>(), refunded = new Set<string>();
  for (const name of (await list("sales/")).filter((n) => /salesreport_\d{6}\.zip$/.test(n))) {
    for (const file of unzip(await download(name)).filter((f) => f.name.endsWith(".csv"))) {
      for (const row of parseTable(decodeText(file.data))) {
        const order = row["Order Number"], status = (row["Financial Status"] ?? "").toLowerCase();
        if (!order || exclude.includes(row["Product ID"] ?? "")) continue;
        if (status === "charged") charged.add(order);
        else if (status === "refund" || status.includes("chargeback")) refunded.add(order);
      }
    }
  }
  const purchases = [...charged].filter((o) => !refunded.has(o)).length;
  return { players: Math.round(players), purchases };
}
