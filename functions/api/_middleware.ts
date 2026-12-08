// Until the bot is set up in Cloudflare (KV binding SUPPORTERS), every /api/ address answers "not set up"
// instead of crashing. Discord's PING still works, so the interactions address can be saved first.
import { type Ctx, json } from "../_lib/config";

export async function onRequest(ctx: Ctx & { next(): Promise<Response> }) {
  const path = new URL(ctx.request.url).pathname;
  if (!ctx.env.SUPPORTERS && path !== "/api/discord/interactions") return json({ error: "not-set-up" }, 503, { "Cache-Control": "no-store" });
  try {
    return await ctx.next();
  } catch (e) {
    console.error(path, e);
    return json({ error: "server" }, 500, { "Cache-Control": "no-store" });
  }
}
