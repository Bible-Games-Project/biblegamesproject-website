// Shapes of the content files in content/. Text fields may contain simple inline HTML
// (<strong>, <em>, <a href>) exactly as on the original site.

export type HeadingTag = "h1" | "h2" | "h3";

/** A button or link label. href undefined = shown as a label, not a link. */
export interface Action { text: string; href?: string; style?: "primary" | "outline" | "soon" | "light" }

export type Block =
  | { type: "heading"; tag: HeadingTag; html: string; center?: boolean }
  | { type: "p"; html: string; center?: boolean; strong?: boolean; lead?: boolean }
  | { type: "ul"; items: string[]; strong?: boolean }
  | { type: "image"; img: string; alt: string; href?: string; shape?: "wide" | "square" | "full" }
  /** Wide frame that fades from one image (or light video) to the next, like a slideshow GIF. */
  | { type: "showcase"; items: { img: string; alt: string; href?: string }[] }
  | { type: "cards"; items: Card[]; columns?: 2 | 3 | 4 }
  | { type: "gallery"; items: { img: string; alt: string; caption: string }[] }
  /** img: our own thumbnail (content/images.json) instead of YouTube's. */
  | { type: "video"; youtube: string; title: string; img?: string }
  /** Player reviews from content/en/reviews.ts. */
  | { type: "reviews" }
  /** The 3 community figures of /donate (filled in by site.js from data/stats.json; hidden until there is a figure). */
  | { type: "stats" }
  | { type: "social"; networks: string[] }
  | { type: "actions"; items: Action[] };

export interface Card {
  img: string;
  alt: string;
  href?: string;          // link on the image
  action?: Action;        // button under the image
  title?: { tag: HeadingTag; html: string }; // heading after the button (shop)
}

export interface HeroLine { tag: HeadingTag | "p"; html: string; em?: boolean }

export interface Hero {
  img: string;            // key in content/images.json
  alt: string;
  lines: HeroLine[];
  action?: Action;
  focus?: string;         // CSS object-position for the background image
  full?: boolean;
  right?: boolean;        // text on the right side on wide screens, so the left of the picture shows (adults: the game on the TV, owner 2026-12-10)
  side?: boolean;         // the image keeps its whole width on the right, not under the text (kids: the Bibledoo title, owner 2026-12-10)         // fills the whole first screen, like the /donate hero (home, owner 2026-12-09)
}

export interface Section {
  id?: string;            // anchor (e.g. "games" for /#games)
  tone?: "paper" | "sand" | "night" | "image" | "intro";
  bg?: string;            // image key for tone "image" and "intro" (home intro: photo like the /donate hero)
  bgAlt?: string;
  narrow?: boolean;       // text column width
  blocks: Block[];
}

export interface Page {
  id: string;             // stable id shared by every language (e.g. "kids")
  slug: string;           // URL path without leading slash ("" = home)
  title: string;          // <title>
  description: string;    // meta description
  breadcrumb: string;     // short name for BreadcrumbList
  canonical?: string;     // id of the page this one is a duplicate of
  game?: string;          // key in games (adds VideoGame structured data)
  ogImage?: string;       // image key (defaults to the hero image)
  hero: Hero;
  sections: Section[];
  sitemap?: boolean;      // default true
}
