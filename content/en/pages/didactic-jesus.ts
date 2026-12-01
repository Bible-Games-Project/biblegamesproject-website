import type { Page } from "../../../build-site/types";
import { STEAM, STORE } from "../../site";

const forList = ["Kids learning about Jesus", "Sunday School education", "Youth group discussions", "Christian families", "Adults interested in Bible-based games"];

const page: Page = {
  id: "didactic-jesus",
  slug: "didactic-jesus",
  game: "didacticJesus",
  title: "Didactic Jesus – Christian Game About Jesus' Teachings",
  description: "An interactive Christian Bible game that explores the life, teachings, and message of Jesus through story-driven gameplay. For Windows, Mac, Android and iOS.",
  breadcrumb: "Didactic Jesus",
  ogImage: "didactic-jesus-cover-3",
  hero: {
    img: "didactic-jesus-hero",
    alt: "Pixel-art village from the Didactic Jesus game",
    lines: [
      { tag: "h1", html: "Didactic Jesus" },
      { tag: "h2", html: "| Christian Bible Video Game About the Life and Teachings of Jesus |" },
      { tag: "h3", html: "An interactive Christian Bible game that explores the life, teachings, and message of Jesus through story-driven gameplay.", em: true },
    ],
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h3", html: "About Didactic Jesus" },
        { type: "p", html: "Didactic Jesus is a Christian video game designed to help players explore the life and teachings of Jesus through interactive storytelling." },
        { type: "p", html: "The game focuses on key moments, lessons, and biblical themes, offering a meaningful way to engage with Scripture through gameplay." },
        { type: "p", html: "It's a Bible-based video game that presents the teachings of Jesus in an interactive format." },
        { type: "p", html: "Players experience biblical stories and moral lessons through gameplay, reflection, and narrative-driven progression." },
        { type: "video", youtube: "WN9Jcb5IkVs", title: "Didactic Jesus – game video" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "cards", columns: 3, items: [
          { img: "didactic-jesus-windows-mac", alt: "Didactic Jesus running on a laptop (Windows and Mac)", href: STEAM.didacticJesus, action: { text: "Download for Windows &amp; Mac", href: STEAM.didacticJesus } },
          { img: "didactic-jesus-android", alt: "Didactic Jesus gameplay on an Android phone", href: STORE.didacticJesusAndroid, action: { text: "Download for Android", href: STORE.didacticJesusAndroid } },
          { img: "didactic-jesus-ios", alt: "Didactic Jesus gameplay on an iPhone", href: STORE.didacticJesusIos, action: { text: "Download for iOS (iphone, ipad)", href: STORE.didacticJesusIos } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "p", html: "A Christian Game About Jesus’ Teachings", strong: true },
        { type: "ul", items: ["Parables and teachings", "Key biblical moments", "Moral and spiritual lessons", "Interactive storytelling"] },
        { type: "p", html: "Key Features", strong: true },
        { type: "ul", items: ["Christian story-driven gameplay", "Focus on the teachings of Jesus", "Interactive Bible-based experience", "Educational and reflective content", "Suitable for kids, youth, and adults"] },
        { type: "p", html: "Who Is Didactic Jesus For?", strong: true },
        { type: "ul", items: forList },
        { type: "heading", tag: "h3", html: "Christian Bible Game About Jesus" },
        { type: "p", html: "This Christian video game is designed for:" },
        { type: "ul", items: forList },
      ],
    },
  ],
};
export default page;
