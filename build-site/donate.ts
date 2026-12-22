// The donation page (/donate): the supporter page's markup, with its texts from
// content/<language>/donate.ts. The checkout runs in static/assets/donate/*.js.
import fs from "node:fs";
import path from "node:path";
import { PAYPAL_CAMPAIGN } from "../content/site";
import { attr, picture, reviewsList, type Ctx } from "./render";
import REVIEWS from "../content/en/reviews";
import { TIERS } from "../functions/_lib/config";

export type DonateTexts = typeof import("../content/en/donate").default;

const ARROW = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const EXTERNAL = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>`;

const ICONS: Record<string, string> = {
  controller: `<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11.5" r=".6"/><circle cx="17.5" cy="13.8" r=".6"/>`,
  book: `<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>`,
  star: `<path d="M12 3.5 14.4 9l5.6.5-4.3 3.8 1.3 5.6L12 16l-5 2.9 1.3-5.6L4 9.5 9.6 9Z"/>`,
  music: `<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,
  heart: `<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/>`,
  share: `<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.3 10.8 7-3.6M8.3 13.2l7 3.6"/>`,
  chat: `<path d="M4 5.5h16v10H9.5L5 19.5v-4H4Z"/><path d="M8 10.5h8"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/>`,
};

type GameItem = DonateTexts["games"]["items"][number] | DonateTexts["now"]["items"][number];

function gameCard(g: GameItem, t: DonateTexts, ctx: Ctx, sizes: string, compact = false): string {
  const image = g.image.startsWith("/")
    ? `<img src="${g.image}" width="1200" height="675" alt="${attr(g.imageAlt)}" loading="lazy" decoding="async">`
    : picture(g.image, { alt: g.imageAlt, sizes, ctx });
  const status = g.status ? t.games.status[g.status as keyof typeof t.games.status] : null;
  const media = g.href ? `<a class="game-media" href="${g.href}" tabindex="-1" aria-hidden="true">${image}</a>` : `<div class="game-media">${image}</div>`;
  const title = g.href ? `<a href="${g.href}">${g.title}</a>` : g.title;
  const links = [
    ...(g.href ? [`<a class="game__link game__link--page" href="${g.href}">${t.games.more}${ARROW}</a>`] : []),
    ...g.links.map((l) => `<a class="game__link" href="${attr(l.url)}" rel="noopener" target="_blank" aria-label="${attr(t.games.linkLabel.replace("{game}", g.title).replace("{store}", l.label))}">${l.label}${EXTERNAL}</a>`),
  ];
  return `<article class="game${compact ? " game--compact" : ""} reveal">
<div class="game__media">${media}${status ? `<span class="game__status status--${status.kind}">${status.text}</span>` : ""}</div>
<div class="game__body"><h3 class="game__title">${title}</h3>${g.description ? `<p class="game__desc">${g.description}</p>` : ""}${links.length ? `<div class="game__links">${links.join("")}</div>` : ""}</div>
</article>`;
}

/** The monthly tiers PayPal charges (config.js): the page must show the same names and amounts. */
function configTiers(): { amount: number; shortName: string; planId?: string }[] {
  const src = fs.readFileSync(path.join(import.meta.dir, "../static/assets/donate/config.js"), "utf8");
  const win: { BGP_DONATE_CONFIG?: { monthlyTiers?: { amount: number; shortName: string; planId?: string }[] } } = {};
  new Function("window", src)(win);
  return win.BGP_DONATE_CONFIG?.monthlyTiers ?? [];
}

type TierTexts = DonateTexts["support"]["tiers"];
// One small emblem per level (decoration only): heart, star, key (secret codes), gem, pillar, crown.
const TIER_ICONS = [
  '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16M15 4l-3 16"/>',
  '<path d="M4 4h16M5 7h14M7 7v11M12 7v11M17 7v11M5 18h14M4 21h16"/>',
  '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',
];

