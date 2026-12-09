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
        { type: "showcase", items: [
          { img: "bible-unlocked-hero", alt: "Bible Unlocked: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked" },
          { img: "bible-trivia-run-hero", alt: "Bible Trivia Run: a white-bearded elder running past the game title", href: "/bible-trivia-run" },
          { img: "testalume-cover", alt: "Testalume cover: a smiling flame character with three crosses on a hill" },
        ] },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h2", html: "FEATURED GAMES", center: true },
        { type: "p", html: "This section features Bible-based video games suitable for teenagers and youth ministry environments.", strong: true, center: true },
        { type: "p", html: "These games help young players explore Scripture, make decisions, and reflect on Christian values.", strong: true, center: true },
        { type: "cards", columns: 3, items: [
          { img: "bible-unlocked-cover-2", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: "/bible-unlocked", action: { text: "Play now", href: "/bible-unlocked" } },
          { img: "bible-trivia-run-cover", alt: "Bible Trivia Run cover: a white-bearded elder running past the game title", href: "/bible-trivia-run", action: { text: "Play now", href: "/bible-trivia-run" } },
          { img: "testalume-cover", alt: "Testalume cover: a smiling flame character with three crosses on a hill", action: { text: "Coming soon", style: "outline" } },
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
