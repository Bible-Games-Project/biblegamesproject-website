// PayPal → bot. Webhook of the Live app "Bible Games Project web", events:
// BILLING.SUBSCRIPTION.ACTIVATED, .UPDATED, .RE-ACTIVATED, .SUSPENDED, .CANCELLED, .EXPIRED and PAYMENT.SALE.COMPLETED.
import { type Ctx, json, tierByPlan, tierInfo, rank } from "../../_lib/config";
import { syncRoles, tellTeam } from "../../_lib/discord";
import { verifyPayPal } from "../../_lib/paypal";
import { reviewName } from "../../_lib/review";
import { type Sub, allSubs, blank, getSub, isCurrent, now, publish, putSub } from "../../_lib/store";

type Subscription = { id: string; plan_id?: string; status?: string; start_time?: string; billing_info?: { last_payment?: { time?: string } } };
type Event = { id: string; event_type: string; create_time: string; resource: Subscription & { billing_agreement_id?: string; create_time?: string } };

const plusMonth = (iso: string) => { const d = new Date(iso); d.setUTCMonth(d.getUTCMonth() + 1); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString(); };

export async function onRequestPost({ request, env, waitUntil }: Ctx) {
  const body = await request.text();
  if (!env.PAYPAL_WEBHOOK_ID) return json({ error: "not configured" }, 503);
  if (!(await verifyPayPal(request.headers, body, env.PAYPAL_WEBHOOK_ID))) return json({ error: "bad signature" }, 400);
  const ev = JSON.parse(body) as Event;

  // Each event once (PayPal retries until it gets a 200).
  if (await env.SUPPORTERS.get("evt:" + ev.id)) return json({ ok: true, duplicate: true });

  let s: Sub | null = null;
  const team: string[] = [];

  if (ev.event_type === "PAYMENT.SALE.COMPLETED") {
    const id = ev.resource.billing_agreement_id;
    if (id) {
      s = (await getSub(env, id)) ?? blank(id);
      s.lastPaidAt = ev.resource.create_time ?? ev.create_time;
    }
  } else if (ev.event_type.startsWith("BILLING.SUBSCRIPTION.")) {
    const r = ev.resource;
    s = (await getSub(env, r.id)) ?? blank(r.id);
    if (!s.lastEventAt || ev.create_time >= s.lastEventAt) {
      const before = { tier: s.tier, current: isCurrent(s) };
      const t = tierByPlan(r.plan_id);
      if (t) s.tier = t.tier;
      if (r.status) s.status = r.status;
      if (s.status === "ACTIVE") {
        s.since ??= r.start_time ?? ev.create_time;
        s.until = null;
      } else if (s.status === "CANCELLED" || s.status === "EXPIRED") {
        // Paid months are kept: rewards stay until the end of the month already paid.
        const paid = r.billing_info?.last_payment?.time ?? s.lastPaidAt;
        s.until = paid ? plusMonth(paid) : now();
      } else if (s.status === "SUSPENDED") {
        s.until = now(); // a payment failed: rewards pause until PayPal collects it
      }
      if (s.since && rank(s.tier) > rank(s.topTier)) s.topTier = s.tier;
      s.lastEventAt = ev.create_time;

      const level = tierInfo(s.tier);
      const label = level ? `**${level.name}** (${level.amount} €/mes)` : "un nivel desconocido";
      if (!before.current && s.status === "ACTIVE") team.push(`🎉 Nuevo apoyo mensual: ${label}.`);
      else if (before.tier && s.tier !== before.tier && s.status === "ACTIVE") team.push(`🔁 Un apoyo mensual ha cambiado de **${tierInfo(before.tier)?.name}** a ${label}.`);
      else if (s.status === "CANCELLED" || s.status === "EXPIRED") team.push(`👋 Ha terminado un apoyo mensual ${label}. Sus recompensas siguen hasta ${s.until?.slice(0, 10)}.`);
      else if (s.status === "SUSPENDED") team.push(`⚠️ Un pago de ${label} ha fallado; PayPal lo ha pausado.`);
      if (s.tier === "co-creator" && !before.current && s.status === "ACTIVE") team.push("Es **Co-Creator**: os puede pedir un juego.");
    }
  }

  if (s) {
    await putSub(env, s);
    await env.SUPPORTERS.put("evt:" + ev.id, "1");
    waitUntil((async () => {
      const subs = await allSubs(env);
      if (s!.discordId) await syncRoles(env, s!.discordId, subs).catch((e) => console.error("roles", e));
      await reviewName(env, s!);
      await publish(env);
      if (team.length) await tellTeam(env, team.join("\n"));
    })());
  }
  return json({ ok: true });
}