/** Coloured head of a level card (emblem, name, price, limited places): used on the page and in the dialog. */
function tierHead(tt: TierTexts, i: number): string {
  const it = tt.items[i];
  return `<div class="tier-card__head">
<svg class="tier-card__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${TIER_ICONS[i] ?? TIER_ICONS[0]}</svg>
<p class="tier-card__name">${it.name}</p>
<p class="tier-card__price"><strong>€${it.amount}</strong><span>${tt.perMonth}</span></p>
${it.places ? `<p class="tier-card__places">${tt.places.replace("{n}", String(it.places))}</p>` : ""}
</div>`;
}

/** The level's own perks (the first level also lists the shared ones; the others say "All the benefits of the previous levels, plus:"). */
function tierPerks(tt: TierTexts, i: number): string {
  const perks = i === 0 ? [...tt.all, ...tt.items[0].perks] : tt.items[i].perks;
  return `${i > 0 ? `<p class="tier-card__includes">${tt.includes}</p>` : ""}
<ul class="tier-card__perks">${perks.map((p) => `<li>${p}</li>`).join("")}</ul>`;
}

function tierBlock(t: DonateTexts): string {
  const s = t.support, tt = s.tiers;
  const paid = configTiers();
  const mismatch = tt.items.length !== paid.length || tt.items.some((it, i) => it.amount !== paid[i].amount || it.name !== paid[i].shortName);
  if (mismatch) throw new Error("donate: support.tiers in content/en/donate.ts and monthlyTiers in static/assets/donate/config.js differ (names or amounts)");
  // The rewards bot (functions/_lib/config.ts) must know the same levels, PayPal plans and limited places.
  const botMismatch = TIERS.length !== paid.length || TIERS.some((b, i) => b.name !== paid[i].shortName || b.amount !== paid[i].amount || b.planId !== paid[i].planId || b.places !== tt.items[i].places);
  if (botMismatch) throw new Error("donate: TIERS in functions/_lib/config.ts differ from monthlyTiers in config.js or the places in content/en/donate.ts");
  const cards = tt.items.map((it, i) => {
    const pop = "popular" in it && it.popular;
    return `<li class="tier-card tier-card--${i + 1}${pop ? " is-popular" : ""}${it.places ? " tier-card--limited" : ""}">
${pop ? `<span class="tier-card__badge">${tt.popular}</span>` : ""}
${tierHead(tt, i)}
<div class="tier-card__body">
${tierPerks(tt, i)}
<button type="button" class="btn btn--primary btn--give tier-card__join" data-donate data-mode="monthly" data-tier="${i}">${tt.join.replace("{tier}", it.name)}</button>
</div>
</li>`;
  }).join("\n");
  return `<div class="membership reveal">
<div class="membership__head">
<p class="plan__kicker">${s.monthly.kicker}</p>
<h3>${s.monthly.h3}</h3>
<p class="plan__text">${s.monthly.text}</p>
</div>
<ol class="tier-cards" data-swipe>
${cards}
</ol>
<p class="membership__fine">${tt.fine}</p>
</div>`;
}


/** Wall of Honour: names from content/wall.json (page.js adds the rewards bot's), all together, higher levels first. Hidden while empty. */
function wallSection(t: DonateTexts): string {
  const RANK: Record<string, number> = { "co-creator": 0, pillar: 1, benefactor: 2 };
  let people: { name: string; tier: string | null }[] = [];
  try { people = JSON.parse(fs.readFileSync(path.join(import.meta.dir, "../content/wall.json"), "utf8")).people ?? []; } catch { /* no wall yet */ }
  const sorted = people.map((p, i) => ({ ...p, i })).sort((a, b) => (RANK[a.tier ?? ""] ?? 3) - (RANK[b.tier ?? ""] ?? 3) || a.i - b.i);
  const w = t.wall;
  return `<section class="wall" id="wall" aria-labelledby="wall-title"${people.length ? "" : " hidden"}>
<div class="container">
<div class="section-head reveal">
<p class="eyebrow">${w.eyebrow}</p>
<h2 id="wall-title">${w.h2}</h2>
<p class="section-lead">${w.lead}</p>
</div>
<ul class="wall__names reveal">${sorted.map((p) => `<li${p.tier && p.tier in RANK ? ` class="wall__name--${p.tier}"` : ""}>${attr(p.name)}</li>`).join("")}</ul>
</div>
</section>`;
}

