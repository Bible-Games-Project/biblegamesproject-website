// "Get your Discord role": sends the supporter to Discord to connect their account.
import { type Ctx, DISCORD, SUB_RE } from "../../_lib/config";
import { redirectUri, signState } from "../../_lib/oauth";

export async function onRequestGet({ request, env }: Ctx) {
  const sub = new URL(request.url).searchParams.get("sub")?.trim().toUpperCase() ?? "";
  if (!SUB_RE.test(sub) || !env.DISCORD_CLIENT_SECRET) return Response.redirect(new URL("/supporter?discord=error", request.url).toString(), 302);
  const q = new URLSearchParams({
    client_id: DISCORD.appId,
    response_type: "code",
    scope: "identify guilds.join",
    redirect_uri: redirectUri(request),
    state: await signState(env.DISCORD_CLIENT_SECRET, sub),
    prompt: "none",
  });
  return Response.redirect("https://discord.com/oauth2/authorize?" + q.toString(), 302);
}
