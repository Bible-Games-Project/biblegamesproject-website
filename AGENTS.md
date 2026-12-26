# Bible Games Project website — notes for agents

Static rebuild of biblegamesproject.com (it was on Google Sites). The owner writes in Spanish
and is not a programmer: reply in Spanish, short and plain.

## Build

- `bun run build` → `dist/` (Cloudflare Pages: `dist/x.html` is served at `/x`).
  It also writes `sitemap.xml`, `robots.txt`, `_redirects` (301s) and `_headers`, and fails
  on an `<img>` without alt or a broken internal link.
- `build-site/render.ts` is the one page template; `build-site/donate.ts` is /donate;
  `build-site/build.ts` puts it together. Texts live in `content/en/` (pages, `ui.ts`,
  `donate.ts`); shared links and facts in `content/site.ts`; image sizes in `content/images.json`.
- Images: `node build-site/images.cjs <folder with originals> [ffmpeg path]` (run sharp with
  node, it hangs under bun). Sources are listed in `build-site/image-sources.json`;
  originals are only in `.cache/` (gitignored), re-download from the live site if missing.
- `play` serves `index.html` for addresses without an extension: open `/page.html`, not `/page`.

## Hard rules from the owner (SEO)

- English URLs, texts, their order, links and H1/H2/H3 tags must stay exactly as on the old
  site. Never change a tag or a text on your own: propose it and wait for a yes.
- Never invent texts, figures or games. Only real images from the site; never generated
  images for the games. If something is missing, ask.
- Only the PayPal Client ID may be public; never a secret or API key in the repo.
- Never touch the domain/DNS without asking.

## Decisions already taken

- Palette (owner, 2026-12-02): monochrome orange taken from the flame logo, no crimson. Main
  #c2410c (white text 5.2:1), dark #9a3412, deep #6b2410, night #3d1509, amber #f5a524,
  ink #1c110b, paper #fbf7f2, sand #f5ece2. The variables are still named `--crimson*`.
  (full list at the top of `static/assets/site.css`). Fonts: Cormorant Garamond + Inter, self-hosted.
- Canonical of `/christian-games-church-games` is `/` (same content).
- 301s: `/game-2-the-lost-sheep` → `/the-lost-sheep`, `/game-3-true-christ` → `/true-christ`, `/game-1-didactic-jesus` → `/didactic-jesus`, `/home` → `/` (2026-12-14),
  `/church-christian-game-development` → `/donate` (the game-development page was retired).
  Old `/join` and `/who-we-are` were already 404 on the old site: left as 404 (Search Console report 2026-12-14).
- "Request a custom Bible game" banners removed; the "SUPPORT THE MISSION" buttons (were "Donate to support the mission"
  until the owner's 2026-12-14 wording) go to `/donate`. The /donate hero has no "Explore Our Games" button any more (owner 2026-12-14).

## Phases

1. English site (done, waiting for the owner's approval). After approval: explain DNS,
   Search Console and sitemap step by step.
2. Publish, then wait 2–3 weeks.
3. 12 languages in folders `/es/ /fr/ /de/ /it/ /pt-br/ /pl/ /ru/ /ja/ /ko/ /tr/ /ar/ /zh-hans/`,
   translated slugs proposed first, hreflang with x-default = en, language selector, no
   auto-redirect, Arabic RTL. Add a language in `content/site.ts` (LANGUAGES) + `content/<code>/`.
4. /donate in every language: `static/assets/donate/donate.js` and `page.js` still contain
   English strings (dialog messages, stats) that must move to the content files then.

## Notes

- Rewards bot (built 2026-12-08, `functions/`, README there): Cloudflare Pages Functions on the same project.
  PayPal webhook (verified by certificate, no PayPal Secret: owner wants no access to money) → Discord level
  roles (created 2026-12-08, IDs in `functions/_lib/config.ts`), names for the games (`/api/supporters`),
  Wall of Honour (`/api/wall`, merged into the wall by page.js), team messages in the private #team channel.
  Supporters use `/rewards` (was `/supporter` until 2026-12-10, 301; noindex, English) with their PayPal subscription ID (I-…). Names: AI check,
  doubtful ones go to #team with Accept/Reject buttons. Cloudflare (2026-12-08, production env of the
  Pages project): KV `bgp-supporters` bound as `SUPPORTERS`, secrets DISCORD_BOT_TOKEN + DISCORD_CLIENT_SECRET + OPENAI_API_KEY + PAYPAL_WEBHOOK_ID set
  (Live webhook 13D2998236204953V, only the 7 events in the README: owner chose not to add more);
  Discord OAuth2 redirect set; Client Secret reset by the owner 2026-12-08 (nobody else used it). The console key CLOUDFLARE_API_TOKEN (account
  bf129c5e79b2496cd5f888ebed71f88f) only has Workers KV Storage + Cloudflare Pages Edit: set Pages secrets
  with PATCH /accounts/<id>/pages/projects/bgp-biblegamesproject-website (env_vars type secret_text; no curl
  in the sandbox, use bun fetch); they apply from the next deploy. Discord Interactions Endpoint URL
  set to https://www.biblegamesproject.com/api/discord/interactions (2026-12-09, was the preview's); another chat also uses this bot: never change
  that URL, the level roles or the bot token/Client Secret without telling the owner.
  Donors' channel (owner, 2026-12-08, a Friend perk): category "🔒 DONORS" 1579954584535695462 with #donors
  1579954589023867111 (only the 6 level roles + Founder + Team) and #donors-only 1579954587383635998 (read-only teaser
  for everyone else, hidden from donors; bot message 1579954590672097404: add the /donate link once the domain is live).