/** True when stats.json has at least one verified figure (otherwise the section stays hidden). */
function hasStats(): boolean {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(import.meta.dir, "../static/data/stats.json"), "utf8"));
    return Object.values<Record<string, unknown>>(data.platforms ?? {}).some((p) =>
      ["players", "supporters", "purchases", "monthlySupporters", "monthlyAmount"].some((k) => typeof p[k] === "number"));
  } catch { return false; }
}

export function donateBody(t: DonateTexts, ctx: Ctx): string {
  const h = t.hero, c = t.community, n = t.now, gm = t.games, w = t.why, m = t.mission, s = t.support, hp = t.help, fq = t.faq;
  const showStats = hasStats();
  return `<section class="hero" aria-labelledby="donate-hero-title">
<div class="hero__bg" aria-hidden="true"></div>
<div class="hero__shade" aria-hidden="true"></div>
<div class="container hero__grid">
<div class="hero__content">
<p class="eyebrow reveal">${h.eyebrow}</p>
<h1 class="reveal" id="donate-hero-title">${h.h1}</h1>
<p class="hero__lead reveal">${h.lead}</p>
<div class="hero__actions reveal">
<a class="btn btn--primary btn--give" href="#support" data-donate data-mode="monthly">${h.support}${ARROW}</a>
</div>
</div>
</div>
<a class="scroll-cue" href="#${showStats ? "community" : "now"}" aria-label="${attr(h.readMore)}"><span></span></a>
</section>

<!-- Owner (2026-12-09): the community figures go right under the hero. -->
<section class="community" id="community" aria-labelledby="community-title"${showStats ? "" : " hidden"} data-community>
<div class="container">
<div class="section-head reveal">
<p class="eyebrow">${c.eyebrow}</p>
<h2 id="community-title">${c.h2}</h2>
</div>
<div class="stats">
${c.stats
  .map((st) => `<article class="stat reveal" data-stat="${st.key}"${st.key === "gamesReleased" ? ` data-count="${gm.items.filter((g) => g.status === "released").length}"` : ""}>
<p class="stat__value" data-value aria-live="polite">—</p>
<h3 class="stat__label">${st.label}</h3>
<p class="stat__desc">${st.desc}</p>
<p class="stat__sources" data-sources></p>
</article>`)
  .join("\n")}
</div>
<div class="goal reveal" data-goal${c.goal.amount ? ` data-goal-amount="${c.goal.amount}"` : ""} hidden>
<p class="goal__title">${c.goal.title}${c.goal.purpose ? ` <span>· ${c.goal.purpose}</span>` : ""}</p>
<p class="goal__amount"><strong data-goal-value></strong> <span>${c.goal.amount ? c.goal.ofGoal.replace("{goal}", `€${c.goal.amount}`) : c.goal.perMonth}</span></p>
${c.goal.amount ? `<div class="goal__bar" role="progressbar" aria-label="${c.goal.title}" aria-valuemin="0" aria-valuemax="${c.goal.amount}" aria-valuenow="0" data-goal-bar><span></span></div>` : ""}
<a class="btn btn--primary btn--give goal__cta" href="#support">${c.goal.cta}</a>
</div>
<div class="stats__foot reveal">
<p class="stats__updated" data-stats-updated>${c.pending}</p>
<p class="stats__stale" data-stats-stale role="note"></p>
<details class="method">
<summary>${c.methodSummary}</summary>
<div class="method__body">
${c.methodHtml}
</div>
</details>
</div>
</div>
</section>

<section class="now" id="now" aria-labelledby="now-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${n.eyebrow}</p>
<h2 id="now-title">${n.h2}</h2>
<p class="section-lead">${n.lead}</p>
</div>
<div class="game-grid game-grid--now" data-swipe>
${n.items.map((g) => gameCard(g, t, ctx, "(max-width: 600px) calc(100vw - 2.5rem), (max-width: 960px) calc(50vw - 2.5rem), 380px")).join("\n")}
</div>
</div>
</section>

<section class="support" id="support" aria-labelledby="support-title">
<!-- Owner 2026-12-22: a background behind the heading, a mosaic of the real covers of our games (games-mosaic-*.webp, made from the covers in assets/img). -->
<div class="support__band">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${s.eyebrow}</p>
<h2 id="support-title">${s.h2}</h2>
<p class="section-lead">${s.lead}</p>
</div>
</div>
</div>
<div class="container">
${tierBlock(t)}
<div class="plans plans--single">
<article class="plan reveal">
<p class="plan__kicker">${s.once.kicker}</p>
<h3>${s.once.h3}</h3>
<p class="plan__text">${s.once.text}</p>
<div class="quick-amounts" data-plan-amounts></div>
<a class="btn btn--primary btn--give" href="#support" data-donate data-mode="once">${s.once.button}${ARROW}</a>
<p class="plan__fine">${s.once.fine}</p>
</article>
</div>
<p class="support__secure reveal"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>${s.secure}</p>
<noscript><p class="support__secure"><a href="${PAYPAL_CAMPAIGN}">${s.noscript}</a></p></noscript>
</div>
</section>

${wallSection(t)}

<!-- Owner (2026-12-09): real player reviews, after the Wall of Honour. -->
<section class="players" id="players" aria-labelledby="players-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${REVIEWS.eyebrow}</p>
<h2 id="players-title">${REVIEWS.title}</h2>
</div>
${reviewsList()}
</div>
</section>

<section class="mission" aria-labelledby="mission-title">
<div class="container mission__grid">
<figure class="mission__art mission__art--photo reveal">
${picture(m.image, { alt: m.imageAlt, sizes: "(max-width: 960px) calc(100vw - 2.5rem), 560px", ctx })}
</figure>
<div class="mission__text reveal">
<p class="eyebrow">${m.eyebrow}</p>
<h2 id="mission-title">${m.h2}</h2>
${m.paragraphs.map((p) => `<p>${p}</p>`).join("\n")}
<p class="signature">${m.signature}</p>
</div>
</div>
</section>


<section class="why" id="why" aria-labelledby="why-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow">${w.eyebrow}</p>
<h2 id="why-title">${w.h2}</h2>
<p class="section-lead">${w.lead}</p>
</div>
<ol class="reasons">
${w.reasons
  .map((r) => `<li class="reason reveal">
<div class="reason__top"><svg class="reason__icon" aria-hidden="true" viewBox="0 0 24 24">${ICONS[r.icon]}</svg><span class="reason__num" aria-hidden="true"></span></div>
<h3>${r.h3}</h3>
<p>${r.p}</p>
</li>`)
  .join("\n")}
</ol>
<details class="goes reveal">
<summary><span>${w.goesSummary}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary>
<div class="goes__body">
<p>${w.goesIntro}</p>
<ul class="goes__list">${w.goesList.map((i) => `<li>${i}</li>`).join("")}</ul>
</div>
</details>
</div>
</section>

<section class="help" id="help" aria-labelledby="help-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${hp.eyebrow}</p>
<h2 id="help-title">${hp.h2}</h2>
<p class="section-lead">${hp.lead}</p>
</div>
<ul class="help-list" data-swipe>
${hp.items
  .map((i) => `<li class="help-item reveal">
<svg class="reason__icon" aria-hidden="true" viewBox="0 0 24 24">${ICONS[i.icon]}</svg>
<h3>${i.h3}</h3>
<p>${i.p}</p>
${i.link ? `<a class="game__link" href="${attr(i.link.url)}" rel="noopener" target="_blank">${i.link.label}${EXTERNAL}</a>` : ""}
</li>`)
  .join("\n")}
</ul>
</div>
</section>

<!-- Owner 2026-12-09: "too many sections". The list of all our games is on the home page (the hero's Explore button goes there). -->
<section class="faq" id="faq" aria-labelledby="faq-title">
<div class="container container--narrow">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${fq.eyebrow}</p>
<h2 id="faq-title">${fq.h2}</h2>
</div>
<div class="faq__list">
${fq.items
  .map((i) => `<details class="faq__item reveal">
<summary><span>${i.q}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary>
<p>${i.a}</p>
</details>`)
  .join("\n")}
</div>
</div>
</section>

<div class="donate-sticky" data-sticky><a class="btn btn--primary btn--give" href="#support" data-donate>${t.sticky}${ARROW}</a></div>`;
}

