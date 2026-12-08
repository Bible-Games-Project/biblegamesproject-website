// Back from Discord: links the Discord account to the subscription, adds the person to our
// server if they are not in it yet, and gives the role of their level.
import { type Ctx, DISCORD } from "../../_lib/config";
import { discord, syncRoles } from "../../_lib/discord";
import { readState, redirectUri } from "../../_lib/oauth";
import { getSub, putSub } from "../../_lib/store";

export async function onRequestGet({ request, env }: Ctx) {
  const url = new URL(request.url);
  const back = (result: string, sub?: string) =>
    Response.redirect(new URL(`/supporter?discord=${result}${sub ? "&sub=" + sub : ""}`, request.url).toString(), 302);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state") ?? "";
  if (!env.DISCORD_CLIENT_SECRET) return back("error");
  const sub = await readState(env.DISCORD_CLIENT_SECRET, state);
  if (!sub) return back("error");
  if (!code) return back("cancelled", sub);

  try {
    const tokenRes = await fetch("https://discord.com/api/v10/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: DISCORD.appId, client_secret: env.DISCORD_CLIENT_SECRET, grant_type: "authorization_code", code, redirect_uri: redirectUri(request) }),
    });
    if (!tokenRes.ok) return back("error", sub);
    const { access_token } = (await tokenRes.json()) as { access_token: string };
    const me = (await (await fetch("https://discord.com/api/v10/users/@me", { headers: { Authorization: "Bearer " + access_token } })).json()) as { id: string };
    if (!me.id) return back("error", sub);

    // Join the server (does nothing if they are already in it).
    const join = await discord(env, "PUT", `/guilds/${DISCORD.guildId}/members/${me.id}`, { access_token });
    if (!join.ok && join.status !== 204) console.error("join", join.status, await join.text());

    const s = await getSub(env, sub);
    if (!s?.since) return back("not-found", sub);
    const previous = s.discordId;
    s.discordId = me.id;
    await putSub(env, s);
    await syncRoles(env, me.id);
    if (previous && previous !== me.id) await syncRoles(env, previous);
    return back("ok", sub);
  } catch (e) {
    console.error("discord callback", e);
    return back("error", sub);
  }
}
