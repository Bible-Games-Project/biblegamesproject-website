import type { Page } from "../../../build-site/types";
import { STEAM } from "../../site";

const page: Page = {
  id: "sunday",
  slug: "sunday-school-games",
  title: "Sunday School Games – Bible Games for Church Classes",
  description: "Interactive Bible-based video games designed for Sunday School lessons, church education, and Christian learning environments, to bring Scripture to life.",
  breadcrumb: "Sunday School Games",
  hero: {
    img: "sunday-school-hero-class",
    alt: "A Sunday School class playing a Christian game together with their teacher",
    lines: [
      { tag: "h1", html: "Sunday School Games" },
      { tag: "h2", html: "| Bible Games for Church Classes &amp; Kids Ministry |" },
      { tag: "h3", html: "Interactive Bible-based video games designed for Sunday School lessons, church education, and Christian learning environments." },
    ],
    action: { text: "DONATE TO SUPPORT THE MISSION", href: "/donate", style: "primary" },
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Bible Games for Sunday School" },
        { type: "p", html: "Sunday School is one of the most important spaces for teaching the Bible to children and young learners." },
        { type: "p", html: "Our Christian Bible games are designed to support Sunday School teachers and ministries by offering interactive experiences that help bring Scripture to life in a modern and engaging way." },
        { type: "showcase", items: [
          { img: "eden-to-heaven-cover", alt: "Eden to Heaven cover: Adam in the Garden of Eden and Jesus walking toward a cross" },
          { img: "didactic-jesus-hero", alt: "Didactic Jesus Game: a pixel-art village with people gathered below a rocky hill", href: "/didactic-jesus" },
        ] },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h3", html: "FEATURED GAMES", center: true },
        { type: "p", html: "This section features Christian video games that can be used in Sunday School lessons, church classes, and Bible learning activities.", strong: true, center: true },
        { type: "p", html: "These games help children and students understand biblical stories through interactive gameplay, storytelling, and reflection.", strong: true, center: true },
        { type: "cards", columns: 2, items: [
          { img: "eden-to-heaven-cover", alt: "Eden to Heaven cover: Adam in the Garden of Eden and Jesus walking toward a cross", href: STEAM.edenToHeaven, action: { text: "Add to your Steam wishlist", href: STEAM.edenToHeaven } },
          { img: "didactic-jesus-cover", alt: "Didactic Jesus Game cover: Jesus with an outstretched hand above a seaside village", href: "/didactic-jesus", action: { text: "Play now", href: "/didactic-jesus" } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "How to Use Bible Games in Sunday School" },
        { type: "p", html: "Our games can be used in church education in different ways:", strong: true },
        { type: "ul", strong: true, items: ["Teaching Bible stories in a visual way", "Group discussion after gameplay", "Interactive Sunday School lessons", "Christian education activities", "Family and church learning sessions"] },
        { type: "heading", tag: "h2", html: "Learn the Bible Through Games" },
        { type: "p", html: "These Christian games help children and students:", strong: true },
        { type: "ul", strong: true, items: ["Understand Bible stories", "Learn Christian values", "Stay engaged during lessons", "Connect faith with interactive learning", "Experience Scripture in a modern way"] },
      ],
    },
  ],
};
export default page;
