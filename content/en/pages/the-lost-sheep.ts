import type { Page } from "../../../build-site/types";
import { STEAM, STORE } from "../../site";

const forList = ["Kids learning Bible stories", "Families playing together", "Sunday School and church use", "Youth group discussions", "Christian education programs"];

const page: Page = {
  id: "the-lost-sheep",
  slug: "the-lost-sheep",
  game: "theLostSheep",
  title: "The Lost Sheep – Bible Adventure Game",
  description: "An interactive Christian adventure game inspired by the parable of the lost sheep, designed for kids, families, and church learning. For PC, Mac, Android and iOS.",
  breadcrumb: "The Lost Sheep",
  hero: {
    img: "the-lost-sheep-landscape",
    alt: "The lost sheep crossing a snowy landscape under the northern lights in The Lost Sheep game",
    lines: [
      { tag: "h1", html: "The Lost Sheep" },
      { tag: "h2", html: "| Christian Bible Video Game About Faith &amp; Guidance |" },
      { tag: "h3", html: "An interactive Christian adventure game inspired by the parable of the lost sheep, designed for kids, families, and church learning.", em: true },
    ],
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "About The Lost Sheep" },
        { type: "p", html: "The Lost Sheep is a Christian Bible-based video game inspired by the biblical parable of the lost sheep." },
        { type: "p", html: "It is a story-driven adventure that helps players explore themes of guidance, faith, protection, and spiritual growth through interactive gameplay." },
        { type: "p", html: "It's a Christian video game that brings one of the most well-known Bible parables to life through interactive storytelling." },
        { type: "p", html: "Players guide a lost sheep through different environments while experiencing a meaningful Christian narrative." },
        { type: "video", youtube: "8p43tC-EYIQ", title: "The Lost Sheep – game video" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "cards", columns: 3, items: [
          { img: "the-lost-sheep-windows-mac", alt: "The Lost Sheep running on a laptop (Windows and Mac)", href: STEAM.theLostSheep, action: { text: "Download for Windows &amp; Mac", href: STEAM.theLostSheep } },
          { img: "the-lost-sheep-android", alt: "The Lost Sheep gameplay on an Android phone", href: STORE.theLostSheepAndroid, action: { text: "Download for Android", href: STORE.theLostSheepAndroid } },
          { img: "the-lost-sheep-ios", alt: "The Lost Sheep gameplay on an iPhone: the sheep in a golden wheat field", href: STORE.theLostSheepIos, action: { text: "Download for iOS (iPhone, iPad)", href: STORE.theLostSheepIos } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h3", html: "A Bible Story in Game Form" },
        { type: "p", html: "This game is based on the parable of the lost sheep and reimagines it as an interactive experience." },
        { type: "p", html: "It focuses on:" },
        { type: "ul", items: ["Finding the lost sheep", "Overcoming obstacles", "Exploring faith and guidance", "Understanding biblical meaning through gameplay"] },
        { type: "heading", tag: "h3", html: "Key Features" },
        { type: "ul", items: ["Christian story-driven gameplay", "Inspired by the Bible parable of the lost sheep", "Family-friendly adventure experience", "Interactive exploration and platforming elements", "Educational Christian themes"] },
        { type: "heading", tag: "h3", html: "Who Is The Lost Sheep For?" },
        { type: "p", html: "This Christian video game is designed for:" },
        { type: "ul", items: forList },
        { type: "heading", tag: "h2", html: "Christian Bible Adventure Game" },
        { type: "p", html: "This Christian video game is designed for:" },
        { type: "ul", items: forList },
      ],
    },
  ],
};
export default page;
