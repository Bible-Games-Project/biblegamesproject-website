// Privacy policy (/privacy). Written 2026-12-10 at the owner's request ("Hazlo tu") from what the site and the
// rewards bot (functions/) really do. Keep it true: if the site starts collecting something new, update it here.
// Each section: an h2 and paragraphs (strings) or a list (string[]). Simple inline HTML allowed.
import { EMAIL } from "../site";

export default {
  slug: "privacy",
  title: "Privacy policy | Bible Games Project",
  description: "What data the Bible Games Project website collects, why, who processes it and how to ask us to delete it.",
  h1: "Privacy policy",
  updated: "Last updated: 10 December 2026",
  lead: "We are Pau Sabé and Joan Sabé, two brothers who make Bible-based video games as Bible Games Project. We collect as little as we can. This page explains what this website collects, why, and what you can ask us.",
  sections: [
    {
      h2: "Who is responsible",
      body: [
        `Pau Sabé and Joan Sabé (Bible Games Project). You can write to us at <a href="mailto:${EMAIL}">${EMAIL}</a> about anything on this page.`,
        "This policy covers this website and its donation and rewards pages. Our games and the stores where you get them (Steam, Google Play, App Store and others) have their own privacy policies.",
      ],
    },
    {
      h2: "Visiting the website",
      body: [
        "You do not need an account to visit the site, and we do not use advertising or tracking cookies.",
        "The site is hosted by Cloudflare. Like any web host, Cloudflare processes technical data such as your IP address and browser to deliver the pages and protect them from attacks. We use Cloudflare Web Analytics to count visits: it uses no cookies and does not identify you, it only tells us totals such as how many people visited a page, from which country and from which website they came.",
        "Our fonts are served from our own site. YouTube videos only load if you press play, and then from YouTube's privacy-enhanced address (youtube-nocookie.com); from that moment YouTube's privacy policy applies.",
        "Links to Steam, Google Play, the App Store, Amazon, Discord and our social networks take you to those sites, which have their own privacy policies.",
      ],
    },
    {
      h2: "Donations",
      body: [
        "Payments are made with PayPal, in PayPal's own secure window. We never see or store your card details. PayPal shows us, in our PayPal account, what it shows any seller: your name, your email address and the amount, so that we can see and manage the donation. We do not copy these details to our website or to any other list.",
        "For monthly support, our rewards system receives from PayPal only your subscription ID (it starts with I-), your level, its status (active, cancelled…) and its dates. It does not receive your name, your email or your payment details.",
        "Your browser remembers your subscription ID (in its local storage, not a cookie) so that you can come back to your rewards page. You can delete it by clearing your browser's data for this site.",
      ],
    },
    {
      h2: "Monthly supporters' rewards",
      body: [
        "On the rewards page (/rewards) you can, if you want:",
        [
          "Choose the name that will appear in our games. We review every name before it appears: an automatic check by OpenAI's moderation service, and doubtful names are seen by our team on our private Discord channel. Approved names are published in a list our games read, and they stay in the games they were added to.",
          "Ask to appear on the Wall of Honour of the donate page (Benefactor level and up).",
          "Connect your Discord account. We receive your Discord user ID and use it to add you to our Discord server and give you the role of your level.",
          "Answer two optional questions (how you found us and what moved you to help us). Your answers are sent to our private team channel on Discord with your level only, without your name or subscription ID, and they are not stored on our website.",
        ],
        "These records are kept in Cloudflare's storage while they are needed for your rewards. You can change your name, remove it or leave the Wall of Honour on the same page at any time.",
      ],
    },
    {
      h2: "Why we use this data",
      body: [
        "We use it only to receive your support, give you the rewards you chose and keep the site safe. We do not sell it, rent it or use it for advertising. The legal basis is your consent (the name, the Wall of Honour, Discord and the questions are all optional) and what is needed to give you the rewards of your level.",
      ],
    },
    {
      h2: "Who processes data for us",
      body: [
        [
          "Cloudflare: hosting, security, visit statistics and the storage of the rewards system.",
          "PayPal: payments.",
          "Discord: our community server and the team channel where names and answers are reviewed.",
          "OpenAI: the automatic check of the names chosen for the games.",
          "YouTube: videos, only when you press play.",
        ],
        "Some of these companies are based outside the European Union and may process data in other countries, under their own data protection safeguards.",
      ],
    },
    {
      h2: "Your rights",
      body: [
        `You can ask us at any time to see, correct or delete the data we have about you, or object to its use. Write to <a href="mailto:${EMAIL}">${EMAIL}</a>; if it is about monthly support, include your subscription ID so we can find it. You can also complain to the data protection authority of your country.`,
      ],
    },
    {
      h2: "Children",
      body: [
        "Many of our games are for children, but donations, monthly support and Discord are meant for adults (or for children with a parent's help), as PayPal and Discord require.",
      ],
    },
    {
      h2: "Changes",
      body: [
        "If what we collect changes, we will update this page and its date.",
      ],
    },
  ] as { h2: string; body: (string | string[])[] }[],
};
