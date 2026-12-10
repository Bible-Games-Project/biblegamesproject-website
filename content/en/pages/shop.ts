import type { Page } from "../../../build-site/types";
import { BOOKS } from "../../site";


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
        // Only released games (owner, 2026-12-10), with their current covers.
        { type: "cards", columns: 4, items: [
          { img: "bible-unlocked-cover", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "PLAY NOW", href: "/bible-unlocked" }, title: { tag: "h3", html: "Bible Unlocked" } },
          { img: "the-lost-sheep-cover", alt: "The Lost Sheep cover: Jesus embracing a lamb among red trees", href: "/the-lost-sheep", action: { text: "PLAY NOW", href: "/the-lost-sheep" }, title: { tag: "h3", html: "The Lost Sheep" } },
          { img: "didactic-jesus-cover", alt: "Didactic Jesus Game cover: Jesus with an outstretched hand above a seaside village", href: "/didactic-jesus", action: { text: "PLAY NOW", href: "/didactic-jesus" }, title: { tag: "h3", html: "Didactic Jesus" } },
          { img: "bible-trivia-run-cover", alt: "Bible Trivia Run cover: a white-bearded elder running past the game title", href: "/bible-trivia-run", action: { text: "PLAY NOW", href: "/bible-trivia-run" }, title: { tag: "h3", html: "Bible Trivia Run" } },
        ] },
      ],
    },
    // Joan's books on Amazon (owner asked for a Books section, 2026-12-09). Covers from the Amazon pages.
    {
      id: "books",
      blocks: [
        { type: "heading", tag: "h2", html: "Books", center: true },
        { type: "cards", columns: 3, items: [
          { img: "book-gospi-story-of-jesus", alt: "Gospi Kids – The Story of Jesus book cover: Jesus in the river Jordan with a dove above him", href: BOOKS.gospiStoryOfJesus, action: { text: "Buy on Amazon", href: BOOKS.gospiStoryOfJesus }, title: { tag: "h3", html: "Gospi Kids – The Story of Jesus" } },
          { img: "book-gospi-birth-of-jesus", alt: "Gospi Kids: The Birth of Jesus book cover: Mary and Joseph with baby Jesus in the manger", href: BOOKS.gospiBirthOfJesus, action: { text: "Buy on Amazon", href: BOOKS.gospiBirthOfJesus }, title: { tag: "h3", html: "Gospi Kids: The Birth of Jesus" } },
          { img: "book-adam-and-eve", alt: "Adam and Eve: Growing Up with the Bible book cover: Adam and Eve under a tree in the Garden of Eden", href: BOOKS.adamAndEve, action: { text: "Buy on Amazon", href: BOOKS.adamAndEve }, title: { tag: "h3", html: "Adam and Eve: Growing Up with the Bible" } },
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
