import { STORE } from "../site";

// Real player reviews, copied exactly as written (… marks a cut). Chosen and approved by the
// owner on 2026-12-09, all from the Google Play page of the Didactic Jesus Game demo.
// Never add a review without the owner's yes; never use reviews from the Sabé family.

export interface Review { quote: string; author: string; stars: 1 | 2 | 3 | 4 | 5; source: string; href: string }

export default {
  title: "What players say",
  eyebrow: "Players",
  /** Screen-reader text for the stars: {n} = number of stars. */
  starsLabel: "{n} out of 5 stars",
  items: [
    { quote: "It's unique and awesome. Very challenging also. I loved how the game maker used it to narrate the Bible esp the story of Christ.", author: "Emerson Carillo", stars: 5, source: "Didactic Jesus Game demo, Google Play", href: STORE.didacticJesusDemoAndroid },
    { quote: "I love it so far, I plan to buy the full game. I love the concept of a Jesus rpg. And the pixel graphics are really nice.", author: "Scott", stars: 4, source: "Didactic Jesus Game demo, Google Play", href: STORE.didacticJesusDemoAndroid },
    { quote: "Thank you for this game. I love it. … It's such a great game.", author: "Lil'Miss SunShine", stars: 5, source: "Didactic Jesus Game demo, Google Play", href: STORE.didacticJesusDemoAndroid },
    { quote: "Best bible rpg and I hope u make the Whole old testament too", author: "Nosibulelo Masala", stars: 5, source: "Didactic Jesus Game demo, Google Play", href: STORE.didacticJesusDemoAndroid },
  ] as Review[],
};
