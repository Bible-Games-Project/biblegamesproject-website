// The donation page (/donate): the supporter page's markup, with its texts from
// content/<language>/donate.ts. The checkout runs in static/assets/donate/*.js.
import { PAYPAL_CAMPAIGN } from "../content/site";
import { attr, picture, type Ctx } from "./render";

export type DonateTexts = typeof import("../content/en/donate").default;

const ARROW = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const EXTERNAL = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>`;

const ICONS: Record<string, string> = {
  controller: `<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11.5" r=".6"/><circle cx="17.5" cy="13.8" r=".6"/>`,
  book: `<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>`,
  star: `<path d="M12 3.5 14.4 9l5.6.5-4.3 3.8 1.3 5.6L12 16l-5 2.9 1.3-5.6L4 9.5 9.6 9Z"/>`,
  music: `<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/>`,
};

function gameCard(g: DonateTexts["games"]["items"][number], t: DonateTexts, ctx: Ctx): string {
  const sizes = "(max-width: 600px) calc(100vw - 2.5rem), (max-width: 960px) calc(50vw - 2.5rem), 360px";
  const image = g.image.startsWith("/")
    ? `<img src="${g.image}" width="1200" height="675" alt="${attr(g.imageAlt)}" loading="lazy" decoding="async">`
    : picture(g.image, { alt: g.imageAlt, sizes, ctx });
  const status = g.status ? t.games.status[g.status as keyof typeof t.games.status] : null;
  const links = g.links.length
    ? `<div class="game__links">${g.links
        .map((l) => `<a class="game__link" href="${attr(l.url)}" rel="noopener" target="_blank" aria-label="${attr(t.games.linkLabel.replace("{game}", g.title).replace("{store}", l.label))}">${l.label}${EXTERNAL}</a>`)
        .join("")}</div>`
    : "";
  return `<article class="game reveal">
<div class="game__media"><div class="game-media">${image}</div>${status ? `<span class="game__status status--${status.kind}">${status.text}</span>` : ""}</div>
<div class="game__body"><h3 class="game__title">${g.title}</h3>${g.description ? `<p class="game__desc">${g.description}</p>` : ""}${links}</div>
</article>`;
}

export function donateBody(t: DonateTexts, ctx: Ctx): string {
  const h = t.hero, c = t.community, gm = t.games, w = t.why, m = t.mission, s = t.support;
  return `<section class="hero" aria-labelledby="donate-hero-title">
<div class="hero__bg" aria-hidden="true"></div>
<div class="hero__shade" aria-hidden="true"></div>
<div class="container hero__grid">
<div class="hero__content">
<p class="eyebrow reveal">${h.eyebrow}</p>
<h1 class="reveal" id="donate-hero-title">${h.h1}</h1>
<p class="hero__lead reveal">${h.lead}</p>
<div class="hero__actions reveal">
<a class="btn btn--primary" href="#support" data-donate>${h.support}${ARROW}</a>
<a class="btn btn--outline" href="#games">${h.explore}</a>
</div>
</div>
</div>
<a class="scroll-cue" href="#community" aria-label="${attr(h.readMore)}"><span></span></a>
</section>

<section class="community" id="community" aria-labelledby="community-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow">${c.eyebrow}</p>
<h2 id="community-title">${c.h2}</h2>
</div>
<div class="stats">
${c.stats
  .map((st) => `<article class="stat reveal" data-stat="${st.key}">
<p class="stat__value" data-value aria-live="polite">—</p>
<h3 class="stat__label">${st.label}</h3>
<p class="stat__desc">${st.desc}</p>
<p class="stat__sources" data-sources></p>
</article>`)
  .join("\n")}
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

<section class="games" id="games" aria-labelledby="games-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${gm.eyebrow}</p>
<h2 id="games-title">${gm.h2}</h2>
<p class="section-lead">${gm.lead}</p>
</div>
<div class="game-grid">
${gm.items.map((g) => gameCard(g, t, ctx)).join("\n")}
</div>
</div>
</section>

<section class="why" id="why" aria-labelledby="why-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${w.eyebrow}</p>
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

<section class="mission" aria-labelledby="mission-title">
<div class="container mission__grid">
<figure class="mission__art reveal">
<img src="/assets/donate/mission-night.webp" width="1024" height="1024" loading="lazy" decoding="async" alt="${attr(m.imageAlt)}">
</figure>
<div class="mission__text reveal">
<p class="eyebrow">${m.eyebrow}</p>
<h2 id="mission-title">${m.h2}</h2>
${m.paragraphs.map((p) => `<p>${p}</p>`).join("\n")}
<p class="signature">${m.signature}</p>
</div>
</div>
</section>

<section class="support" id="support" aria-labelledby="support-title">
<div class="container">
<div class="section-head reveal">
<p class="eyebrow eyebrow--red">${s.eyebrow}</p>
<h2 id="support-title">${s.h2}</h2>
<p class="section-lead">${s.lead}</p>
</div>
<div class="plans">
<article class="plan plan--featured reveal">
<p class="plan__kicker">${s.monthly.kicker}</p>
<h3>${s.monthly.h3}</h3>
<p class="plan__text">${s.monthly.text}</p>
<ul class="tiers" data-plan-tiers></ul>
<a class="btn btn--light" href="#support" data-donate data-mode="monthly">${s.monthly.button}${ARROW}</a>
<p class="plan__fine">${s.monthly.fine}</p>
</article>
<article class="plan reveal">
<p class="plan__kicker">${s.once.kicker}</p>
<h3>${s.once.h3}</h3>
<p class="plan__text">${s.once.text}</p>
<div class="quick-amounts" data-plan-amounts></div>
<a class="btn btn--primary" href="#support" data-donate data-mode="once">${s.once.button}${ARROW}</a>
<p class="plan__fine">${s.once.fine}</p>
</article>
</div>
<p class="support__secure reveal"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>${s.secure}</p>
<noscript><p class="support__secure"><a href="${PAYPAL_CAMPAIGN}">${s.noscript}</a></p></noscript>
</div>
</section>`;
}

export function donateDialog(t: DonateTexts): string {
  const d = t.dialog;
  return `<dialog class="donate" id="donate-dialog" aria-labelledby="donate-title">
<button class="donate__close" type="button" data-close aria-label="${attr(d.close)}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
<div class="donate__step" data-step="choose">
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
<button class="btn btn--primary btn--block" type="button" data-continue>${d.continue}${ARROW}</button>
<p class="donate__fine donate__fine--center">${d.continueFine}</p>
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
<button class="btn btn--primary" type="button" data-close>${d.backHome}</button>
</div>
</dialog>
`;
}
