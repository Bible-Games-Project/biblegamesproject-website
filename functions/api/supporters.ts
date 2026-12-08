// Public list of supporter names for the games: https://biblegamesproject.com/api/supporters
import { type Ctx, json } from "../_lib/config";

export async function onRequestGet({ env }: Ctx) {
  const raw = await env.SUPPORTERS.get("public:supporters");
  return new Response(raw ?? JSON.stringify({ updatedAt: null, supporters: [] }), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300", "Access-Control-Allow-Origin": "*" },
  });
}
export const onRequestOptions = () => json(null, 204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET" });
