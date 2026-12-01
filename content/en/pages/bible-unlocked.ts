import type { Page } from "../../../build-site/types";
import { STEAM, STORE } from "../../site";

const page: Page = {
  id: "bible-unlocked",
  slug: "bible-unlocked",
  game: "bibleUnlocked",
  title: "Bible Unlocked – Christian Bible Video Game",
  description: "An interactive Christian Bible game that lets you explore Scripture through gameplay, discovery, and story-driven experiences. Play on Android and iOS.",
  breadcrumb: "Bible Unlocked",
  hero: {
    img: "bible-unlocked-hero",
    alt: "Bible Unlocked: a young man in a white tunic in a sunlit palace",
    focus: "30% 40%",
    lines: [
      { tag: "h1", html: "Bible Unlocked" },
      { tag: "h2", html: "| Christian Bible Video Game |" },
      { tag: "h3", html: "An interactive Christian Bible game that lets you explore Scripture through gameplay, discovery, and story-driven experiences.", em: true },
    ],
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h3", html: "About Bible Unlocked" },
        { type: "p", html: "Bible Unlocked is a Christian video game designed to bring the Bible to life through interactive exploration and storytelling." },
        { type: "p", html: "Players can engage with biblical themes in a modern way, discovering Scripture through gameplay, puzzles, and immersive environments." },
        { type: "p", html: "Bible Unlocked is a Bible-based video game that combines Christian storytelling with interactive gameplay." },
        { type: "p", html: "It is designed for players who want to experience the Bible in a new and engaging format, beyond traditional reading or teaching." },
        { type: "image", img: "true-christ-gameplay-square", alt: "Gameplay of True Christ: Jesus climbing a rocky cliff", href: STEAM.trueChrist, shape: "square" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "cards", columns: 3, items: [
          // TODO: the old site linked this to the page itself. Add the Steam link when the game has a Steam page.
          { img: "bible-unlocked-steam", alt: "A teacher and children playing Bible Unlocked in a classroom", action: { text: "Add to your Steam wishlist", style: "soon" } },
          { img: "bible-unlocked-android", alt: "Bible Unlocked gameplay: Jesus and the choices “Forgive someone today”, “Judge the crowd around you”, “Hold a grudge tightly”", href: STORE.bibleUnlockedAndroid, action: { text: "Play on Android", href: STORE.bibleUnlockedAndroid } },
          { img: "bible-unlocked-ios", alt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace", href: STORE.bibleUnlockedIos, action: { text: "Play on iOS", href: STORE.bibleUnlockedIos } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "p", html: "Key Features:", strong: true },
        { type: "ul", items: ["Interactive Bible-based gameplay", "Story-driven Christian experience", "Exploration of Scripture themes", "Educational and reflective content", "Designed for kids, youth, and adults"] },
        { type: "p", html: "Christian Bible Video Games", strong: true },
        { type: "p", html: "Bible Unlocked is part of a collection of Christian games designed to help players explore Scripture through interactive storytelling and gameplay." },
        { type: "p", html: "It belongs to a wider project of Bible-based video games created for education, reflection, and entertainment." },
      ],
    },
  ],
};
export default page;
