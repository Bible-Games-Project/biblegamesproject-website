// Builds the static site into dist/: one HTML file per page and language, plus sitemap.xml,
// robots.txt and the Cloudflare Pages _redirects and _headers files.
// Usage: bun run build
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { Page } from "./types";
import { LANGUAGES, SITE_URL } from "../content/site";
import en from "../content/en";
import {
  IMAGES, absolute, breadcrumbLd, largest, layout, organizationLd, pageBody, videoGameLd, type Ctx,
} from "./render";
import { donateBody, donateDialog } from "./donate";
import { supporterBody } from "./supporter";
import privacy from "../content/en/privacy";

const ROOT = path.join(import.meta.dir, "..");
const DIST = path.join(ROOT, "dist");
const STATIC = path.join(ROOT, "static");

const CONTENT: Record<string, typeof en> = { en };

/** 301 redirects from old addresses (old site, retired pages). */
const REDIRECTS: [string, string][] = [
  ["/game-2-the-lost-sheep", "/the-lost-sheep"],
  ["/game-3-true-christ", "/true-christ"],
  // Old Google Sites addresses Search Console still lists as 404 (owner's report, 2026-12-14).
  ["/game-1-didactic-jesus", "/didactic-jesus"],
  ["/home", "/"],
  ["/church-christian-game-development", "/donate"],
  // The rewards page was /supporter until 2026-12-10 (owner renamed it so it does not mix with the Supporter level).
  ["/supporter", "/rewards"],
];

/* ---------- start clean, copy static files ---------- */

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(STATIC, DIST, { recursive: true });

const hash = (file: string) => crypto.createHash("sha1").update(fs.readFileSync(path.join(STATIC, file))).digest("hex").slice(0, 10);
const v: Record<string, string> = {
  "site.css": hash("assets/site.css"),
  "site.js": hash("assets/site.js"),
  "donate.css": hash("assets/donate/donate.css"),
  "config.js": hash("assets/donate/config.js"),
  "page.js": hash("assets/donate/page.js"),
  "donate.js": hash("assets/donate/donate.js"),
  "supporter.js": hash("assets/donate/supporter.js"),
};

interface SitemapEntry { loc: string; images: string[] }
const sitemap: SitemapEntry[] = [];

function write(rel: string, html: string) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const fileFor = (prefix: string, slug: string) => path.join(prefix, slug === "" ? "index.html" : slug + ".html");

/* ---------- pages ---------- */

