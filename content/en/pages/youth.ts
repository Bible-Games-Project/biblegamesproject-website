import type { Page } from "../../../build-site/types";
import { STEAM } from "../../site";

const page: Page = {
  id: "youth",
  slug: "youth-group-games",
  title: "Youth Group Games – Christian Games for Teens",
  description: "Interactive Bible-based video games designed for youth groups, church youth ministry, and teen Bible learning, ideal for group discussions and youth activities.",
  breadcrumb: "Youth Group Games",
  hero: {
    img: "youth-hero-group-playing",
    alt: "A youth group playing a Christian video game together in front of a TV",
    lines: [
      { tag: "h1", html: "Youth Group Games" },
      { tag: "h2", html: "| Christian Games for Teens &amp; Youth Ministry |" },
      { tag: "h3", html: "Interactive Bible-based video games designed for youth groups, church youth ministry, and teen Bible learning.", em: true },
    ],
    action: { text: "DONATE TO SUPPORT THE MISSION", href: "/donate", style: "primary" },
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Christian Games for Youth Groups" },
        { type: "p", html: "We create Christian Bible games that are ideal for youth group activities and youth ministry sessions. While our games are single-player experiences, they can be played individually or used in group discussions, making them perfect for learning, reflection, and shared conversation in church youth settings." },
        { type: "image", img: "true-christ-gameplay", alt: "Gameplay of True Christ: Jesus walking along a sunny path among trees", href: STEAM.trueChrist, shape: "wide" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h2", html: "FEATURED GAMES", center: true },
        { type: "p", html: "This section features Bible-based video games suitable for teenagers and youth ministry environments.", strong: true, center: true },
        { type: "p", html: "These games help young players explore Scripture, make decisions, and reflect on Christian values.", strong: true, center: true },
        { type: "cards", columns: 4, items: [
          { img: "true-christ-cover-desert", alt: "True Christ cover: Jesus walking along a sunny road toward a walled town", href: STEAM.trueChrist, action: { text: "Add to your Steam wishlist", href: STEAM.trueChrist } },
          { img: "bible-unlocked-cover-2", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "Play now", href: "/bible-unlocked" } },
          { img: "the-lost-sheep-cover-2", alt: "The Lost Sheep cover: a lamb on a path between red trees", href: "/the-lost-sheep", action: { text: "Play now", href: "/the-lost-sheep" } },
          { img: "didactic-jesus-cover-2", alt: "Didactic Jesus Game cover: a pixel-art village and a girl in a white coat", href: "/didactic-jesus", action: { text: "Play now", href: "/didactic-jesus" } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "p", html: "Even though these are single-player games, they can be used in youth group settings in several ways:", strong: true },
        { type: "ul", strong: true, items: ["Individual play followed by group discussion", "Bible study reflection sessions", "Youth ministry activities", "Story-based teaching moments"] },
        { type: "p", html: "Learn Through Interactive Bible Games Our youth games help players:", strong: true },
        { type: "ul", strong: true, items: ["Explore biblical stories", "Reflect on moral decisions", "Engage with Scripture in a modern format", "Connect faith with interactive storytelling"] },
      ],
    },
  ],
};
export default page;
