// The V3 promo page (/v3/): which clips a link plays, the text beside each, and the store name rule.
// Clip ids and groups follow the meta repo's docs/marketing/v3-videos/script.md; the clip files, lengths and
// captions are in src/data/v3-clips.json (scripts/import-v3-clips.mjs writes it).
//
//   /v3/?store=Solace%20Skin&v=I-D,M-D,M-B,S-ASSIST,O    the clips in order (the CRM composes them per store)
//   /v3/?store=Solace%20Skin&group=B                     a video of the script's Videos table
//
// `O` is the outro of the video's first main section (M-B → O-B), each ending on its own question to Copilot; O-E
// (the free group's) without a main section. O-SWITCH, the outro without a question, still plays when a link names it.

/** Opens the app in the merchant's Shopify admin (the store they're logged in to). */
export const CTA_URL = "https://admin.shopify.com/apps/revenuehunt";

export type Kind = "intro" | "main" | "short" | "outro";
export interface Section {
  kind: Kind;
  /** The chapter name on the player's bar, and the heading beside the video. */
  chapter: string;
  /** Intro: the page's headline. Main and short: the paragraph. */
  text: string;
  /** Intro: the line under the headline. */
  sub?: string;
  /** Main: three points under the paragraph. */
  points?: string[];
}

export const QUIZ_NOTE = "Your existing quizzes keep running while you explore. They aren’t migrated automatically.";

export const SECTIONS: Record<string, Section> = {
  "I-A": { kind: "intro", chapter: "Intro", text: "Your quiz can now chat with your shoppers", sub: "Your quiz already helps shoppers choose. In the new admin, a shopping assistant runs it inside a chat on your store." },
  "I-B": { kind: "intro", chapter: "Intro", text: "One quiz for every market", sub: "Four markets usually means four copies of the same quiz. In the new admin it's one quiz, translated in place." },
  "I-C": { kind: "intro", chapter: "Intro", text: "Make every quiz change prove itself first", sub: "Hundreds of shoppers take your quiz every month. Test a change on half of them before everyone sees it." },
  "I-D": { kind: "intro", chapter: "Intro", text: "Any look you want, just ask", sub: "You wrote your own CSS to make your quiz look right. In the new admin, you describe the look and Copilot builds it." },
  "I-E": { kind: "intro", chapter: "Intro", text: "A better quiz, in minutes", sub: "Still deciding if a quiz is worth it? Tell Copilot what you sell, and it builds one from your catalogue." },

  "M-A": {
    kind: "main", chapter: "Shopping assistant",
    text: "Shoppers ask your store a question in a chat. Your new shopping assistant runs your quiz right inside the conversation, and recommends exactly what your quiz would: same questions, same rules, same products.",
    points: ["It asks only what it doesn't know yet", "Shoppers add to cart and check out without leaving the chat", "Read every conversation in Chats, and see which ones led to a cart"],
  },
  "M-B": {
    kind: "main", chapter: "One quiz, every market",
    text: "Selling in four languages used to mean four copies of one quiz, and every change made four times. The new quiz is one quiz for every market.",
    points: ["Translate it in place, or let Copilot translate it", "Swap a product or an image for one market", "Choose where it shows, market by market, on one page"],
  },
  "M-C": {
    kind: "main", chapter: "Rollouts",
    text: "Changing a quiz is a guess until you test it. With Rollouts, half your shoppers see the new version and half keep the current one. Your shopping assistant can run the same test.",
    points: ["Each shopper keeps the version they got", "See starts, completion rate and orders for both versions", "Roll it out when it wins, roll it back when it doesn't"],
  },
  "M-D": {
    kind: "main", chapter: "Shape it with Copilot",
    text: "Every classic quiz hits a wall where the settings stop. In the new quiz, the Copilot you know has no limits: describe the look you want and watch the preview change.",
    points: ["Copilot can change any part of the quiz, design included", "Every change is a version you can restore", "Your own CSS still works, and your developer can edit the quiz directly"],
  },
  "M-E": {
    kind: "main", chapter: "Build it in minutes",
    text: "Building a quiz used to mean an afternoon in the builder. Now you tell Copilot what you sell, and it builds the whole quiz from your products.",
    points: ["Click any step to change it", "Publish it to your store when it's ready", "Analytics shows which answers turn into orders"],
  },

  "S-ASSIST": { kind: "short", chapter: "Shopping assistant", text: "A chat that sells on your store: shoppers ask, and it answers with products from your catalogue, day and night." },
  "S-QUIZCHAT": { kind: "short", chapter: "Your quiz in the chat", text: "When a shopper needs help choosing, the assistant runs your quiz in the chat and recommends what your quiz would." },
  "S-SUPPORT": { kind: "short", chapter: "Orders and policies", text: "It answers \"where's my order?\", and shipping and returns questions from your own policies." },
  "S-LANG": { kind: "short", chapter: "Every language", text: "A shopper writes in Spanish, and your shopping assistant replies in Spanish." },
  "S-ANALYTICS": { kind: "short", chapter: "Analytics", text: "One page shows what your quizzes and your assistant sold, market by market. And you can read every conversation." },
  "S-ROLLOUTS": { kind: "short", chapter: "Rollouts", text: "Test a change on half your shoppers before everyone sees it." },
  "S-COPILOT": { kind: "short", chapter: "Copilot", text: "The Copilot you know, without limits: ask for any change to your quiz, see it, keep it or undo it." },
  "S-MARKETS": { kind: "short", chapter: "Every market", text: "One quiz for every market and language. Translate it in place and edit it once." },

  "O-SWITCH": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
  "O-A": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
  "O-B": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
  "O-C": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
  "O-D": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
  "O-E": { kind: "outro", chapter: "Switch to the new admin", text: QUIZ_NOTE },
};

/** The script's Videos table. */
export const GROUPS: Record<string, string[]> = {
  A: ["I-A", "M-A", "S-SUPPORT", "S-ANALYTICS", "O-A"],
  B: ["I-B", "M-B", "S-LANG", "O-B"],
  C: ["I-C", "M-C", "S-ASSIST", "O-C"],
  D: ["I-D", "M-D", "S-ASSIST", "O-D"],
  E: ["I-E", "M-E", "S-ASSIST", "S-QUIZCHAT", "O-E"],
};

/** The clips a link asks for, in order: known ids only, each once; a short preview when none are left. */
export function pickClips(params: URLSearchParams): string[] {
  const asked = params.get("v")
    ? params.get("v")!.split(",").map((id) => id.trim().toUpperCase())
    : GROUPS[(params.get("group") || "").toUpperCase()] || [];
  const main = asked.find((id) => SECTIONS[id]?.kind === "main");
  const outro = main && SECTIONS[`O-${main.slice(2)}`] ? `O-${main.slice(2)}` : "O-E";
  const ids = [...new Set(asked.map((id) => (id === "O" ? outro : id)))].filter((id) => SECTIONS[id]);
  return ids.length ? ids : ["I-A", "M-A"];
}

// Anyone can put any text in a link, and the name shows on our domain: only a short, plain store name shows
// (letters, digits, spaces and the punctuation real shop names use), else none. Shown as text, never as HTML.
const STORE_NAME = /^[\p{L}\p{M}\p{N} &'’.,!?+:()/_|–—®™©°·-]{1,40}$/u;

export function cleanStoreName(raw: string | null): string {
  const name = (raw || "").normalize("NFC").replace(/\s+/g, " ").trim();
  return STORE_NAME.test(name) ? name : "";
}
