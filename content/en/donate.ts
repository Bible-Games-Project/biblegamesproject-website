// Texts of the donation page (/donate). Most come word for word from the supporter page; the
// "right now", "other ways to help" and FAQ sections were added on 2026-12-02 with the owner.
// The template is build-site/donate.ts. Translations (phase 4) copy this file.
// Messages shown by the PayPal dialog itself are still in static/assets/donate/donate.js and page.js.

import { SOCIAL, STEAM } from "../site";

export type Perk = string | { id: string; text: string };

export default {
  slug: "donate",
  title: "Donate – Support Christian Game Development | Bible Games Project",
  description: "Support Bible Games Project with a one-time or monthly donation through PayPal and help two brothers create Christian video games inspired by the Bible.",
  ogTitle: "Bringing Faith to Life Through Games — Bible Games Project",
  ogDescription: "Christian video games inspired by the Bible. Discover our games and support our mission.",
  breadcrumb: "Donate",

  hero: {
    eyebrow: "Independent Christian video games",
    h1: "Bringing Faith to Life <em>Through Games.</em>",
    lead: "We create meaningful Christian games that inspire, educate and bring people closer to the Bible and the Christian faith.",
    support: "Support Our Mission",
    explore: "Explore Our Games",
    readMore: "Read more",
  },

  community: {
    eyebrow: "Our community",
    h2: "A Growing Community of Players and Supporters",
    stats: [
      { key: "playersReached", label: "Players reached", desc: "People who have experienced the Bible and the Christian faith by playing our games." },
      { key: "supporters", label: "Supporters", desc: "People who have contributed to making Bible Games Project possible." },
      // The owner wants to encourage monthly support most (2026-12-02), so the third figure is
      // monthly supporters instead of the money total (still computed, see STATS.md).
      { key: "monthlySupporters", label: "Monthly supporters", desc: "People who support our work every month." },
    ],
    /** Monthly support bar. goal: euros per month, null until the owner sets it (then only the amount shows). */
    goal: {
      amount: null as number | null,
      title: "Monthly support",
      purpose: "",
      ofGoal: "of {goal} per month",
      perMonth: "per month from our monthly supporters",
      cta: "Become a monthly supporter",
    },
    pending: "Verified figures will be published here soon.",
    methodSummary: "How we count",
    methodHtml: `<h3>Players reached</h3>
              <p>Platforms report different things: <em>downloads</em> (every time a game is fetched, including re-downloads), <em>installations</em> (one per device), <em>active users</em> (people playing in a given month), <em>activated copies</em> (Steam keys) and <em>players</em> (accounts that actually launched the game). To count people reached, we use the figure closest to “one person, one game” on each platform:</p>
              <ul>
                <li><strong>Google Play</strong> — devices that installed the game for the first time. Updates and re-installs on the same device are excluded. Google no longer reports first installs per account, so someone with a phone and a tablet counts twice.</li>
                <li><strong>App Store</strong> — first-time downloads. Apple counts these once per Apple ID; re-downloads and updates are excluded.</li>
                <li><strong>Steam</strong> — lifetime unique users from Steamworks: Steam accounts that actually played the game. Steam offers no automatic way to read this figure, so we copy it from Steamworks by hand and show its date.</li>
              </ul>
              <p>Google, Apple and Valve never tell us who their players are, so we cannot recognise the same person on two platforms or in two of our games. We add the platforms together and say so here, rather than claim to count unique people. Monthly active users are not added, because they measure who is playing now, not how many people we have reached.</p>

              <h3>Supporters</h3>
              <p>Every PayPal donor counts once, identified by their PayPal account, whether they gave once, give every month, or both. Donors whose gifts were all refunded are not counted. We add the people who supported us on Patreon, as reported by Patreon. To this we add every paid purchase of our games on Google Play, the App Store and Steam, minus refunds. Free downloads are not purchases. The stores do not tell us who their buyers are, so a buyer who also donates is counted once as a supporter and once as a purchase.</p>

              <h3>Monthly supporters</h3>
              <p>People whose monthly support through PayPal was paid in the last 35 days, each counted once, plus our current paying members on Patreon. The monthly amount is what they give each month, before fees. Amounts in other currencies are converted with the European Central Bank reference rate of the day of the payment.</p>

              <h3>Updates</h3>
              <p>The figures come from the official reports of PayPal, Google Play Console, App Store Connect and Steamworks, refreshed once a day. Some store reports are published a few days late, so the latest days may appear later. If a platform cannot be reached, we keep its last verified figure and mark it as possibly out of date. We never estimate or round up.</p>`,
  },

  /** What the brothers are making right now (owner, 2026-12-02: True Christ, Eden to Heaven, Exodus Survivors). */
  now: {
    eyebrow: "Right now",
    h2: "What We're Working On",
    lead: "We are currently making three new games. Your support helps us finish them.",
    items: [
      {
        title: "TRUE CHRIST",
        description: "A 3D adventure through the life of Jesus that explores both His humanity and His divinity, including His miracles, healings and exorcisms.",
        status: "dev",
        image: "true-christ-poster",
        imageAlt: "True Christ title in stone letters above Jesus standing on a rock and looking over a green valley",
        href: "/true-christ",
        links: [{ label: "Wishlist on Steam", url: STEAM.trueChrist }],
      },
      {
        title: "Eden to Heaven",
        description: "A top-down 2D RPG through all the stories of the Bible.",
        status: "dev",
        image: "eden-to-heaven-cover",
        imageAlt: "Eden to Heaven cover: Adam in the Garden of Eden and Jesus walking toward a cross",
        href: "",
        links: [],
      },
      {
        title: "Exodus Survivors",
        description: "A roguelike in which Moses fights Ramesses and the Egyptian soldiers to free his people, unlocking plagues and champions along the way.",
        status: "dev",
        image: "exodus-survivors-cover",
        imageAlt: "Exodus Survivors cover: Moses leading his people through the parted Red Sea",
        href: "",
        links: [{ label: "Steam", url: STEAM.exodusSurvivors }],
      },
    ],
  },

  games: {
    eyebrow: "Our games",
    h2: "The Games Behind the Mission",
    lead: "Each of our games brings a part of the Bible and the Christian faith to life, for children, families and players of all ages.",
    /** "{game} on {store}" for screen readers. */
    linkLabel: "{game} on {store} (opens in a new tab)",
    /** Link to the game's own page on this site. */
    more: "Discover the game",
    /** Statuses as shown on the badge; `kind` picks the colour of its dot. */
    status: {
      released: { text: "Released", kind: "released" },
      dev: { text: "In development", kind: "dev" },
      upcoming: { text: "Upcoming", kind: "soon" },
    },
    // Descriptions are texts from this website or the supporter page (never invented).
    // Images are real artwork from this website (never generated images).
    items: [
      {
        title: "Didactic Jesus",
        description: "A free role-playing game about the life of Jesus. Play as Jesus, Mary, Joseph, the Wise Men and the Apostles while a teacher explains each moment of the Gospel.",
        status: "released",
        image: "didactic-jesus-cover",
        imageAlt: "Didactic Jesus Game cover: Jesus with an outstretched hand above a seaside village",
        href: "/didactic-jesus",
        links: [],
      },
      {
        title: "The Lost Sheep",
        description: "Based on the parable of the lost sheep: two parallel stories, a lost sheep searching for its way home and a man finding forgiveness and a new life in Jesus.",
        status: "released",
        image: "the-lost-sheep-cover",
        imageAlt: "The Lost Sheep cover: Jesus embracing a lamb among red trees",
        href: "/the-lost-sheep",
        links: [],
      },
      {
        title: "Bible Unlocked",
        description: "An interactive Christian Bible game that lets you explore Scripture through gameplay, discovery, and story-driven experiences.",
        status: "released",
        image: "bible-unlocked-cover",
        imageAlt: "Bible Unlocked cover: a young man in a white tunic in a sunlit palace",
        href: "/bible-unlocked",
        links: [],
      },
      {
        title: "Bible Trivia Run",
        description: "A Bible trivia game featuring questions about Jesus, the Bible, faith, and Christian history through engaging gameplay.",
        status: "released",
        image: "bible-trivia-run-cover",
        imageAlt: "Bible Trivia Run cover: a white-bearded elder running past the game title",
        href: "/bible-trivia-run",
        links: [],
      },
      {
        title: "Bibledoo",
        description: "Interactive Christian Bible games designed for kids, families, and Sunday School learning.",
        status: "",
        image: "bibledoo-cover",
        imageAlt: "Bibledoo cover: a family playing a Bible board game at home",
        href: "/bible-games-for-kids",
        links: [],
      },
      {
        title: "Testalume",
        description: "A fun way to learn the Bible a little every day, with short lessons and questions.",
        status: "upcoming",
        image: "testalume-cover",
        imageAlt: "Testalume cover: a smiling flame character with three crosses on a hill",
        href: "",
        links: [],
      },
    ],
  },

  why: {
    eyebrow: "Why support us?",
    h2: "Every Contribution Makes a Difference",
    lead: "Your support helps us create, improve and publish Christian video games, making the Bible and the Christian faith accessible to more people around the world.",
    reasons: [
      { icon: "controller", h3: "New Christian games", p: "Develop new games for children, families and players of all ages." },
      { icon: "book", h3: "More Bible stories", p: "Turn more stories from Scripture into adventures people play and remember." },
      { icon: "star", h3: "Better existing games", p: "Keep improving our games with fixes, polish and new content." },
      { icon: "music", h3: "Art, music &amp; sound", p: "Create the artwork, music and sound that make each world feel alive." },
      { icon: "globe", h3: "More languages", p: "Translate our games so families around the world can play them." },
    ],
    goesSummary: "Where Your Support Goes",
    goesIntro: "Every contribution is spent on making and sharing our games:",
    goesList: ["Game development", "Art, animation and visual effects", "Music and sound", "Translations", "Testing and optimization", "Publishing and maintenance"],
  },

  mission: {
    image: "pau-and-joan-sabe",
    imageAlt: "Pau Sabé and Joan Sabé working on True Christ at their computers",
    eyebrow: "Who we are",
    h2: "Two Brothers, One Mission",
    paragraphs: [
      "We are <strong>Pau and Joan Sabé</strong>, two brothers who started Bible Games Project with a simple wish: to make the Bible and the Christian faith more accessible through games that are fun to play and meaningful to remember.",
      "We make our games for children, families and people around the world. We believe a game can be a beautiful way to walk alongside the people of the Bible, understand their faith and carry its message into everyday life.",
    ],
    signature: "— Pau &amp; Joan",
  },

  support: {
    eyebrow: "Support our mission",
    h2: "Help Us Create More Games",
    lead: "Your contribution helps us keep creating, improving and publishing Christian video games. No account needed.",
    monthly: {
      kicker: "Monthly support",
      h3: "Walk with us every month",
      text: "Regular support lets us plan ahead and keep building new games.",
      button: "Become a Monthly Supporter",
      fine: "Cancel anytime from your PayPal account.",
    },
    /**
     * Monthly levels and their rewards (owner, 2026-12-03). Amounts must match monthlyTiers in
     * static/assets/donate/config.js (the build checks it). Each level includes the ones before.
     */
    tiers: {
      // Each card lists every perk of the levels below plus its own. A perk with an id replaces
      // the earlier perk with the same id (for example a better place on the Wall of Honour).
      all: ["Early access: play test versions of our games before anyone else", "A coloured role on our Discord server"] as Perk[],
      perMonth: "/month",
      popular: "Most popular",
      places: "{n} places",
      join: "Join as {tier}",
      items: [
        { name: "Friend", amount: 3, places: null as number | null, perks: [{ id: "credits", text: "Your name in the credits of the games we are developing, and it stays there for good" }] as Perk[] },
        { name: "Supporter", amount: 5, places: null, perks: ["Your name on an item in one of the games we are developing", "Secret codes that unlock exclusive content in our games"] as Perk[] },
        { name: "Patron", amount: 10, places: null, popular: true, perks: ["Your name on a loading screen in one of the games we are developing", "Vote on decisions in the games we are developing, like which level comes first or a character’s name"] as Perk[] },
        { name: "Benefactor", amount: 25, places: 72, perks: ["Your name on a character (NPC) in one of the games we are developing", { id: "steam", text: "A Steam key for the game of your choice" }, { id: "wall", text: "Your name on our Wall of Honour" }] as Perk[] },
        { name: "Pillar", amount: 50, places: 12, perks: [{ id: "credits", text: "Your name in the credits of all our games, including the ones already released" }, { id: "steam", text: "Steam keys for all our games released on Steam so far" }, { id: "wall", text: "Your name featured on our Wall of Honour" }] as Perk[] },
        { name: "Co-Creator", amount: 100, places: 4, perks: ["Ask us for a game and we will make it: a Bible story, a saint or any Christian theme, always within our abilities and our own approach", "Your name at the start of one of the games we are developing: “With the support of…”", { id: "wall", text: "The top place on our Wall of Honour" }] as Perk[] },
      ],
      fine: "Limited places are kept while your monthly support continues. We review names and suggestions before they appear in a game or on our site. Cancel anytime from your PayPal account.",
    },
    once: {
      kicker: "One-time donation",
      h3: "Give once, any amount",
      text: "Every contribution, no matter how small, helps us share the message of the Bible.",
      button: "Donate",
      fine: "Pay with PayPal or with a card.",
    },
    secure: "Payments are handled securely by PayPal. We never see your card or bank details.",
    noscript: "Donate with PayPal",
  },

  wall: {
    eyebrow: "Thank you",
    h2: "Wall of Honour",
    lead: "The people whose generosity helps us bring the Bible to life through video games.",
  },

  help: {
    eyebrow: "Free ways to help",
    h2: "Other Ways to Help",
    lead: "Not able to give right now? You can still make a big difference.",
    items: [
      { icon: "heart", h3: "Wishlist True Christ", p: "Adding True Christ to your Steam wishlist helps more people discover it.", link: { label: "Add to your Steam wishlist", url: STEAM.trueChrist } },
      { icon: "star", h3: "Leave a review", p: "A short review on Steam, Google Play or the App Store helps other families find our games.", link: null },
      { icon: "share", h3: "Share our games", p: "Tell your church, your family and your friends about Bible Games Project.", link: null },
      { icon: "chat", h3: "Join our community", p: "Talk with us and with other players on Discord.", link: { label: "Join our Discord", url: SOCIAL.discord.url } },
    ],
  },

  faq: {
    eyebrow: "Questions",
    h2: "Frequently Asked Questions",
    items: [
      { q: "Is my donation secure?", a: "Yes. Payments are handled securely by PayPal. We never see your card or bank details." },
      { q: "Do I need a PayPal account?", a: "No. You can pay with PayPal or with a card, and you don't need an account on our site." },
      { q: "Can I cancel my monthly support?", a: "Yes, anytime, from your PayPal account." },
      { q: "Will I get a receipt?", a: "Yes. PayPal will send a receipt to your email." },
      { q: "Is my donation tax-deductible?", a: "No. Bible Games Project is not a registered charity or a company: we are two brothers, Pau and Joan Sabé, who make these games in our free time. Your donation is a personal gift that supports our work." },
      { q: "What is my donation used for?", a: "Making and sharing our games: game development, art and animation, music and sound, translations, testing and publishing." },
    ],
  },

  /** Button that stays at the bottom of the screen on phones. */
  sticky: "Donate",

  footerNote: "Donations are processed securely by PayPal.",

  dialog: {
    close: "Close",
    eyebrow: "Support our mission",
    title: "Your contribution",
    typeLabel: "Donation type",
    once: "One-time",
    monthly: "Monthly",
    amountLabel: "Amount",
    customPlaceholder: "Enter an amount",
    customLabel: "Custom amount in euros",
    monthlyLabel: "Monthly level",
    monthlyFine: "Billed monthly by PayPal. Cancel anytime from your PayPal account.",
    continue: "Continue with PayPal",
    continueFine: "No account needed on our site. PayPal handles the payment securely.",
    back: "Change amount",
    payEyebrow: "Secure checkout",
    payFine: "Choose how you want to pay. PayPal will open in a secure window.",
    loading: "Loading PayPal…",
    thanks: "Thank you!",
    receipt: "PayPal will send a receipt to your email.",
    backHome: "Back to Bible Games Project",
  },
};
