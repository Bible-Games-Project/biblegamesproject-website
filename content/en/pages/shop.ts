import type { Page } from "../../../build-site/types";


const page: Page = {
  id: "shop",
  slug: "shop",
  title: "Bible Games Store – Christian Games for PC, Android & iOS",
  description: "Download and explore Christian Bible-based video games for Windows, Android, and iOS, designed for kids, youth groups, adults, and church use.",
  breadcrumb: "Shop",
  hero: {
    img: "home-true-christ-landscape",
    alt: "Jesus walking along a sunny path among trees in the video game True Christ",
    lines: [
      { tag: "h1", html: "Bible Games Store" },
      { tag: "h2", html: "| Christian Video Games &amp; Downloads |" },
      { tag: "h3", html: "Download and explore Christian Bible-based video games for Windows, Android, and iOS." },
    ],
  },
  sections: [
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h2", html: "All Christian Bible Games", center: true },
        { type: "p", html: "Here you can explore and download all our Bible-based video games:", center: true },
        { type: "cards", columns: 4, items: [
          { img: "true-christ-cover-2026", alt: "True Christ cover: Jesus on a hilltop looking out over valleys, mountains and a town", href: "/true-christ", action: { text: "ADD TO YOUR WISHLIST", href: "/true-christ" }, title: { tag: "h3", html: "True Christ" } },
          { img: "bible-unlocked-cover", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "PLAY NOW", href: "/bible-unlocked" }, title: { tag: "h3", html: "Bible Unlocked" } },
          { img: "the-lost-sheep-cover-3", alt: "The Lost Sheep cover: a lamb on a path between red trees", href: "/the-lost-sheep", action: { text: "PLAY NOW", href: "/the-lost-sheep" }, title: { tag: "h3", html: "The Lost Sheep" } },
          { img: "didactic-jesus-cover-3", alt: "Didactic Jesus Game cover: a pixel-art village and a girl in a white coat", href: "/didactic-jesus", action: { text: "PLAY NOW", href: "/didactic-jesus" }, title: { tag: "h3", html: "Didactic Jesus" } },
        ] },
      ],
    },
    {
      tone: "night",
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Christian Video Games to Download", center: true },
        { type: "p", html: "Our games are available for:", strong: true, center: true },
        { type: "p", html: "Windows PC", strong: true, center: true },
        { type: "p", html: "Android devices", strong: true, center: true },
        { type: "p", html: "iOS devices", strong: true, center: true },
        { type: "p", html: "Designed for kids, youth groups, adults, and church use.", strong: true, center: true },
        { type: "social", networks: ["tiktok", "instagram", "youtube", "discord"] },
      ],
    },
  ],
};
export default page;
