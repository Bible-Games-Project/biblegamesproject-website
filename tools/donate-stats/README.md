# Donate statistics bot

`run.ts` reads each platform and writes `static/data/stats.json` (see `docs/donate/STATS.md`).
It runs every day from `.github/workflows/donate-stats.yml`. Keys are **GitHub secrets only**
(repo → Settings → Secrets and variables → Actions), read-only where the platform allows it.
A platform without its secrets is skipped ("not-configured").

| Secret | Where it comes from |
|---|---|
| `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET` | developer.paypal.com → Apps & Credentials → **Live** app with "Transaction search" enabled |
| `STEAM_FINANCIAL_API_KEY` | Steamworks → Users & Permissions → Manage Groups → Financial API group key |
| `GOOGLE_PLAY_SERVICE_ACCOUNT` | Google Cloud service account JSON key, invited in Play Console (Users and permissions) with "View app information and download bulk reports" and "View financial data" |
| `GOOGLE_PLAY_BUCKET` | Play Console → Download reports → Statistics → "Copy Cloud Storage URI" |
| `ASC_ISSUER_ID`, `ASC_KEY_ID`, `ASC_PRIVATE_KEY`, `ASC_VENDOR_NUMBER` | App Store Connect → Users and Access → Integrations → API key with the **Sales** role (the .p8 text); vendor number in Payments and Financial Reports |

- `config.json` — first year/date to read.
- `manual.json` — Steam "Lifetime unique users" and Patreon, typed by hand.
- `state/` — Steam sales already read (so each run only asks for new days).

Errors appear in `stats.json` as `status: "error"` with `lastError`, and in the Action's log.
