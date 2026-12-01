// Everything the build needs for the English site. Pages appear in the sitemap in this order.
import ui from "./ui";
import donate from "./donate";
import home, { homeAlias } from "./pages/home";
import kids from "./pages/kids";
import youth from "./pages/youth";
import adults from "./pages/adults";
import sunday from "./pages/sunday";
import shop from "./pages/shop";
import didacticJesus from "./pages/didactic-jesus";
import theLostSheep from "./pages/the-lost-sheep";
import bibleUnlocked from "./pages/bible-unlocked";
import bibleTriviaRun from "./pages/bible-trivia-run";
import trueChrist from "./pages/true-christ";

export default {
  ui,
  donate,
  pages: [home, homeAlias, kids, youth, adults, sunday, shop, didacticJesus, theLostSheep, bibleUnlocked, bibleTriviaRun, trueChrist],
};
