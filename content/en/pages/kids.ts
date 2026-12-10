import type { Page } from "../../../build-site/types";
import { STORE } from "../../site";

const page: Page = {
  id: "kids",
  slug: "bible-games-for-kids",
  title: "Bible Games for Kids – Safe & Free Christian Games",
  description: "Interactive Christian Bible games designed for kids, families, and Sunday School learning: free, fun, safe, and educational experiences inspired by Scripture.",
  breadcrumb: "Bible Games for Kids",
  hero: {
    img: "kids-hero-bibledoo-family",
    // The Bibledoo title is part of the picture: keep it next to the text, not under it (owner, 2026-12-10).
    side: true,
    alt: "A family playing the Bibledoo Bible board game together at home",
    lines: [
      { tag: "h1", html: "Bible Games for Kids" },
      { tag: "h2", html: "| Christian Games for Children |" },
      { tag: "h3", html: "Interactive Christian Bible games designed for kids, families, and Sunday School learning.", em: true },
    ],
    action: { text: "DONATE TO SUPPORT THE MISSION", href: "/donate", style: "primary" },
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Safe Bible Games for Kids" },
        { type: "p", html: "We create \"Bibledoo\", free Christian Bible video games suitable for kids, focusing on fun, safe, and educational experiences inspired by Scripture." },
        { type: "p", html: "Our goal is to help children learn Bible stories through interactive gameplay, exploration, and storytelling." },
        { type: "p", html: "It features a wide<strong> variety of Christian games </strong>designed to help children discover and connect with the Bible." },
        { type: "cards", columns: 2, items: [
          { img: "bibledoo-cover", alt: "Bibledoo: a family playing a Bible board game at home", href: STORE.bibledooOnline, action: { text: "Play online", href: STORE.bibledooOnline } },
        ] },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "gallery", items: [
          { img: "bibledoo-dominoes", alt: "Bibledoo Dominoes: children matching Bible dominoes on a wooden table", caption: "Dominoes" },
          { img: "bibledoo-guess-who", alt: "Bibledoo Guess who?: a child playing with a board of Bible characters", caption: "Guess who?" },
          { img: "bibledoo-puzzle", alt: "Bibledoo Puzzle: a child completing a jigsaw of Moses parting the sea", caption: "Puzzle" },
          { img: "bibledoo-game-of-the-goose", alt: "Bibledoo The Game of the Goose: children playing a Bible board game with dice", caption: "The Game of the Goose" },
          { img: "bibledoo-parcheesi", alt: "Bibledoo Parcheesi: a family playing a Bible-themed parcheesi board", caption: "Parcheesi" },
          { img: "bibledoo-what-came-first", alt: "Bibledoo What came first?: Bible story cards placed in order on a map", caption: "What came first?" },
          { img: "bibledoo-memory", alt: "Bibledoo Memory: matching cards of Jesus and Noah's ark", caption: "Memory" },
          { img: "bibledoo-drag-and-drop", alt: "Bibledoo Drag and drop: a child placing animals on Noah's ark on a tablet", caption: "Drag and drop" },
        ] },
      ],
    },
    {
      blocks: [
        { type: "heading", tag: "h2", html: "Featured Games (Kids-Safe)", center: true },
        { type: "p", html: "This section features Christian games that are appropriate for children, including story-driven adventures, educational experiences, and Bible-based interactive games.", strong: true, center: true },
        // Games whose own pages say they are for kids (added 2026-12-02: the old site had no games here).
        { type: "cards", columns: 3, items: [
          { img: "didactic-jesus-cover", alt: "Didactic Jesus Game cover: Jesus with an outstretched hand above a seaside village", href: "/didactic-jesus", action: { text: "PLAY NOW", href: "/didactic-jesus" } },
          { img: "the-lost-sheep-cover", alt: "The Lost Sheep cover: Jesus embracing a lamb among red trees", href: "/the-lost-sheep", action: { text: "PLAY NOW", href: "/the-lost-sheep" } },
          { img: "bible-unlocked-cover", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "PLAY NOW", href: "/bible-unlocked" } },
        ] },
      ],
    },
    {
      tone: "image",
      bg: "kids-child-with-tablet",
      bgAlt: "A child playing a Bible game on a tablet in a classroom",
      narrow: true,
      blocks: [
        { type: "p", html: "All games in this section are designed with child-friendly content, suitable for:", strong: true },
        { type: "ul", strong: true, items: ["Sunday School classes", "Kids ministry", "Family learning", "Christian education"] },
        { type: "p", html: "Learn the Bible Through Games Our kids Bible games help children:", strong: true },
        { type: "ul", strong: true, items: ["Understand Bible stories", "Learn Christian values", "Engage with Scripture interactively", "Enjoy safe digital experiences"] },
      ],
    },
  ],
};
export default page;
