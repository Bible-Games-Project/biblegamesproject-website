// Read-only Search Console access for agents in the BGP Console. GOOGLE_SEARCH_CONSOLE_KEY (console setting, never in the repo)
// holds the "private_key" line of the web-stats service account JSON; any quotes, label or trailing comma are cleaned here.
import { createSign } from "crypto";
export async function token(): Promise<string> {
  let k = (process.env.GOOGLE_SEARCH_CONSOLE_KEY || "").trim();
  if (!k) throw new Error("no key in env");
  k = k.replace(/^"?private_key"?\s*:\s*/, "").replace(/,\s*$/, "").replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  const email = "web-stats@alien-outrider-497711-i7.iam.gserviceaccount.com";
  const b64 = (o: any) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: "RS256", typ: "JWT" });
  const body = b64({ iss: email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  const sig = createSign("RSA-SHA256").update(head + "." + body).sign(k).toString("base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${body}.${sig}` }) });
  const j: any = await r.json();
  if (!j.access_token) throw new Error("token " + r.status + " " + (j.error || "") + " " + (j.error_description || ""));
  return j.access_token;
}
export async function api(path: string, body?: any) {
  const t = await token();
  const r = await fetch("https://searchconsole.googleapis.com/" + path, { method: body ? "POST" : "GET", headers: { Authorization: "Bearer " + t, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, json: await r.json() };
}
