// Data shared by every language: the site address, social links, store links and the
// facts used in structured data. Page texts live in content/<language>/.

export const SITE_URL = "https://www.biblegamesproject.com";
export const SITE_NAME = "Bible Games Project";
export const EMAIL = "biblegamesproject@gmail.com";
export const PAYPAL_CAMPAIGN = "https://www.paypal.com/donate?campaign_id=5MYZAE9BRQXQ2";

export const SOCIAL: Record<string, { name: string; url: string }> = {
  tiktok: { name: "TikTok", url: "https://www.tiktok.com/@biblegamesproject" },
  instagram: { name: "Instagram", url: "https://www.instagram.com/biblegamesproject/" },
  youtube: { name: "YouTube", url: "https://www.youtube.com/channel/UC94lXC7vzvH2PCBMNqEPITg" },
  discord: { name: "Discord", url: "https://discord.gg/fY465r2kDx" },
};

export const STEAM = {
  trueChrist: "https://store.steampowered.com/app/4244150/True_Christ/",
  edenToHeaven: "https://store.steampowered.com/app/5646620/Eden_to_Heaven/",
  exodusSurvivors: "https://store.steampowered.com/app/4102420/Exodus_Survivors/",
  didacticJesus: "https://store.steampowered.com/app/2138140/Didactic_Jesus_Game/",
  theLostSheep: "https://store.steampowered.com/app/2298350/The_Lost_Sheep/",
};

/** Joan Sabé Martínez's books (Amazon author page B0HPYD3N6H; checked on amazon.es 2026-12-09: two paperbacks, one Kindle). */
export const BOOKS = {
  gospiStoryOfJesus: "https://www.amazon.com/dp/B0HQ5FQHWL",
  gospiBirthOfJesus: "https://www.amazon.com/dp/B0HPJPJ7RT",
  adamAndEve: "https://www.amazon.com/dp/B0HP67M7MQ",
};

export const STORE = {
  didacticJesusAndroid: "https://play.google.com/store/apps/details?id=com.biblegamesproject.pro&pcampaignid=web_share",
  didacticJesusDemoAndroid: "https://play.google.com/store/apps/details?id=com.biblegamesproject.didacticjesusgame",
  didacticJesusIos: "https://apps.apple.com/es/app/didactic-jesus-game-bible/id6740145520",
  theLostSheepAndroid: "https://play.google.com/store/apps/details?id=com.JoanSabe.TheLostSheep",
  theLostSheepIos: "https://apps.apple.com/es/app/the-lost-sheep-bible-game/id6740145333?platform=iphone",
  bibleUnlockedAndroid: "https://play.google.com/store/apps/details?id=com.biblegames.eden&pcampaignid=web_share",
  bibleUnlockedIos: "https://apps.apple.com/es/app/bible-unlocked-100-historias/id6775889176?l=ca",
  bibleTriviaRunAndroid: "https://play.google.com/store/apps/details?id=com.biblegames.acent&pcampaignid=web_share",
  bibleTriviaRunIos: "https://apps.apple.com/us/app/bible-trivia-run-quiz-game/id6781288598",
  bibledooOnline: "https://bgp-bible-games-for-kids.pages.dev/",
};

/** Where "Play now" takes a visitor (owner 2026-12-26: one step less): Android → Google Play, iPhone/iPad → App Store,
 *  a computer → Steam. With no link for the device, the button keeps going to the game's page on this site, which
 *  is also what the HTML says (Google sees the same links as before; site.js swaps them only on a real click). */
export const PLAY_LINKS: Record<string, { pc?: string; android?: string; ios?: string }> = {
  "/didactic-jesus": { pc: STEAM.didacticJesus, android: STORE.didacticJesusAndroid, ios: STORE.didacticJesusIos },
  "/the-lost-sheep": { pc: STEAM.theLostSheep, android: STORE.theLostSheepAndroid, ios: STORE.theLostSheepIos },
  "/bible-unlocked": { android: STORE.bibleUnlockedAndroid, ios: STORE.bibleUnlockedIos },
  "/bible-trivia-run": { android: STORE.bibleTriviaRunAndroid, ios: STORE.bibleTriviaRunIos },
};

/** Facts for the VideoGame structured data of each game page (only what the site states). */
export const GAMES: Record<string, { name: string; platforms: string[]; links: string[]; image: string }> = {
  didacticJesus: {
    name: "Didactic Jesus",
    platforms: ["Windows", "Mac", "Android", "iOS"],
    links: [STEAM.didacticJesus, STORE.didacticJesusAndroid, STORE.didacticJesusIos],
    image: "didactic-jesus-cover",
  },
  theLostSheep: {
    name: "The Lost Sheep",
    platforms: ["Windows", "Mac", "Android", "iOS"],
    links: [STEAM.theLostSheep, STORE.theLostSheepAndroid, STORE.theLostSheepIos],
    image: "the-lost-sheep-cover",
  },
  bibleUnlocked: {
    name: "Bible Unlocked",
    platforms: ["Android", "iOS"],
    links: [STORE.bibleUnlockedAndroid, STORE.bibleUnlockedIos],
    image: "bible-unlocked-cover",
  },
  bibleTriviaRun: {
    name: "Bible Trivia Run",
    platforms: ["Android", "iOS"],
    links: [STORE.bibleTriviaRunAndroid, STORE.bibleTriviaRunIos],
    image: "bible-trivia-run-cover",
  },
  trueChrist: {
    name: "True Christ",
    platforms: ["PC"],
    links: [STEAM.trueChrist],
    image: "true-christ-cover-2026",
  },
};

/** Languages. Phase 1 builds English only; the others are added in phase 3. */
export const LANGUAGES = [
  { code: "en", hreflang: "en", dir: "ltr", prefix: "", label: "English" },
] as const;