- Bible Unlocked has no Steam version for now: its Steam card was removed (owner, 2026-12-01).
- `*.pages.dev` copies send `X-Robots-Tag: noindex` (see `_headers` in build.ts) so a preview never competes with the real domain.
- Preview (and, since 2026-12-09, the live domain www.biblegamesproject.com): https://bgp-biblegamesproject-website.pages.dev, rebuilt by `.github/workflows/preview-deploy.yml` (from bgp-admin) on every push to main (2026-12-01).
- `true-christ-cover-2026` (owner's new True Christ cover, 2026-12-09, made by hand like the poster, not in `image-sources.json`) is the True Christ
  card on home, shop, adults and the game's structured data. Category cards (owner 2026-12-09, for now): adults = True Christ,
  Exodus Survivors, The Lost Sheep; Sunday school = Eden to Heaven, Didactic Jesus; youth = Bible Unlocked, Bible Trivia Run, Testalume. Their top
  image is a "showcase" block (slideshow of real images of those games, owner asked 2026-12-09 for a GIF of the section's games;
  only True Christ and The Lost Sheep have real footage).
- `true-christ-poster` (donate "Right now") is a square crop of the owner's own image
  (True-Christ-Stone-Logo.png, 2026-12-02); it is not in `image-sources.json`.
- /donate order: hero (Pau and Joan at work, render, owner 2026-12-24; also `og.jpg`), counters (moved under the hero by the owner 2026-12-09), Right now (3 games in development: True Christ, Eden to Heaven, Exodus
  Survivors), support (levels, moved up by the owner 2026-12-08 so they are not far down), Wall of Honour,
  players' reviews, mission (real photo), why (counters are hidden until `static/data/stats.json` has a number), other ways to help, FAQ, mobile sticky Donate button.
  Owner 2026-12-09 ("too many sections", 19 phone screens): the all-games section and the FAQ "What is my donation used for?" were removed
  (`games.items` stays: it counts Games released); on phones `[data-swipe]` lists (levels, Right now, help, reviews) are one sideways row with dots (site.js).
  Colours: Donate/support buttons amber (`btn--give`), play orange, wishlist on cards deep brown (`btn--wish`).
- /donate support section (owner 2026-12-22): the whole section (heading, level cards, one-time card) sits on a dark mosaic of the real
  game covers, `games-mosaic.webp` (9×18 tiles, made with sharp from the covers in assets/img; every row shuffled, no cover touching itself:
  owner disliked the repeating diagonal pattern of the first version; remake it when a game is added).
- Donations are not tax-deductible (two brothers, no company): the FAQ says so.
- Patreon will be replaced by PayPal monthly plans (owner, 2026-12-02). Keep the Patreon links until
  `paypalClientId` (Live, set 2026-12-08, account biblegamesproject@gmail.com) and the plan IDs in
  `static/assets/donate/config.js` are filled in (all 6 plans set 2026-12-08, product "Bible Games Project monthly support",
  EUR, unlimited cycles, auto-bill off). Patreon links removed everywhere on the owner's word (2026-12-08,
  no test payment made yet). Existing Patreon members are still counted by the stats bot.
