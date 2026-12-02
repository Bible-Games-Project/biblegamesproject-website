// Small helpers shared by the platform readers: HTTP with clear errors, CSV/TSV parsing,
// JWT signing (Google RS256, Apple ES256) and euro conversion with ECB reference rates.
import crypto from "node:crypto";
import { inflateRawSync } from "node:zlib";

export async function http(url: string, init: RequestInit = {}, what = url.split("?")[0]): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, init);
    if (res.ok || res.status === 404 || attempt >= 3 || (res.status < 500 && res.status !== 429)) {
      if (!res.ok && res.status !== 404) {
        const body = (await res.text()).slice(0, 300).replace(/\s+/g, " ");
        throw new Error(`${what}: HTTP ${res.status} ${body}`);
      }
      return res;
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
}

export async function json<T = any>(url: string, init: RequestInit = {}, what?: string): Promise<T> {
  const res = await http(url, init, what);
  if (res.status === 404) throw new Error(`${what ?? url}: HTTP 404`);
  return res.json() as Promise<T>;
}

/** Decodes a report file: UTF-16 (Google Play statistics) or UTF-8, with or without BOM. */
export function decodeText(buf: Uint8Array): string {
  if (buf[0] === 0xff && buf[1] === 0xfe) return new TextDecoder("utf-16le").decode(buf.subarray(2));
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder("utf-16be").decode(buf.subarray(2));
  const s = new TextDecoder("utf-8").decode(buf);
  return s.charCodeAt(0) === 0xfeff ? s.slice(1) : s;
}

/** Parses CSV (quoted fields allowed) or TSV into objects keyed by the header row. */
export function parseTable(text: string, sep = ","): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"' && field === "") quoted = true;
    else if (c === sep) { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  const [head, ...body] = rows;
  if (!head) return [];
  const keys = head.map((h) => h.trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

export const num = (v: unknown) => { const n = Number(String(v ?? "").replace(/,/g, "")); return Number.isFinite(n) ? n : 0; };

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64url");

/** A signed JWT. RS256 for Google service accounts, ES256 for App Store Connect keys. */
export function jwt(alg: "RS256" | "ES256", header: object, payload: object, privateKey: string): string {
  const input = `${b64url(JSON.stringify({ alg, typ: "JWT", ...header }))}.${b64url(JSON.stringify(payload))}`;
  const key = crypto.createPrivateKey(privateKey.replace(/\\n/g, "\n"));
  const sig = alg === "RS256"
    ? crypto.sign("sha256", Buffer.from(input), key)
    : crypto.sign("sha256", Buffer.from(input), { key, dsaEncoding: "ieee-p1363" });
  return `${input}.${b64url(sig)}`;
}

/** Euro value of an amount on a date, with the ECB reference rate (via frankfurter.app). */
const rates = new Map<string, number>();
export async function toEur(amount: number, currency: string, date: string): Promise<number> {
  if (!amount || currency === "EUR") return amount;
  const key = `${date}|${currency}`;
  if (!rates.has(key)) {
    const r = await json<{ rates: Record<string, number> }>(`https://api.frankfurter.app/${date}?from=${currency}&to=EUR`, {}, "ECB rate");
    if (!r.rates?.EUR) throw new Error(`No ECB rate for ${currency} on ${date}`);
    rates.set(key, r.rates.EUR);
  }
  return amount * rates.get(key)!;
}

export const today = () => new Date().toISOString().slice(0, 10);

/** The files inside a .zip (stored or deflated), read with the central directory. */
export function unzip(zip: Uint8Array): { name: string; data: Uint8Array }[] {
  const b = Buffer.from(zip.buffer, zip.byteOffset, zip.byteLength);
  let eocd = -1;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 65_557); i--) if (b.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("not a zip file");
  const count = b.readUInt16LE(eocd + 10);
  let p = b.readUInt32LE(eocd + 16);
  const files: { name: string; data: Uint8Array }[] = [];
  for (let n = 0; n < count; n++) {
    if (b.readUInt32LE(p) !== 0x02014b50) throw new Error("bad zip directory");
    const method = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20);
    const nameLen = b.readUInt16LE(p + 28), extraLen = b.readUInt16LE(p + 30), commentLen = b.readUInt16LE(p + 32);
    const local = b.readUInt32LE(p + 42);
    const name = b.toString("utf8", p + 46, p + 46 + nameLen);
    const start = local + 30 + b.readUInt16LE(local + 26) + b.readUInt16LE(local + 28);
    const raw = b.subarray(start, start + size);
    if (method !== 0 && method !== 8) throw new Error(`zip method ${method} not supported`);
    if (!name.endsWith("/")) files.push({ name, data: new Uint8Array(method === 8 ? inflateRawSync(raw) : raw) });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}
