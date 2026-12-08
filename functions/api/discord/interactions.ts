// Discord → bot: the Approve / Reject buttons the team presses for doubtful names.
import { type Ctx, json } from "../../_lib/config";
import { verifyInteraction } from "../../_lib/discord";
import { hash } from "../../_lib/review";
import { getSub, publish, putSub } from "../../_lib/store";

const ADMIN = 1n << 3n;
const MANAGE_ROLES = 1n << 28n;

export async function onRequestPost({ request, env, waitUntil }: Ctx) {
  const body = await request.text();
  if (!(await verifyInteraction(request, body))) return new Response("bad signature", { status: 401 });
  const i = JSON.parse(body) as { type: number; data?: { custom_id?: string }; member?: { permissions?: string; user?: { username?: string } }; message?: { content?: string } };

  if (i.type === 1) return json({ type: 1 }); // PING when the endpoint is saved in Discord

  if (i.type === 3 && i.data?.custom_id?.startsWith("name:")) {
    const perms = BigInt(i.member?.permissions ?? "0");
    if (!(perms & ADMIN) && !(perms & MANAGE_ROLES)) return json({ type: 4, data: { content: "Solo el equipo puede decidir esto.", flags: 64 } });
    const [, action, id, fp] = i.data.custom_id.split(":");
    const s = await getSub(env, id);
    const who = i.member?.user?.username ?? "alguien";
    let note: string;
    let changed = false;
    if (!s || !s.name || hash(s.name) !== fp) {
      note = "⏭️ Este nombre ya se cambió: no se ha hecho nada.";
    } else if (action === "approve") {
      s.nameStatus = "approved";
      changed = true;
      note = `✅ Aceptado por ${who}.`;
    } else {
      // Rejected: the name is removed; the person can choose another one on /supporter.
      s.name = null;
      s.nameStatus = "none";
      s.wall = false;
      changed = true;
      note = `❌ Rechazado por ${who}.`;
    }
    if (s && changed) {
      await putSub(env, s);
      waitUntil(publish(env));
    }
    return json({ type: 7, data: { content: `${i.message?.content ?? ""}\n${note}`, components: [], allowed_mentions: { parse: [] } } });
  }
  return json({ type: 4, data: { content: "No entiendo esta acción.", flags: 64 } });
}
