// Signed "state" for the Discord login, so the answer from Discord can only belong to the
// subscription that started it (HMAC with the Discord client secret, valid 30 minutes).
const enc = new TextEncoder();
const b64u = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function mac(secret: string, data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

export async function signState(secret: string, sub: string) {
  const data = `${sub}.${Date.now()}`;
  return `${data}.${await mac(secret, data)}`;
}

export async function readState(secret: string, state: string): Promise<string | null> {
  const [sub, ts, sig] = state.split(".");
  if (!sub || !ts || !sig) return null;
  if (Date.now() - Number(ts) > 30 * 60 * 1000) return null;
  return (await mac(secret, `${sub}.${ts}`)) === sig ? sub : null;
}

export const redirectUri = (request: Request) => new URL("/api/discord/callback", request.url).toString();
