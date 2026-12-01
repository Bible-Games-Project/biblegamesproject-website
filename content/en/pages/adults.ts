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
        { type: "image", img: "true-christ-gameplay", alt: "Gameplay of True Christ: Jesus walking along a sunny path among trees", href: STEAM.trueChrist, shape: "wide" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "heading", tag: "h3", html: "FEATURED GAMES", center: true },
        { type: "p", html: "This collection features Christian video games inspired by biblical themes, designed for adults who enjoy story-driven experiences and faith-based content.", strong: true, center: true },
        { type: "p", html: "Whether you are looking for a unique way to engage with Scripture or simply enjoy meaningful games with Christian values, these titles offer an alternative to traditional entertainment.", strong: true, center: true },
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