- Counter bot: `tools/donate-stats/` (README lists the GitHub secrets), run daily at 03:30 UTC by
  `.github/workflows/donate-stats.yml`; it commits `static/data/stats.json` to main, so pull before
  pushing around that time. Steam lifetime users and Patreon are typed in `manual.json` from the
  owner's screenshots, then `bun tools/donate-stats/run.ts` (keeps API figures when run without keys).
  How each figure is counted: `docs/donate/STATS.md`. If a platform shows `status: "error"`, read `lastError`.
- Community counters (owner, 2026-12-02): players, supporters (donors + buyers), monthly supporters
  and a monthly support box, to push recurring giving. Money total is computed but not shown.
  Monthly goal: `community.goal.amount`/`purpose` in `content/en/donate.ts` (null: owner has no monthly goal for now, 2026-12-08).
  Counters shown (owner 2026-12-08): Players reached, Supporters (label "Contributors" since 2026-12-10, owner: not to mix it up with the Supporter level), Games released (no money total, monthly
  supporters hidden until they grow). First figures typed by hand 2026-12-08 (Steam 1,994 + 60 unique users,
  173 net units; Patreon 4 ever = 4 now). Owner wants Google Play and App Store automated (keys → GitHub secrets).
  Google Play set 2026-12-08: repo secrets GOOGLE_PLAY_BUCKET + GOOGLE_PLAY_SERVICE_ACCOUNT (read-only service account
  web-stats@alien-outrider-497711-i7, invited in Play Console); do not use the org secret GOOGLE_PLAY_SERVICE_ACCOUNT_JSON
  (app publishing, more permissions). App Store set 2026-12-09: repo secrets ASC_ISSUER_ID, ASC_KEY_ID, ASC_VENDOR_NUMBER,
  ASC_PRIVATE_KEY (team key "web-stats", Sales role only); do not use the org APP_STORE_CONNECT_* secrets.
  First run (2026-12-09): Google Play 403 (service account lacks bucket access: owner must give it account-wide "View app information and download bulk reports" in Play Console), App Store 410 (an expired report; since 2026-12-10 410 counts as "not available"). Read googlePlay/appStore status in stats.json.
  Owner 2026-12-08: Co-Creator stays at 4 places; no "cover the fees" option; tax question parked for now.
- The Lady of Lourdes is not part of this site any more (owner, 2026-12-02): that game's repo was
  only used to draft /donate. Everything about the website is managed here.
- Monthly levels (owner, 2026-12-03), shown as cards in the /donate support section; texts in
  `support.tiers` of `content/en/donate.ts`, amounts must match `monthlyTiers` in config.js (build
  checks, also against `functions/_lib/config.ts`). Exactly two new perks per level (owner, 2026-12-06): Friend = coloured Discord role + credits of the
  games in development; Supporter adds item name + votes; Patron codes + loading screen; Benefactor NPC (in one of our games) +
  free Steam key of each game in development on release day; Pillar all-games credits + Steam keys of all games; Co-Creator their game + "With the support of…".
  Wall of Honour (Benefactor up) is one line in the fine print. Early access/Tester was dropped (the free
  Tester role on Discord stays for everyone). Friend €3, Supporter €5, Patron €10, Benefactor €25 (72
  places), Pillar €50 (12), Co-Creator €100 (4). Rewards bot: see its note above; Steam key pool not built yet. Owner rejected: loyalty rewards, yearly plan, physical rewards, art/prayer perks,
  a "Recommended" badge, the names Visionary and Storyteller, "from your second month" on Steam keys.
  Card look (owner 2026-12-14, "too simple"): coloured head per level, amber → night brown, a decorative emblem
  (heart, star, key, gem, pillar, crown), gold edge on limited levels, every Join button amber. Texts unchanged.
  Donate dialog, Monthly (owner 2026-12-21): the picked level's card (same head + perks, tierHead/tierPerks in donate.ts) sits on the right
  on screens ≥861px (dialog widens to 900px); narrower, donate.js moves the perks right under the picked level (no head).
  Cards say "All the benefits of the previous levels, plus:" (no tier name: owner, it looked like only the one below) and list only their own perks (owner, 2026-12-04;
  listing every lower perk was tried and rejected). "Most popular" sits on Patron €10 for now (owner, 2026-12-04). The apostle-clothing
  perk was dropped (too small to read, owner 2026-12-04). Names go into all the games in development while the
  person pays and stay there for good; Pillar and up: credits of all games, also old ones. Co-Creator:
  we make the game they ask for, within our abilities and approach. Patron: secret codes (fixed password per extra content,
  owner makes the content). Votes on decisions are in games
  in development (not on the next game: it would clash with Co-Creator). Planned: games read supporter names
  from a file the bot publishes on the site (Steam docs: the default branch can not
  be set live automatically, so a daily rebuild+upload would still need a manual click).
