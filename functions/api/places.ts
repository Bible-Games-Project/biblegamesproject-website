// Limited places taken at Benefactor, Pillar and Co-Creator.
import type { Ctx } from "../_lib/config";

export async function onRequestGet({ env }: Ctx) {
  const raw = await env.SUPPORTERS.get("public:places");
  return new Response(raw ?? JSON.stringify({ places: {} }), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60" } });
}
