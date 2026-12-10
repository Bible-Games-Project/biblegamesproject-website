# Rewards bot (Cloudflare Pages Functions)

Runs on the same Cloudflare Pages project as the site (`wrangler pages deploy` picks up this folder).
It never holds the PayPal Secret: it only *reads* PayPal's signed messages, so it can not take, send
or refund money.

What it does:
- `api/paypal/webhook` — PayPal tells it when a monthly subscription starts, changes level, fails a
  payment or ends. Checked with PayPal's certificate signature (no secret needed, only the webhook ID).
- `api/supporter` + `/rewards` page (was `/supporter`, 301) — the supporter (identified by their PayPal subscription ID, I-…)
  chooses their name for the games and, from Benefactor up, the Wall of Honour.
- `api/survey` — two optional questions on `/rewards` (how they found us, what moved them to help us), once per
  subscription; the answers go to the team's Discord channel with the level only (no name, no ID) and are not stored.
- Names: AI check (OpenAI moderation + `gpt-5.4-mini`); anything doubtful goes to the team's Discord
  channel with Accept / Reject buttons (`api/discord/interactions`). Nothing is published before that.
- `api/discord/login` → `callback` — connects their Discord (joins the server if needed) and gives the
  role of their level; it is removed when the support ends (after the paid month, see `api/tick`).
- Public lists: `api/supporters` (names for the games), `api/wall` (added to the Wall of Honour on
  /donate by page.js), `api/places` (limited places taken).
- Messages to the team channel for new, changed and ended subscriptions.
- `api/tick` — daily (from `.github/workflows/donate-stats.yml`).

Settings: IDs in `_lib/config.ts` (plans must match `static/assets/donate/config.js`: the build checks).

Set up in Cloudflare (Pages project → Settings):
- Binding: KV namespace as `SUPPORTERS` (namespace `bgp-supporters`, production environment).
- Secrets: `DISCORD_BOT_TOKEN`, `DISCORD_CLIENT_SECRET` (Discord developer portal → OAuth2),
  `OPENAI_API_KEY`, `PAYPAL_WEBHOOK_ID` (PayPal developer → Live app → Webhooks).
- Discord portal → OAuth2 → Redirects: `https://<site>/api/discord/callback`;
  General → Interactions endpoint URL: `https://<site>/api/discord/interactions`.
- PayPal webhook URL `https://<site>/api/paypal/webhook`, events BILLING.SUBSCRIPTION.ACTIVATED,
  .UPDATED, .RE-ACTIVATED, .SUSPENDED, .CANCELLED, .EXPIRED and PAYMENT.SALE.COMPLETED.
When the site moves to the domain, update the three addresses and the one in donate-stats.yml.

