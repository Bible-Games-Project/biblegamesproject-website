# Community statistics on /donate — how they are calculated

The "Our community" section shows **Players reached**, **Supporters** and **Games released** (owner,
2026-12-08: monthly supporters are still too few to show; the card can come back in
`community.stats`). Games released is counted at build time from `games.items` with status
`released`. Monthly supporters and the **Monthly support** box (amount given every month, with a bar when a goal is set). They come
from `static/data/stats.json` (served at `/data/stats.json`), written by
`tools/donate-stats/run.ts`. The daily GitHub Action `.github/workflows/donate-stats.yml` runs
it at 03:30 UTC, commits the file if a figure changed and starts the preview deploy. Setup of
the keys: [`tools/donate-stats/README.md`](../../tools/donate-stats/README.md).

The page adds up the platforms that have a number and lists them under each figure ("Includes
PayPal · Steam"). While no platform has a number the whole section stays hidden. Nothing is
estimated; money is rounded down to whole euros.

## Players reached (`players`)

| Platform | Source | Counts |
|---|---|---|
| Google Play | "Daily Device Installs" in the monthly installs reports (Cloud Storage bucket) | devices installing for the first time |
| App Store | Sales and Trends, product types 1, 1F, 1T, F1, 1E, 1EP, 1EU | first downloads per Apple ID (refunds subtract) |
| Steam | "Lifetime unique users" per game, **typed by hand** in `tools/donate-stats/manual.json` (no API gives it) | Steam accounts that launched the game |

Someone who plays two games, or on two platforms, counts more than once (the page says so).

## Supporters (`supporters` + `purchases`)

- **PayPal** — distinct payer accounts with completed donations or subscription payments
  (event codes T0002, T0006, T0011, T0013, status S), not fully refunded.
- **Patreon** — everyone who has ever paid, **typed by hand** in `manual.json`.
- **Purchases** — Google Play orders "Charged" without refund/chargeback; App Store units with a
  non-zero price; Steam `net_units_sold` on rows with sales (IPartnerFinancialsService); while that key is not set,
  Steam units minus returns per game are typed in `manual.json` (`steam.purchases`).

## Monthly supporters and monthly support (`monthlySupporters`, `monthlyAmount`)

- **PayPal** — payers with a subscription payment (T0002) in the last 35 days; amount = each
  one's latest payment, in EUR.
- **Patreon** — today's paying members and their monthly amount, typed by hand.

The goal is `community.goal` in `content/en/donate.ts`: `amount` (EUR per month, `null` = no
bar, only the amount) and `purpose`. Set only with the owner's figure.

## Money raised (`contributions`)

PayPal net (refunds subtracted) and Patreon (manual) are kept in the file but **not shown**
(owner's choice: motivate monthly giving). Store revenue is not computed.

## `stats.json` fields

- `updatedAt` — last run in which at least one platform was read ("Last updated").
- per platform: `status` (`ok`, `error`, `not-configured`, `manual`), `verifiedAt`, the figures,
  and on error `lastError` (keys masked) and `failedAt`. A failed platform keeps its last figures.
- `null` = not verified: left out of that figure.
- Staleness note on the page: after 2 days, or `<field>StaleAfterDays` / `staleAfterDays`
  (Steam players 45 days, Patreon 3650).

Other currencies are converted with the ECB rate of the payment date (frankfurter.app).

## Entering manual figures

Edit `tools/donate-stats/manual.json` (only numbers copied from the official dashboards, with
the date read), then run `bun tools/donate-stats/run.ts`. Run outside GitHub without keys it
keeps the figures the daily job verified.