/** Benefits of the level picked in the dialog (owner 2026-12-21): beside the list on wide screens, under the picked level on phones (donate.js moves it). */
function dialogPerks(t: DonateTexts): string {
  const tt = t.support.tiers;
  return `<div class="donate__perks" data-tier-perks aria-live="polite">
${tt.items.map((it, i) => `<div class="donate__perk tier-card tier-card--${i + 1}${it.places ? " tier-card--limited" : ""}" data-perks="${i}" hidden>
${tierHead(tt, i)}
<div class="tier-card__body">
${tierPerks(tt, i)}
</div>
</div>`).join("\n")}
</div>`;
}

export function donateDialog(t: DonateTexts): string {
  const d = t.dialog;
  return `<dialog class="donate" id="donate-dialog" aria-labelledby="donate-title">
<button class="donate__close" type="button" data-close aria-label="${attr(d.close)}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
<div class="donate__step donate__choose" data-step="choose">
<div class="donate__main">
<p class="eyebrow eyebrow--red">${d.eyebrow}</p>
<h2 id="donate-title">${d.title}</h2>
<div class="toggle" role="tablist" aria-label="${attr(d.typeLabel)}">
<button type="button" role="tab" data-mode-btn="once" aria-selected="true">${d.once}</button>
<button type="button" role="tab" data-mode-btn="monthly" aria-selected="false">${d.monthly}</button>
</div>
<div data-panel="once">
<div class="amounts" role="radiogroup" aria-label="${attr(d.amountLabel)}" data-once-amounts></div>
<label class="custom" data-custom-wrap hidden><span>€</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="${attr(d.customPlaceholder)}" data-custom-input aria-label="${attr(d.customLabel)}"></label>
</div>
<div data-panel="monthly" hidden>
<div class="tier-options" role="radiogroup" aria-label="${attr(d.monthlyLabel)}" data-monthly-tiers></div>
<p class="donate__fine">${d.monthlyFine}</p>
</div>
<p class="donate__error" data-error role="alert" hidden></p>
<button class="btn btn--primary btn--give btn--block" type="button" data-continue>${d.continue}${ARROW}</button>
<p class="donate__fine donate__fine--center">${d.continueFine}</p>
</div>
${dialogPerks(t)}
</div>
<div class="donate__step" data-step="pay" hidden>
<button class="donate__back" type="button" data-back><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>${d.back}</button>
<p class="eyebrow eyebrow--red">${d.payEyebrow}</p>
<h2 class="donate__summary" data-summary></h2>
<p class="donate__fine">${d.payFine}</p>
<div class="donate__paypal" data-paypal-slot><p class="donate__loading" data-loading>${d.loading}</p></div>
<p class="donate__error" data-pay-error role="alert" hidden></p>
</div>
<div class="donate__step donate__thanks" data-step="thanks" hidden>
<div class="donate__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
<h2 data-thanks-title>${d.thanks}</h2>
<p data-thanks-text></p>
<p class="donate__fine donate__fine--center">${d.receipt}</p>
<a class="btn btn--primary" href="/rewards" data-thanks-rewards hidden>${d.rewards}</a>
<button class="btn btn--primary" type="button" data-close>${d.backHome}</button>
</div>
</dialog>
`;
}
