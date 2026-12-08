// Checks that a webhook really comes from PayPal, without the PayPal Secret: PayPal signs each
// message with its certificate (SHA256withRSA over transmission id | time | webhook id | CRC32 of the body).

const CERT_HOSTS = ["api.paypal.com", "api-m.paypal.com"];

export async function verifyPayPal(headers: Headers, body: string, webhookId: string, fetchCert = fetchPem): Promise<boolean> {
  const id = headers.get("paypal-transmission-id");
  const time = headers.get("paypal-transmission-time");
  const sig = headers.get("paypal-transmission-sig");
  const certUrl = headers.get("paypal-cert-url");
  const algo = headers.get("paypal-auth-algo");
  if (!id || !time || !sig || !certUrl || algo !== "SHA256withRSA") return false;
  let url: URL;
  try { url = new URL(certUrl); } catch { return false; }
  if (url.protocol !== "https:" || !CERT_HOSTS.includes(url.hostname)) return false;
  // Refuse old messages (replays): PayPal sends them right away and retries within 3 days.
  if (Math.abs(Date.now() - Date.parse(time)) > 4 * 24 * 3600 * 1000) return false;

  const spki = spkiFromCert(pemToDer(await fetchCert(url.toString())));
  const key = await crypto.subtle.importKey("spki", spki, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const message = `${id}|${time}|${webhookId}|${crc32(new TextEncoder().encode(body))}`;
  return crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64(sig), new TextEncoder().encode(message));
}

const certCache = new Map<string, string>();
async function fetchPem(url: string): Promise<string> {
  const hit = certCache.get(url);
  if (hit) return hit;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`PayPal certificate ${res.status}`);
  const pem = await res.text();
  certCache.set(url, pem);
  return pem;
}

function b64(s: string): Uint8Array {
  const bin = atob(s.replace(/\s+/g, ""));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function pemToDer(pem: string): Uint8Array {
  const m = pem.match(/-----BEGIN CERTIFICATE-----([\s\S]+?)-----END CERTIFICATE-----/);
  if (!m) throw new Error("No certificate in PEM");
  return b64(m[1]);
}

/** Reads one DER element: returns where its content starts and ends. */
function tlv(d: Uint8Array, at: number) {
  const tag = d[at];
  let len = d[at + 1];
  let start = at + 2;
  if (len & 0x80) {
    const n = len & 0x7f;
    len = 0;
    for (let i = 0; i < n; i++) len = len * 256 + d[at + 2 + i];
    start += n;
  }
  return { tag, start, end: start + len, at };
}

/** X.509 certificate → its SubjectPublicKeyInfo (the part WebCrypto can import). */
export function spkiFromCert(der: Uint8Array): Uint8Array {
  const cert = tlv(der, 0);
  const tbs = tlv(der, cert.start);
  let p = tbs.start;
  const fields: ReturnType<typeof tlv>[] = [];
  while (p < tbs.end) { const f = tlv(der, p); fields.push(f); p = f.end; }
  const offset = fields[0].tag === 0xa0 ? 1 : 0; // optional [0] version
  const spki = fields[offset + 5]; // serial, signature, issuer, validity, subject, subjectPublicKeyInfo
  if (!spki || spki.tag !== 0x30) throw new Error("Bad certificate");
  return der.slice(spki.at, spki.end);
}

let table: Uint32Array | null = null;
export function crc32(bytes: Uint8Array): number {
  if (!table) {
    table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const b of bytes) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