for (const lang of LANGUAGES) {
  const content = CONTENT[lang.code];
  if (!content) throw new Error("No content for language " + lang.code);
  const { ui, pages, donate } = content;
  const urlOf = (slug: string) => SITE_URL + lang.prefix + "/" + slug;
  const home = { name: ui.home, url: urlOf("") };
  const org = organizationLd();

  const byId = new Map<string, Page>(pages.map((p) => [p.id, p]));

  for (const page of pages) {
    const ctx: Ctx = { ui, v, used: new Set() };
    const body = pageBody(page, ctx);
    const canonicalPage = page.canonical ? byId.get(page.canonical)! : page;
    const canonical = urlOf(canonicalPage.slug);
    const isHome = canonicalPage.slug === "";
    const url = urlOf(page.slug);

    const ld: object[] = [org];
    if (isHome) ld.push({ "@type": "WebSite", "@id": SITE_URL + "/#website", name: "Bible Games Project", url: SITE_URL + "/", inLanguage: lang.hreflang, publisher: { "@id": SITE_URL + "/#organization" } });
    if (page.game) ld.push(videoGameLd(page.game, canonical, page.description, lang.hreflang));
    if (!isHome) ld.push(breadcrumbLd([home, { name: page.breadcrumb, url: canonical }]));

    const ogName = page.ogImage ?? page.hero.img;
    const ogInfo = IMAGES[ogName];
    const ogImage = ogInfo.og
      ? { url: ogInfo.og, w: 1200, h: 630, alt: page.ogImage ? page.hero.alt : page.hero.alt }
      : { url: largest(ogName), w: ogInfo.w, h: ogInfo.h, alt: page.hero.alt };

    write(fileFor(lang.prefix, page.slug), layout({
      ctx, lang: lang.hreflang, dir: lang.dir, ogLocale: ui.ogLocale,
      title: page.title, description: page.description, canonical,
      path: lang.prefix + "/" + page.slug,
      ogImage, jsonLd: ld, body,
    }));

    if (page.sitemap !== false) {
      sitemap.push({ loc: url, images: [...ctx.used].filter((n) => n !== "logo-flame").map((n) => absolute(largest(n))) });
    }
  }

  /* ---------- donate ---------- */
  {
    const ctx: Ctx = { ui, v, used: new Set() };
    const canonical = urlOf(donate.slug);
    write(fileFor(lang.prefix, donate.slug), layout({
      ctx, lang: lang.hreflang, dir: lang.dir, ogLocale: ui.ogLocale,
      title: donate.title, description: donate.description, canonical,
      path: lang.prefix + "/" + donate.slug,
      ogTitle: donate.ogTitle, ogDescription: donate.ogDescription,
      ogImage: { url: "/assets/donate/og.jpg", w: 1200, h: 630, alt: donate.ogTitle },
      jsonLd: [org, breadcrumbLd([home, { name: donate.breadcrumb, url: canonical }])],
      body: donateBody(donate, ctx),
      bodyClass: "page-donate",
      head: `<link rel="preload" href="/assets/img/pau-and-joan-office-1280.webp" as="image" fetchpriority="high" media="(min-width: 601px)">\n<link rel="preload" href="/assets/img/pau-and-joan-office-640.webp" as="image" fetchpriority="high" media="(max-width: 600px)">\n<link rel="stylesheet" href="/assets/donate/donate.css?v=${v["donate.css"]}">\n`,
      scripts: ["config.js", "page.js", "donate.js"].map((f) => `<script src="/assets/donate/${f}?v=${v[f]}" defer></script>\n`).join(""),
      footerNote: donate.footerNote,
      afterFooter: donateDialog(donate),
    }));
    sitemap.push({
      loc: canonical,
      images: [...ctx.used].map((n) => absolute(largest(n))),
    });
  }

  /* ---------- /rewards (English only for now; not indexed, not in the sitemap) ---------- */
  if (lang.code === "en") {
    const ctx: Ctx = { ui, v, used: new Set() };
    const s = donate.supporter;
    write(fileFor(lang.prefix, s.slug), layout({
      ctx, lang: lang.hreflang, dir: lang.dir, ogLocale: ui.ogLocale,
      title: s.title, description: s.description,
      canonical: urlOf(s.slug), path: lang.prefix + "/" + s.slug, robots: "noindex", jsonLd: [org],
      body: supporterBody(donate),
      bodyClass: "page-supporter",
      head: `<link rel="stylesheet" href="/assets/donate/donate.css?v=${v["donate.css"]}">\n`,
      scripts: `<script src="/assets/donate/supporter.js?v=${v["supporter.js"]}" defer></script>\n`,
    }));
  }

  /* ---------- /privacy (English only for now; owner asked for it 2026-12-10; not in the sitemap) ---------- */
  if (lang.code === "en") {
    const ctx: Ctx = { ui, v, used: new Set() };
    const p = privacy;
    const para = (b: string | string[]) => typeof b === "string" ? `<p>${b}</p>` : `<ul>${b.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    write(fileFor(lang.prefix, p.slug), layout({
      ctx, lang: lang.hreflang, dir: lang.dir, ogLocale: ui.ogLocale,
      title: p.title, description: p.description,
      canonical: urlOf(p.slug), path: lang.prefix + "/" + p.slug, jsonLd: [org],
      body: `<section class="section section--paper privacy"><div class="container container--narrow flow"><h1>${p.h1}</h1><p class="privacy__updated">${p.updated}</p><p class="lead">${p.lead}</p>${p.sections.map((s) => `<h2>${s.h2}</h2>${s.body.map(para).join("")}`).join("")}</div></section>`,
    }));
  }

  /* ---------- 404 (English only: Cloudflare serves /404.html for every unknown address) ---------- */
  if (lang.code === "en") {
    const ctx: Ctx = { ui, v, used: new Set() };
    write("404.html", layout({
      ctx, lang: lang.hreflang, dir: lang.dir, ogLocale: ui.ogLocale,
      title: `${ui.notFoundTitle} | Bible Games Project`, description: ui.notFoundText,
      canonical: SITE_URL + "/404", path: "/404", robots: "noindex", jsonLd: [org],
      body: `<section class="section section--paper not-found"><div class="container container--narrow flow"><h1>${ui.notFoundTitle}</h1><p class="lead">${ui.notFoundText}</p><p><a class="btn btn--primary" href="/">${ui.notFoundHome}</a></p></div></section>`,
    }));
  }
}

/* ---------- sitemap.xml, robots.txt ---------- */

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.map((e) => `  <url>
    <loc>${esc(e.loc)}</loc>
${[...new Set(e.images)].map((i) => `    <image:image><image:loc>${esc(i)}</image:loc></image:image>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

/* ---------- Cloudflare Pages: redirects and cache headers ---------- */

fs.writeFileSync(path.join(DIST, "_redirects"), REDIRECTS.map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n");

// The *.pages.dev copies (previews) must never be indexed: only the real domain counts for Google.
fs.writeFileSync(path.join(DIST, "_headers"), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/*.css
  Cache-Control: public, max-age=31536000, immutable

/assets/*.js
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=2592000

/assets/video/*
  Cache-Control: public, max-age=2592000

/data/*
  Cache-Control: no-cache
`);

/* ---------- checks ---------- */

const htmlFiles = fs.readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, f), "utf8");
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) throw new Error(`${f}: image without alt: ${m[0]}`);
  }
  for (const m of html.matchAll(/\s(?:src|href)="(\/[^"?#]*)/g)) {
    const p = m[1];
    if (p === "/" || p.startsWith("//") || p.startsWith("/api/")) continue; // /api/ = rewards bot (functions/)
    const exists = fs.existsSync(path.join(DIST, p)) || fs.existsSync(path.join(DIST, p + ".html")) || REDIRECTS.some(([from]) => from === p);
    if (!exists) throw new Error(`${f}: broken internal link ${p}`);
  }
}
console.log(`Built ${htmlFiles.length} pages and ${sitemap.length} sitemap entries into dist/`);
