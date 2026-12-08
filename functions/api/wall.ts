// Wall of Honour names added by the bot (the page adds them to the ones in content/wall.json).
import type { Ctx } from "../_lib/config";

export async function onRequestGet({ env }: Ctx) {
  const raw = await env.SUPPORTERS.get("public:wall");
  return new Response(raw ?? JSON.stringify({ people: [] }), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=60" } });
}
