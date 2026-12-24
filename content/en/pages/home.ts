import type { Page } from "../../../build-site/types";
import { STEAM, STORE } from "../../site";

const home: Page = {
  id: "home",
  slug: "",
  title: "Christian Games & Bible Games | Bible Games Project",
  description: "Interactive Bible-based video games for kids, families, churches, and youth groups, made by Christian indie developers to bring the Bible to life through gameplay.",
  breadcrumb: "Christian Games | Church Games",
  // Link previews keep the True Christ picture (it has its own 1200×630 version).
  ogImage: "home-true-christ-landscape",
  hero: {
    // Owner 2026-12-24: his reel of our games and of Pau and Joan at work (was the True Christ clip, still on /shop).
    img: "home-reel",
    alt: "Scenes from our Bible video games, and Pau Sabé and Joan Sabé at work",
    lines: [
      { tag: "h1", html: "Christian Games" },
      { tag: "h1", html: "| Church Games |" },
      { tag: "h1", html: "Interactive Bible-based video games for kids, families, churches, and youth groups.", em: true },
    ],
    // Added at the owner's request (2026-12-02).
    action: { text: "See our games", href: "#games", style: "primary" },
    // Fills the whole first screen like the /donate hero (owner, 2026-12-09).
    full: true,
  },
  sections: [
    // Like the /donate hero + "Our community" (owner, 2026-12-09): the photo of Pau and Joan across the width, the two
    // paragraphs on its dark left side and the 3 figures of /donate (owner said yes 2026-12-09) right below in the
    // same dark block. No heading: the home's headings stay as on the old site.
    {
      id: "community",
      tone: "intro",
      // Owner 2026-12-24: our video (his own thumbnail) instead of the photo of Pau and Joan; it plays here, from YouTube.
      blocks: [
        { type: "video", youtube: "PRUG_C4V65Q", title: "Two brothers making games for Christ", img: "two-brothers-video" },
        { type: "p", html: "We are Pau Sabé and Joan Sabé, <strong>Christian indie developers </strong>creating interactive Bible-based video games that bring the Bible to life through gameplay.", lead: true },
        { type: "p", html: "<strong>Our mission is to help players explore Scripture</strong> through engaging Christian games designed for learning, reflection, and entertainment.", lead: true },
        { type: "stats" },
      ],
    },
    {
      id: "games",
      tone: "sand",
      blocks: [
        { type: "p", html: "Featured Christian Games", strong: true, center: true, lead: true },
        {
          type: "cards",
          columns: 3,
          items: [
            { img: "didactic-jesus-cover", alt: "Didactic Jesus Game cover: Jesus with an outstretched hand above a seaside village", href: "/didactic-jesus", action: { text: "PLAY NOW", href: "/didactic-jesus" } },
            { img: "the-lost-sheep-cover", alt: "The Lost Sheep cover: Jesus embracing a lamb among red trees", href: "/the-lost-sheep", action: { text: "PLAY NOW", href: "/the-lost-sheep" } },
            { img: "bible-unlocked-cover", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "PLAY NOW", href: "/bible-unlocked" } },
            { img: "eden-to-heaven-cover", alt: "Eden to Heaven cover: Adam in the Garden of Eden and Jesus walking toward a cross", href: STEAM.edenToHeaven, action: { text: "ADD TO YOUR WISHLIST", href: STEAM.edenToHeaven } },
            { img: "testalume-cover", alt: "Testalume cover: a smiling flame character with three crosses on a hill", href: "/youth-group-games", action: { text: "COMING SOON", href: "/youth-group-games", style: "outline" } },
            { img: "bibledoo-cover", alt: "Bibledoo cover: a family playing a Bible board game at home", href: STORE.bibledooOnline, action: { text: "PLAY NOW", href: STORE.bibledooOnline } },
            { img: "bible-trivia-run-cover", alt: "Bible Trivia Run cover: a white-bearded elder running past the game title", href: "/bible-trivia-run", action: { text: "PLAY NOW", href: "/bible-trivia-run" } },
            { img: "exodus-survivors-cover", alt: "Exodus Survivors cover: Moses leading his people through the parted Red Sea", href: STEAM.exodusSurvivors, action: { text: "ADD TO YOUR WISHLIST", href: STEAM.exodusSurvivors } },
            { img: "true-christ-cover-2026", alt: "True Christ cover: Jesus on a hilltop looking out over valleys, mountains and a town", href: STEAM.trueChrist, action: { text: "ADD TO YOUR WISHLIST", href: STEAM.trueChrist } },
          ],
        },
        { type: "actions", items: [{ text: "SUPPORT THE MISSION", href: "/donate", style: "primary" }] },
      ],
    },
    // Real player reviews (owner said yes on 2026-12-09). A <p> title like "Featured Christian Games", so no heading is added.
    {
      id: "reviews",
      blocks: [
        { type: "p", html: "What players say", strong: true, center: true, lead: true },
        { type: "reviews" },
      ],
    },
    {
      tone: "night",
      narrow: true,
      blocks: [
        { type: "p", html: "Our games can be used for: Sunday School lessons, Youth group activities, Family Bible study, Christian education.", strong: true, center: true, lead: true },
        { type: "p", html: "Follow us for new Christian games, updates, and releases.", strong: true, center: true },
        { type: "social", networks: ["tiktok", "instagram", "youtube", "discord"] },
      ],
    },
  ],
};

export default home;

/** Same content at its old address; its canonical points to the home page. */
export const homeAlias: Page = { ...home, id: "home-alias", slug: "christian-games-church-games", canonical: "home", sitemap: false };
