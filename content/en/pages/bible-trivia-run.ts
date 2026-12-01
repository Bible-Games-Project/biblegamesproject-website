import type { Page } from "../../../build-site/types";
import { STORE } from "../../site";

const page: Page = {
  id: "bible-trivia-run",
  slug: "bible-trivia-run",
  game: "bibleTriviaRun",
  title: "Bible Trivia Run – Bible Quiz Game",
  description: "A Bible trivia game featuring questions about Jesus, the Bible, faith, and Christian history through engaging gameplay. Play on Android and iOS.",
  breadcrumb: "Bible Trivia Run",
  hero: {
    img: "bible-trivia-run-hero",
    alt: "Bible Trivia Run: a white-bearded elder running past the game title",
    focus: "30% 40%",
    lines: [
      { tag: "h2", html: "Bible Trivia Run" },
      { tag: "p", html: "A Bible trivia game featuring questions about Jesus, the Bible, faith, and Christian history through engaging gameplay." },
    ],
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "About Bible Trivia Run" },
        { type: "p", html: "Bible Trivia Run is a fast-paced Christian Bible trivia game inspired by the Bible and the life and teachings of Jesus." },
        { type: "p", html: "Test your Bible knowledge, answer questions, dodge obstacles, and run through challenging levels in this exciting Bible quiz game." },
        { type: "p", html: "Challenge yourself with questions about Jesus, Scripture, faith, miracles, and Christian teachings while improving your knowledge of the Bible." },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "cards", columns: 3, items: [
          { img: "bible-trivia-run-steam", alt: "Bible Trivia Run on a laptop, with a dove and a bearded elder", action: { text: "Coming soon on Steam", style: "soon" } },
          { img: "bible-trivia-run-android", alt: "Bible Trivia Run on an Android phone: 1000+ Bible questions", href: STORE.bibleTriviaRunAndroid, action: { text: "Play on Android", href: STORE.bibleTriviaRunAndroid } },
          { img: "bible-trivia-run-ios", alt: "Bible Trivia Run on an iPhone: Can you master the Bible?", href: STORE.bibleTriviaRunIos, action: { text: "Play on iOS", href: STORE.bibleTriviaRunIos } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h3", html: "A Christian Bible Trivia Game" },
        { type: "p", html: "Test your Bible knowledge in a fast-paced Christian trivia game inspired by Scripture." },
        { type: "p", html: "Players can challenge themselves with:" },
        { type: "ul", items: ["Bible questions and quizzes", "Questions about Jesus and His teachings", "Biblical characters, stories, and events", "Faith, miracles, and Christian teachings"] },
        { type: "heading", tag: "h3", html: "Key Features" },
        { type: "ul", items: ["Fast-paced Bible trivia gameplay", "Bible quiz questions and challenges", "Questions about Jesus and Scripture", "Multiple difficulty levels", "Run, dodge obstacles, and answer correctly", "Test and improve your Bible knowledge"] },
        { type: "heading", tag: "h3", html: "Who Is Bible Trivia Run for?" },
        { type: "p", html: "This Christian Bible trivia game is suitable for:" },
        { type: "ul", items: ["Christians who enjoy Bible quizzes", "Players who want to test their Bible knowledge", "Families and youth groups", "Sunday school and church activities", "Anyone interested in learning more about the Bible"] },
        { type: "heading", tag: "h3", html: "Church Games Inspired by Scripture" },
        { type: "p", html: "Bible Trivia Run is part of a collection of Christian video games inspired by the Bible and designed to make Scripture engaging through interactive gameplay." },
        { type: "p", html: "It focuses on Bible trivia, quiz challenges, and fun ways to test and improve your knowledge of Scripture." },
      ],
    },
  ],
};
export default page;
