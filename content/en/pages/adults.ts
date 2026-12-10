import type { Page } from "../../../build-site/types";
import { STEAM } from "../../site";

const page: Page = {
  id: "adults",
  slug: "bible-games-for-adults",
  title: "Bible Games for Adults – Christian Video Games",
  description: "Interactive Bible-based video games designed for adults seeking meaningful stories, biblical themes, and engaging gameplay that encourages reflection and growth.",
  breadcrumb: "Bible Games for Adults",
  hero: {
    img: "adults-hero-playing",
    alt: "Adults playing a Christian video game together on the sofa",
    // The game on the TV matters more than the people (owner, 2026-12-10): text on the right, the TV on the left.
    right: true,
    focus: "15% 35%",
    lines: [
      { tag: "h1", html: "Bible Games for Adults" },
      { tag: "h2", html: "| Christian Video Games for Faith &amp; Reflection |" },
      { tag: "h3", html: "Interactive Bible-based video games designed for adults seeking meaningful stories, biblical themes, and engaging gameplay.", em: true },
    ],
    action: { text: "DONATE TO SUPPORT THE MISSION", href: "/donate", style: "primary" },
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Christian Games for Adults" },
        { type: "p", html: "Many Christian games focus on children, but adults can also explore Scripture through interactive experiences. Our Bible games for adults combine storytelling, exploration, and biblical inspiration to create meaningful gaming experiences that encourage reflection, learning, and personal growth." },
        { type: "showcase", items: [
          { img: "true-christ-gameplay", alt: "Gameplay of True Christ: Jesus walking along a sunny path among trees", href: STEAM.trueChrist },
          { img: "exodus-survivors-cover", alt: "Exodus Survivors cover: Moses leading his people through the parted Red Sea", href: STEAM.exodusSurvivors },
          { img: "the-lost-sheep-landscape", alt: "The lost sheep crossing a snowy landscape under the northern lights in The Lost Sheep game", href: "/the-lost-sheep" },
        ] },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h3", html: "FEATURED GAMES", center: true },
        { type: "p", html: "This collection features Christian video games inspired by biblical themes, designed for adults who enjoy story-driven experiences and faith-based content.", strong: true, center: true },
        { type: "p", html: "Whether you are looking for a unique way to engage with Scripture or simply enjoy meaningful games with Christian values, these titles offer an alternative to traditional entertainment.", strong: true, center: true },
        { type: "cards", columns: 3, items: [
          { img: "true-christ-cover-2026", alt: "True Christ cover: Jesus on a hilltop looking out over valleys, mountains and a town", href: STEAM.trueChrist, action: { text: "Add to your Steam wishlist", href: STEAM.trueChrist } },
          { img: "exodus-survivors-cover", alt: "Exodus Survivors cover: Moses leading his people through the parted Red Sea", href: STEAM.exodusSurvivors, action: { text: "Add to your Steam wishlist", href: STEAM.exodusSurvivors } },
          { img: "the-lost-sheep-cover", alt: "The Lost Sheep cover: Jesus embracing a lamb among red trees", href: "/the-lost-sheep", action: { text: "Play now", href: "/the-lost-sheep" } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "Why Adults Enjoy Bible Games" },
        { type: "p", html: "Bible games can offer more than entertainment. They can help players:", strong: true },
        { type: "ul", strong: true, items: ["Explore biblical stories from a new perspective", "Reflect on Christian values Experience meaningful storytelling", "Engage with faith through interactive media", "Discover Scripture in a modern format"] },
        { type: "heading", tag: "h2", html: "Christian Video Games Inspired by Scripture" },
        { type: "p", html: "Our games are created for adults interested in:", strong: true },
        { type: "ul", strong: true, items: ["Bible stories", "Christian themes", "Faith-based entertainment", "Story-driven adventures", "Biblical history and teachings"] },
      ],
    },
  ],
};
export default page;