- Wall of Honour (owner, 2026-12-03; Benefactor and up only, owner 2026-12-09: the earlier donors with tier null stay as an exception, add no more; 2026-12-10 Diamond Kalley out, Núria Güell in, Núria Serrano first; 2026-12-14 Josep Serrano out, Maria Serrano in): section on /donate right after support, built from
  `content/wall.json` (names only with the person's permission, written exactly as the owner gives
  them). Everyone in one list, never split into "early" or past donors; `tier` null for past donors,
  `benefactor`/`pillar`/`co-creator` sort first and larger. Hidden when the list is empty.
- Player reviews (checked 2026-12-09, not on the site yet): Steam's `appreviews` JSON redirects from the sandbox (only
  2 + 5 reviews anyway; ask the owner to paste them). Google Play (batchexecute UsvDTd via bun fetch; npm scrapers ignore
  the proxy): the full apps have almost only Sabé family reviews, never use those; the Android demo
  `com.biblegamesproject.didacticjesusgame` has 123 (81 five-star); skip family and the 2023 wave of the owner's students.
  App Store RSS (itunes.apple.com/es): 4 five-star, Spanish/Catalan. Quotes go on the site only after the owner says yes.
- Domain DNS (GoDaddy, nameservers ns11/ns12.domaincontrol.com, seen 2026-12-09, 13 records):
  `@` A 15.197.225.128 + 3.33.251.168 (GoDaddy forwarding: biblegamesproject.com → https://www.biblegamesproject.com/),
  `www` CNAME ghs.googlehosted.com (old Google Sites), `_domainconnect` CNAME, TXT `ca3-…`, a TXT with a site description, google-site-verification TXT (keep: Search Console), and TXT
  `_acme-challenge.www` + `_cf-custom-hostname.www` from some earlier Cloudflare attempt (no Pages project in our account has a custom domain; owner asked).
  LIVE since 2026-12-09 ~10:35 UTC: owner changed the `www` CNAME to bgp-biblegamesproject-website.pages.dev; custom domain
  www.biblegamesproject.com active in the Pages project (production = main, so every push to main goes live on the domain).
  Forwarding and every other record kept. The pages.dev address still works (noindex), so nothing broke. Done 2026-12-09: Search Console + sitemap, tick URL in donate-stats.yml → www, Discord interactions URL → www (PATCH /applications/@me with the bot token), #donors-only message has the www /donate link. The bot token can NOT set OAuth2 redirects (PATCH ignores redirect_uris): the owner adds https://www.biblegamesproject.com/api/discord/callback in the Discord portal (redirectUri follows the page's own address, so /rewards on www needs it). PayPal webhook URL → www/api/paypal/webhook: owner edits it in developer.paypal.com (keep the same webhook so PAYPAL_WEBHOOK_ID stays valid).
- Privacy policy `/privacy` (owner 2026-12-10 "hazlo tú"): `content/en/privacy.ts`, linked in the footer, not in the sitemap. It describes
  what the site really does: keep it true when anything new is collected. It says Cloudflare Web Analytics counts visits: the console
  token can NOT create the RUM site (403), the owner enabled it in the dashboard on 2026-12-10 (Compute → Workers & Pages → project → Metrics → Web Analytics;
  RUM site created 09:18 UTC, Pages adds the cloudflareinsights beacon on each deploy after that).
  /rewards has two optional questions (`api/survey`, owner 2026-12-10), answers go to #team without name or ID.
- Player reviews on the site (owner yes 2026-12-09): `content/en/reviews.ts`, shown on home and /donate.
- Counters (home + /donate) write the real figure first and only then count up, with a timer that puts the
  figure back: they used to start at 0 and stayed at 0 when the browser skipped the animation (owner saw "0 0 0", 2026-12-14).
- Home page shows the /donate counters under the intro (owner yes 2026-12-09): block `stats`, filled by site.js from stats.json.
  Owner 2026-12-09: the home intro is built like the /donate hero + "Our community" (section tone `intro`: photo on the right, the two
  paragraphs on its dark left side, the figures below in the same dark block; no heading added). Same photo as /donate for now; when the owner sends a second photo, use one on each page.
  Owner 2026-12-24: the home intro shows his YouTube video PRUG_C4V65Q ("Two brothers making games for Christ", his own thumbnail
  `two-brothers-video`) on the right instead of the photo (he says the photo of Pau and Joan is AI-made); it plays in place (youtube-nocookie). /donate hero: `pau-and-joan-office` (owner 2026-12-24, his render of the two at work in the style of our games, also `og.jpg`); /donate mission section ("Two Brothers, One Mission"): the owner animation `brothers-at-work` (his GIF of the two in the office, 2026-12-26, as a light video); the AI photo `pau-and-joan-sabe` is not shown any more.
- Shop "Books" section (owner asked 2026-12-09): Joan's 3 books, links in `BOOKS` (content/site.ts, amazon.com/dp/ASIN), covers
  downloaded from the Amazon pages (Adam and Eve is a landscape Kindle cover, framed 4:5 on a blurred copy of itself). No prices
  shown (they change by country). Adam and Eve is Kindle only; the two Gospi Kids books are paperbacks.
- Google Analytics: the new site has no GA tag (GA stopped getting data on 2026-12-09); visits are Cloudflare Web Analytics
  (readable with the console token via GraphQL `rumPageloadEventsAdaptiveGroups`). Adding GA would need a cookie banner and a privacy policy change.
- Search Console (2026-12-10): `tools/search-console/` signs in as web-stats@alien-outrider-497711-i7.iam.gserviceaccount.com
  (Search Console API enabled, key in the console as GOOGLE_SEARCH_CONSOLE_KEY, sites searchconsole/oauth2.googleapis.com allowed).
  Sign-in works, but Search Console answers "email not found" when the owner adds that address as a Restricted user, so it
  sees no property yet. Until it does, the owner exports reports to Excel and attaches them.
  Baseline of the old site (owner's export, 3 months to 2026-12-07): ~4 clicks/day in Sept → ~12 in Nov, average position ~10,
  CTR ~3%. Queries: bible games 286 clicks/7,123 impressions, jesus games 36/1,412, christian games 29/1,299. Pages: home 696/20,279,
  kids 43/2,307, adults 22/1,579, youth 11/991, sunday 2/777, christian-games-church-games 0/870. US first, then UK, Spain, Brazil.
  Owner agreed (2026-12-10): change no titles/descriptions until ~2026-12-28 (Google re-reading the new site), then compare
  and propose new titles/descriptions for sunday, youth and adults (low CTR) and something for "jesus games", for the owner's yes.
- Lighter preview (owner 2026-12-10: bgp-admin lagged with the site open): measured idle main-thread work is <1%; the cost was the
  looping hero videos plus backdrop blur over them. Inside an iframe, videos, the showcase slideshow and all CSS animations
  (`.is-idle`) run only while the pointer is over it or it has focus (site.js `inUse`); visitors on the real site see no change.
  Owner still saw lag after that (2026-12-10): it may be bgp-admin itself (very long chat), not the site. Header and outline buttons have no backdrop-filter any more.
- Home hero (owner 2026-12-24): his reel `home-reel` (our games + Pau and Joan at work, 14 s, crf 31, no sound); link previews keep `home-true-christ-landscape` (ogImage). On ≤960px it is a whole 16:9 band on top with the text below (owner: covering the tall phone screen "se ve mal"); wide screens unchanged.
- Shop (was also home until 2026-12-24) True Christ hero video (owner 2026-12-15): starts on the running clip at normal speed (half-speed slow motion was tried, owner 2026-12-21: "se ve a cámara lenta", rejected; the source has only ~0.6 s of it), crf 29 (~1.1 MB); then the rest, and the climbing clip last, fading into the running as in the original, so the loop is seamless (owner 2026-12-15). Original = git b232930^. Stills = its first frame. Video URLs carry ?v=<hash> (render.ts) because /assets/video is cached 30 days. A hero video starts as soon as its still image has loaded, not after the whole page (site.js).
- "Play now" buttons (owner 2026-12-26): `PLAY_LINKS` in content/site.ts → data-play-pc/android/ios on the button; site.js sends a real click to Google Play / App Store / Steam
  by device, and on a computer without Steam to the game page. The href stays the game page (same links for Google as the old site); cover images still go to the game page.
- Eden to Heaven Steam page (owner yes 2026-12-10): `STEAM.edenToHeaven` (app 5646620); wishlist buttons on home and Sunday school (were "Coming soon") and "Wishlist on Steam" in /donate Right now.
