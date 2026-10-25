// Starter vocabulary. Romanization: long vowels doubled (aa, ee, oo), "ch" as in church.
// All entries are drafts pending fluent-speaker review (see `reviewed`).

export type Word = {
  id: string;
  te: string;
  en: string;
  note?: string;
  example?: { te: string; en: string };
};

export type Collection = {
  id: string;
  title: string;
  description: string;
  icon: "sun" | "utensils" | "basket" | "help" | "users" | "footprints";
  tone: "sage" | "butter" | "clay" | "primary";
  words: Word[];
};

export const CONTENT_REVIEWED = false;

export const collections: Collection[] = [
  {
    id: "essentials",
    title: "Everyday Essentials",
    description: "Greetings, yes and no, and the words you reach for all day.",
    icon: "sun",
    tone: "sage",
    words: [
      { id: "namaskaaram", te: "Namaskaaram", en: "Hello / Greetings", note: "Polite greeting for any time of day." },
      { id: "avunu", te: "Avunu", en: "Yes" },
      { id: "kaadu", te: "Kaadu", en: "No / It is not", note: "Denies what something is. Compare with Ledu." },
      { id: "ledu", te: "Ledu", en: "No / There isn't", note: "Says something is absent or didn't happen." },
      { id: "sare", te: "Sare", en: "Okay / Alright" },
      { id: "dhanyavaadaalu", te: "Dhanyavaadaalu", en: "Thank you", note: "Formal. In casual speech many people simply say “thanks”." },
      { id: "neellu", te: "Neellu", en: "Water", example: { te: "Neellu ivvandi.", en: "Please give (me) water." } },
      { id: "idi", te: "Idi", en: "This (thing)", example: { te: "Idi entha?", en: "How much is this?" } },
      { id: "ikkada", te: "Ikkada", en: "Here" },
      { id: "ippudu", te: "Ippudu", en: "Now" },
    ],
  },
  {
    id: "food",
    title: "Food and Eating",
    description: "Rice, curry, coffee and what you'd like on your plate.",
    icon: "utensils",
    tone: "butter",
    words: [
      { id: "annam", te: "Annam", en: "Cooked rice", note: "Also used loosely to mean “a meal”." },
      { id: "kura", te: "Kura", en: "Curry / vegetable dish" },
      { id: "paalu", te: "Paalu", en: "Milk" },
      { id: "kaafi", te: "Kaafi", en: "Coffee", example: { te: "Naaku kaafi kaavaali.", en: "I want coffee." } },
      { id: "uppu", te: "Uppu", en: "Salt" },
      { id: "kaaram", te: "Kaaram", en: "Spicy heat / chilli", example: { te: "Naaku kaaram vaddu.", en: "I don't want it spicy." } },
    ],
  },
  {
    id: "market",
    title: "Market and Shopping",
    description: "Prices, quantities and asking for what you need.",
    icon: "basket",
    tone: "clay",
    words: [
      { id: "bazaar", te: "Bazaar", en: "Market" },
      { id: "kilo", te: "Kilo", en: "Kilogram" },
      { id: "koncham", te: "Koncham", en: "A little" },
      { id: "ekkuva", te: "Ekkuva", en: "More / Too much" },
      { id: "takkuva", te: "Takkuva", en: "Less" },
      { id: "kaavaali", te: "Kaavaali", en: "Want / Need", note: "Used with Naaku: “Naaku … kaavaali” = I want …" },
      { id: "vaddu", te: "Vaddu", en: "Don't want", note: "The opposite of kaavaali." },
      { id: "ivvandi", te: "Ivvandi", en: "Please give", note: "Respectful request form of “give”." },
    ],
  },
  {
    id: "questions",
    title: "Questions and Responses",
    description: "What, where, how much — and how to answer.",
    icon: "help",
    tone: "sage",
    words: [
      { id: "enti", te: "Enti", en: "What" },
      { id: "ekkada", te: "Ekkada", en: "Where", example: { te: "Meeru ekkada unnaaru?", en: "Where are you?" } },
      { id: "eppudu", te: "Eppudu", en: "When" },
      { id: "entha", te: "Entha", en: "How much" },
      { id: "ela", te: "Ela", en: "How" },
      { id: "baagunnaaraa", te: "Baagunnaaraa?", en: "Are you well?", note: "Respectful; asked to someone you address as Meeru." },
      { id: "baagunnaanu", te: "Baagunnaanu", en: "I am well" },
    ],
  },
  {
    id: "people",
    title: "People and Pronouns",
    description: "I, you, we — and the difference between casual and respectful.",
    icon: "users",
    tone: "butter",
    words: [
      { id: "nenu", te: "Nenu", en: "I" },
      { id: "naaku", te: "Naaku", en: "To me / For me", note: "Used for wants and feelings: Naaku … kaavaali." },
      { id: "nuvvu", te: "Nuvvu", en: "You (informal, one person)", note: "For close friends, younger people, family. Can sound rude to elders." },
      { id: "meeru", te: "Meeru", en: "You (respectful or plural)", note: "Safe default with strangers, elders and shopkeepers." },
      { id: "atanu", te: "Atanu", en: "He" },
      { id: "aame", te: "Aame", en: "She" },
      { id: "manam", te: "Manam", en: "We (including you)" },
      { id: "memu", te: "Memu", en: "We (not including you)" },
    ],
  },
  {
    id: "verbs",
    title: "Common Verbs",
    description: "Eat, drink, go, come — the actions of a day.",
    icon: "footprints",
    tone: "clay",
    words: [
      { id: "tinu", te: "Tinu", en: "To eat", example: { te: "Nenu annam tintaanu.", en: "I will eat rice." } },
      { id: "taagu", te: "Taagu", en: "To drink", example: { te: "Nenu kaafi taagutaanu.", en: "I will drink coffee." } },
      { id: "vellu", te: "Vellu", en: "To go", example: { te: "Nenu bazaar ki veltaanu.", en: "I will go to the market." } },
      { id: "unnaaru", te: "Unnaaru", en: "Are (you, respectful)", note: "From “undu” (to be/stay). Meeru … unnaaru." },
      { id: "ki", te: "ki", en: "To (a place)", note: "Attached after the place: bazaar ki = to the market." },
    ],
  },
];

export const allWords: (Word & { collectionId: string })[] = collections.flatMap((c) =>
  c.words.map((w) => ({ ...w, collectionId: c.id })),
);

export const wordById = (id: string) => allWords.find((w) => w.id === id);
