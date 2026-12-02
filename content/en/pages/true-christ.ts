import type { Page } from "../../../build-site/types";
import { STEAM } from "../../site";

const page: Page = {
  id: "true-christ",
  slug: "true-christ",
  game: "trueChrist",
  title: "True Christ – Christian Video Game About the Life of Jesus",
  description: "An interactive Bible-based video game exploring the humanity and divinity of Jesus through story-driven gameplay. Add True Christ to your Steam wishlist.",
  breadcrumb: "True Christ",
  hero: {
    img: "true-christ-hero",
    alt: "Jesus standing in a wide valley landscape in the video game True Christ",
    lines: [
      { tag: "h2", html: "True Christ" },
      { tag: "h2", html: "| Christian Video Game About the Life of Jesus |" },
      { tag: "h3", html: "An interactive Bible-based video game exploring the humanity and divinity of Jesus through story-driven gameplay." },
    ],
    action: { text: "ADD TO YOUR STEAM WISHLIST", href: STEAM.trueChrist, style: "primary" },
  },
  sections: [
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h2", html: "About True Christ" },
        { type: "p", html: "True Christ is a Christian video game inspired by the life and teachings of Jesus." },
        { type: "p", html: "It combines interactive storytelling and survival-style gameplay elements to create a unique experience that explores both the human and divine aspects of Christ." },
        { type: "p", html: "It is a Bible-based video game that allows players to experience a narrative inspired by the life of Jesus." },
        { type: "p", html: "Through interactive gameplay, players explore themes such as faith, sacrifice, healing, and spiritual purpose." },
        { type: "image", img: "true-christ-gameplay-square", alt: "Gameplay of True Christ: Jesus climbing a rocky cliff", href: STEAM.trueChrist, shape: "square" },
      ],
    },
    {
      tone: "sand",
      blocks: [
        { type: "cards", columns: 3, items: [
          { img: "true-christ-steam", alt: "True Christ on a laptop with its Steam page", href: STEAM.trueChrist, action: { text: "Add to your Steam wishlist", href: STEAM.trueChrist } },
          { img: "true-christ-android", alt: "True Christ gameplay on a phone: Jesus on a desert path", action: { text: "Coming soon on Android", style: "soon" } },
          { img: "true-christ-ios", alt: "True Christ gameplay on a phone: Jesus climbing a cliff", action: { text: "Coming soon on iOS", style: "soon" } },
        ] },
      ],
    },
    {
      narrow: true,
      blocks: [
        { type: "heading", tag: "h3", html: "A Christian Game About Jesus" },
        { type: "p", html: "This game is designed to present a creative interpretation of the life of Christ through interactive storytelling." },
        { type: "p", html: "Players experience both:" },
        { type: "ul", items: ["Human aspects of the journey", "Miracles and divine actions", "Biblical themes and teachings"] },
        { type: "heading", tag: "h3", html: "Key Features" },
        { type: "ul", items: ["Story-driven Christian gameplay", "Inspired by the life of Jesus", "Exploration of biblical themes", "Interactive narrative experience", "Combination of survival and story elements"] },
        { type: "heading", tag: "h3", html: "Who Is True Christ For?" },
        { type: "p", html: "This Christian video game is suitable for:" },
        { type: "ul", items: ["Adults interested in Bible-based games", "Youth groups studying the life of Jesus", "Christian players seeking story-driven games", "Church educational discussions", "Faith-based gaming audiences"] },
        { type: "heading", tag: "h3", html: "Christian Games Inspired by Scripture" },
        { type: "p", html: "True Christ is part of a collection of Christian video games designed to bring Bible stories to life through interactive gameplay and storytelling." },
        { type: "p", html: "It focuses on creating meaningful experiences based on Scripture." },
      ],
    },
  ],
};
export default page;
