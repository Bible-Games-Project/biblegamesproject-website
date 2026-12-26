// Turns the page data in content/<language>/ into HTML. One layout for every page.
import type { Action, Block, Card, Hero, Page, Section } from "./types";
import { EMAIL, GAMES, PLAY_LINKS, SITE_NAME, SITE_URL, SOCIAL } from "../content/site";
import imagesJson from "../content/images.json";
import REVIEWS from "../content/en/reviews";
import DONATE from "../content/en/donate";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { siDiscord, siInstagram, siTiktok, siYoutube } from "simple-icons";

export interface ImageInfo { w: number; h: number; widths: number[]; og?: string; video?: string }
export const IMAGES = imagesJson as Record<string, ImageInfo>;

export type Ui = typeof import("../content/en/ui").default;

export interface Ctx {
  ui: Ui;
  /** Hash appended to CSS/JS URLs so browsers can cache them for a year. */
  v: Record<string, string>;
  /** Every image used by the page being rendered (for the image sitemap). */
  used: Set<string>;
}

/* ---------- helpers ---------- */

export const attr = (s: string) =>
  s.replace(/&(?!(?:[a-z]+|#\d+);)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const text = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+);)/gi, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const isExternal = (href: string) => /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);

/** href plus target/rel for links that leave the site. */
export function linkAttrs(href: string): string {
  return `href="${attr(href)}"` + (isExternal(href) ? ' target="_blank" rel="noopener"' : "");
}

export const absolute = (path: string) => (/^https?:/.test(path) ? path : SITE_URL + path);
export const pageUrl = (slug: string, prefix = "") => SITE_URL + prefix + "/" + slug;

export function img(name: string): ImageInfo {
  const info = IMAGES[name];
  if (!info) throw new Error(`Unknown image "${name}" (not in content/images.json)`);
  return info;
}
export const imgUrl = (name: string, w: number) => `/assets/img/${name}-${w}.webp`;
export const largest = (name: string) => imgUrl(name, Math.max(...img(name).widths));

interface ImgOpts { alt: string; sizes: string; cls?: string; eager?: boolean; ctx: Ctx; extra?: string }
export function picture(name: string, o: ImgOpts): string {
  const info = img(name);
  o.ctx.used.add(name);
  const srcset = info.widths.map((w) => `${imgUrl(name, w)} ${w}w`).join(", ");
  const fallback = info.widths.find((w) => w >= 900) ?? Math.max(...info.widths);
  const loading = o.eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img${o.cls ? ` class="${o.cls}"` : ""} src="${imgUrl(name, fallback)}" srcset="${srcset}" sizes="${o.sizes}" width="${info.w}" height="${info.h}" alt="${attr(o.alt)}"${loading} decoding="async"${o.extra ?? ""}>`;
}

/** Videos are cached for 30 days: a hash of the file in the URL makes browsers fetch a re-cut one at once. */
const videoUrl = (p: string) => p + "?v=" + createHash("sha1").update(readFileSync(new URL("../static" + p, import.meta.url))).digest("hex").slice(0, 10);

/** Image, plus the light video that replaces an old animated GIF (started by site.js). */
export function media(name: string, o: ImgOpts): string {
  const info = img(name);
  const still = picture(name, o);
  if (!info.video) return still;
  return `${still}<video muted loop playsinline preload="none" data-src="${videoUrl(info.video)}" aria-hidden="true" tabindex="-1"></video>`;
}

const ICONS: Record<string, { path: string }> = {
  tiktok: siTiktok, instagram: siInstagram, youtube: siYoutube, discord: siDiscord,
};

function button(a: Action, extraCls = ""): string {
  const style = a.style ?? "primary";
  const give = a.href === "/donate" && style === "primary" ? " btn--give" : "";
  const cls = `btn btn--${style}${give}${extraCls ? " " + extraCls : ""}`;
  if (!a.href || style === "soon") return `<span class="${cls}">${a.text}</span>`;
  const play = /^play now$/i.test(a.text) ? PLAY_LINKS[a.href] : undefined;
  const stores = play ? (["pc", "android", "ios"] as const).filter((k) => play[k]).map((k) => ` data-play-${k}="${attr(play[k]!)}"`).join("") : "";
  return `<a class="${cls}" ${linkAttrs(a.href)}${stores}>${a.text}</a>`;
}

/* ---------- blocks ---------- */

const CARD_SIZES: Record<number, string> = {
  1: "(max-width: 600px) calc(100vw - 2.5rem), 384px",
  2: "(max-width: 600px) calc(100vw - 2.5rem), 352px",
  3: "(max-width: 600px) calc(100vw - 2.5rem), (max-width: 960px) calc(50vw - 2.5rem), 360px",
  4: "(max-width: 600px) calc(100vw - 2.5rem), (max-width: 960px) calc(50vw - 2.5rem), 270px",
};

function card(c: Card, columns: number, ctx: Ctx): string {
  const image = media(c.img, { alt: c.alt, sizes: CARD_SIZES[columns], ctx });
  const mediaHtml = c.href
    ? `<a class="card__media media" ${linkAttrs(c.href)}>${image}</a>`
    : `<div class="card__media media">${image}</div>`;
  const body = [c.action ? button(c.action, /wishlist/i.test(c.action.text) ? "btn--wish" : "") : "", c.title ? `<${c.title.tag} class="card__title">${c.title.html}</${c.title.tag}>` : ""].join("");
  return `<li class="card reveal">${mediaHtml}${body ? `<div class="card__body">${body}</div>` : ""}</li>`;
}

export function block(b: Block, ctx: Ctx, narrow: boolean): string {
  switch (b.type) {
    case "heading":
      return `<${b.tag} class="reveal${b.center ? " is-center" : ""}">${b.html}</${b.tag}>`;
    case "p": {
      const cls = ["reveal", b.center && "is-center", b.lead && "lead", b.lead && b.strong && "lead--title"].filter(Boolean).join(" ");
      return `<p class="${cls}">${b.strong ? `<strong>${b.html}</strong>` : b.html}</p>`;
    }
    case "ul":
      return `<ul class="list reveal">${b.items.map((i) => `<li>${b.strong ? `<strong>${i}</strong>` : i}</li>`).join("")}</ul>`;
    case "image": {
      const sizes = b.shape === "full" ? "100vw" : b.shape === "square" ? "(max-width: 600px) calc(100vw - 2.5rem), 448px" : narrow ? "(max-width: 800px) calc(100vw - 2.5rem), 736px" : "(max-width: 1180px) calc(100vw - 3rem), 1120px";
      const inner = media(b.img, { alt: b.alt, sizes, ctx });
      const wrapped = b.href ? `<a class="media" ${linkAttrs(b.href)}>${inner}</a>` : `<div class="media">${inner}</div>`;
      return `<figure class="figure figure--${b.shape ?? "wide"} reveal">${wrapped}</figure>`;
    }
    case "showcase": {
      const sizes = narrow ? "(max-width: 800px) calc(100vw - 2.5rem), 736px" : "(max-width: 1180px) calc(100vw - 3rem), 1120px";
      const slides = b.items.map((s, i) => {
        // Square covers and portrait images are shown whole on a blurred copy of themselves.
        const fit = img(s.img).w / img(s.img).h < 1.4 ? "contain" : "cover";
        const back = fit === "contain" ? picture(s.img, { alt: "", sizes, ctx, cls: "showcase__back", extra: ' aria-hidden="true"' }) : "";
        const inner = back + media(s.img, { alt: s.alt, sizes, ctx });
        const hidden = i ? ' tabindex="-1"' : "";
        const box = s.href ? `<a class="media" ${linkAttrs(s.href)}${hidden}>${inner}</a>` : `<div class="media">${inner}</div>`;
        return `<li class="showcase__slide showcase__slide--${fit}${i ? "" : " is-active"}"${i ? ' aria-hidden="true"' : ""}>${box}</li>`;
      }).join("");
      const dots = b.items.map((s, i) => `<button type="button" aria-label="${attr(s.alt)}"${i ? "" : ' aria-current="true"'}></button>`).join("");
      return `<figure class="figure figure--wide showcase reveal" data-showcase><ul class="showcase__track">${slides}</ul><div class="showcase__dots">${dots}</div></figure>`;
    }
    case "cards": {
      const cols = Math.min(b.columns ?? 3, b.items.length) as 1 | 2 | 3 | 4;
      return `<ul class="cards cards--${cols}">${b.items.map((c) => card(c, cols, ctx)).join("")}</ul>`;
    }
    case "gallery":
      return `<ul class="gallery">${b.items
        .map((g) => `<li class="reveal"><figure>${picture(g.img, { alt: g.alt, sizes: "(max-width: 960px) calc(50vw - 2rem), 265px", ctx })}<figcaption>${g.caption}</figcaption></figure></li>`)
        .join("")}</ul>`;
    case "video":
      return `<div class="yt reveal"><a href="https://www.youtube.com/watch?v=${b.youtube}" target="_blank" rel="noopener" data-yt="${b.youtube}" data-title="${attr(b.title)}" aria-label="${attr(ctx.ui.playVideo + ": " + b.title)}">${b.img ? picture(b.img, { alt: b.title, sizes: "(max-width: 960px) 92vw, 680px", ctx }) : `<img src="https://i.ytimg.com/vi/${b.youtube}/hqdefault.jpg" width="480" height="360" alt="${attr(b.title)}" loading="lazy" decoding="async">`}<span class="yt__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></a></div>`;
    case "reviews":
      return reviewsList();
    case "stats": {
      // Same figures and labels as the counters of /donate (owner, 2026-12-09).
      const released = DONATE.games.items.filter((g) => g.status === "released").length;
      const items = DONATE.community.stats.map((s) => `<li data-home-stat="${s.key}"${s.key === "gamesReleased" ? ` data-count="${released}"` : ""}><span class="home-stats__value">—</span><span class="home-stats__label">${s.label}</span></li>`).join("");
      return `<div class="home-stats reveal" data-home-stats data-pending><ul>${items}</ul></div>`;
    }
    case "social":
      return socialList(b.networks, ctx, "reveal");
    case "actions":
      return `<div class="actions reveal">${b.items.map((a) => button(a)).join("")}</div>`;
  }
}

/** Real player reviews (content/en/reviews.ts): stars, quote, name and a link to the store page. */
export function reviewsList(): string {
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  return `<ul class="reviews" data-swipe>${REVIEWS.items
    .map((r) => `<li class="review reveal"><figure><p class="review__stars" role="img" aria-label="${attr(REVIEWS.starsLabel.replace("{n}", String(r.stars)))}">${Array.from({ length: 5 }, (_, i) => `<span${i < r.stars ? ' class="is-on"' : ""}>${star}</span>`).join("")}</p><blockquote><p>“${r.quote}”</p></blockquote><figcaption><strong>${r.author}</strong><a href="${attr(r.href)}" target="_blank" rel="noopener">${r.source}</a></figcaption></figure></li>`)
    .join("")}</ul>`;
}

export function socialList(networks: string[], ctx: Ctx, cls = ""): string {
  return `<ul class="social${cls ? " " + cls : ""}">${networks
    .map((n) => {
      const s = SOCIAL[n];
      if (!s) throw new Error("Unknown social network " + n);
      return `<li><a href="${attr(s.url)}" target="_blank" rel="noopener" aria-label="${attr(s.name + " " + ctx.ui.newTab)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n].path}"/></svg></a></li>`;
    })
    .join("")}</ul>`;
}

function section(s: Section, ctx: Ctx): string {
  const tone = s.tone ?? "paper";
  if (tone === "intro") return introSection(s, ctx);
  const bg = s.bg ? picture(s.bg, { alt: s.bgAlt ?? "", sizes: "100vw", cls: "section__bg", ctx }) : "";
  const narrow = s.narrow ?? false;
  return `<section class="section section--${tone}"${s.id ? ` id="${s.id}"` : ""}>${bg}<div class="container${narrow ? " container--narrow" : ""} flow">${s.blocks.map((b) => block(b, ctx, narrow)).join("\n")}</div></section>`;
}

/** Home intro like the /donate hero (owner, 2026-12-09): the photo across the whole width, the text on its dark
 *  left side, and the figures (the "stats" block and what follows it) right below on the same dark background. */
function introSection(s: Section, ctx: Ctx): string {
  const split = s.blocks.findIndex((b) => b.type === "stats");
  const top = split < 0 ? s.blocks : s.blocks.slice(0, split);
  const below = split < 0 ? [] : s.blocks.slice(split);
  const video = top.find((b) => b.type === "video");
  const text = top.filter((b) => b !== video).map((b) => block(b, ctx, true)).join("\n");
  const figures = below.length ? `<div class="container intro__figures">${below.map((b) => block(b, ctx, false)).join("\n")}</div>` : "";
  // With a video (owner 2026-12-24: our video instead of the photo): text on the left, the video on the right.
  if (video) return `<section class="section section--intro section--intro-video"${s.id ? ` id="${s.id}"` : ""}><div class="container intro__split"><div class="intro__content flow">${text}</div><div class="intro__video">${block(video, ctx, false)}</div></div>${figures}</section>`;
  if (!s.bg) throw new Error("Section tone intro needs bg or a video block");
  const photo = picture(s.bg, { alt: s.bgAlt ?? "", sizes: "100vw", cls: "intro__bg", ctx });
  return `<section class="section section--intro"${s.id ? ` id="${s.id}"` : ""}><div class="intro__photo">${photo}<div class="intro__shade"></div><div class="container intro__grid"><div class="intro__content flow">${text}</div></div></div>${figures}</section>`;
}

function hero(h: Hero, ctx: Ctx): string {
  const lines = h.lines
    .map((l, i) => {
      const inner = l.em ? `<em>${l.html}</em>` : l.html;
      return `<${l.tag} class="hero-line hero-line--${Math.min(i + 1, 3)} reveal">${inner}</${l.tag}>`;
    })
    .join("\n");
  const action = h.action ? button(h.action, "reveal") : "";
  return `<section class="page-hero${h.full ? " page-hero--full" : ""}${h.side ? " page-hero--side" : ""}${h.right ? " page-hero--right" : ""}"${h.focus ? ` style="--focus: ${h.focus}"` : ""}>
<div class="page-hero__media">${media(h.img, { alt: h.alt, sizes: "100vw", eager: true, ctx })}</div>
<div class="page-hero__shade" aria-hidden="true"></div>
<div class="container page-hero__content">
${lines}
${action}
</div>
</section>`;
}

export function pageBody(p: Page, ctx: Ctx): string {
  return hero(p.hero, ctx) + "\n" + p.sections.map((s) => section(s, ctx)).join("\n");
}

/* ---------- structured data ---------- */

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": SITE_URL + "/#organization",
    name: SITE_NAME,
    url: SITE_URL + "/",
    logo: SITE_URL + "/logo.png",
    email: EMAIL,
    founder: [
      { "@type": "Person", name: "Pau Sabé" },
      { "@type": "Person", name: "Joan Sabé" },
    ],
    sameAs: Object.values(SOCIAL).map((s) => s.url),
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function videoGameLd(gameKey: string, url: string, description: string, lang: string) {
  const g = GAMES[gameKey];
  if (!g) throw new Error("Unknown game " + gameKey);
  return {
    "@type": "VideoGame",
    name: g.name,
    url,
    description,
    image: absolute(largest(g.image)),
    gamePlatform: g.platforms,
    inLanguage: lang,
    author: { "@id": SITE_URL + "/#organization" },
    publisher: { "@id": SITE_URL + "/#organization" },
    sameAs: g.links,
  };
}

/* ---------- layout ---------- */

const MENU_ICON = `<svg class="icon-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`;

export interface LayoutOpts {
  ctx: Ctx;
  lang: string;
  dir: string;
  ogLocale: string;
  title: string;
  description: string;
  canonical: string;
  /** Path of the page itself, to mark the current menu entry. */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: { url: string; w: number; h: number; alt: string };
  jsonLd: object[];
  body: string;
  bodyClass?: string;
  head?: string;
  scripts?: string;
  footerNote?: string;
  robots?: string;
  /** Markup placed after the footer (the donation dialog). */
  afterFooter?: string;
}

export function layout(o: LayoutOpts): string {
  const { ui, v } = o.ctx;
  const nav = [...ui.nav, ui.donateNav];
  const current = (href: string) => (href === o.path ? ' aria-current="page"' : "");
  const navItems = nav
    .map((n) => `<li><a href="${n.href}"${n === ui.donateNav ? ' class="site-nav__donate"' : ""}${current(n.href)}>${n.text}</a></li>`)
    .join("");
  const footerItems = nav.map((n) => `<li><a href="${n.href}">${n.text}</a></li>`).join("");
  const logo = (cls: string, size: number) =>
    `<img${cls} src="/assets/img/logo-flame-64.webp" srcset="/assets/img/logo-flame-64.webp 64w, /assets/img/logo-flame-192.webp 192w" sizes="${size}px" width="${size}" height="${size}" alt="${attr(ui.logoAlt)}">`;
  const og = o.ogImage;
  const ld = { "@context": "https://schema.org", "@graph": o.jsonLd };
  return `<!doctype html>
<html lang="${o.lang}" dir="${o.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${text(o.title)}</title>
<meta name="description" content="${attr(o.description)}">
${o.robots ? `<meta name="robots" content="${o.robots}">\n` : ""}<link rel="canonical" href="${o.canonical}">
<meta name="theme-color" content="#1c110b">
<link rel="icon" href="/favicon.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:locale" content="${o.ogLocale}">
<meta property="og:title" content="${attr(o.ogTitle ?? o.title)}">
<meta property="og:description" content="${attr(o.ogDescription ?? o.description)}">
<meta property="og:url" content="${o.canonical}">
${og ? `<meta property="og:image" content="${absolute(og.url)}">
<meta property="og:image:width" content="${og.w}">
<meta property="og:image:height" content="${og.h}">
<meta property="og:image:alt" content="${attr(og.alt)}">
` : ""}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/cormorant-garamond-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${v["site.css"]}">
${o.head ?? ""}<script>document.documentElement.classList.add('js');if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-reveal')}</script>
<script src="/assets/site.js?v=${v["site.js"]}" defer></script>
${o.scripts ?? ""}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body${o.bodyClass ? ` class="${o.bodyClass}"` : ""}>
<a class="skip" href="#main">${ui.skip}</a>
<div class="topbar"><p class="container">${ui.tagline}</p></div>
<header class="site-header">
<div class="container site-header__inner">
<a class="brand" href="${ui.brandHref}">${logo("", 40)}<span>${ui.brand}</span></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-open="${attr(ui.menu)}" data-close="${attr(ui.closeMenu)}">${MENU_ICON}<span data-label>${ui.menu}</span></button>
<nav class="site-nav" id="site-nav" aria-label="${attr(ui.mainNav)}"><ul>${navItems}</ul></nav>
</div>
</header>
<main id="main">
${o.body}
</main>
<footer class="site-footer">
<div class="container">
<div class="site-footer__top">
<a class="brand" href="/">${logo("", 44)}<span>${SITE_NAME}</span></a>
<div class="site-footer__contact">
<a class="site-footer__mail" href="mailto:${EMAIL}">${EMAIL}</a>
${socialList(Object.keys(SOCIAL), o.ctx)}
</div>
</div>
<nav class="site-footer__nav" aria-label="${attr(ui.footerNav)}"><ul>${footerItems}</ul></nav>
<div class="site-footer__meta"><span>© <span id="year">${new Date().getFullYear()}</span> ${ui.copyright}</span><a href="${ui.privacy.href}">${ui.privacy.text}</a>${o.footerNote ? `<span>${o.footerNote}</span>` : ""}</div>
</div>
</footer>
${o.afterFooter ?? ""}</body>
</html>
`;
}
