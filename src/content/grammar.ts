import type { Exercise } from "./exercises";

export type GrammarTopic = {
  id: string;
  title: string;
  summary: string;
  prerequisites: string[];
  meaning: string;
  when: string;
  explanation: string;
  examples: { te: string; en: string }[];
  practice: Exercise[];
};

export const grammarTopics: GrammarTopic[] = [
  {
    id: "pronouns",
    title: "Pronouns and respect",
    summary: "Nuvvu vs Meeru — choosing how to say “you”.",
    prerequisites: ["People and Pronouns vocabulary"],
    meaning: "Telugu has two ways to say “you”.",
    when: "Use Meeru with strangers, elders, shopkeepers and anyone you're unsure about. Use Nuvvu with close friends and children.",
    explanation: "Meeru is also the plural “you all”. Verbs change to match: Meeru … unnaaru. When in doubt, Meeru is always safe.",
    examples: [
      { te: "Meeru baagunnaaraa?", en: "Are you well? (respectful)" },
      { te: "Meeru ekkada unnaaru?", en: "Where are you? (respectful)" },
    ],
    practice: [
      { id: "g-p1", kind: "choice", prompt: "You're speaking to an older shopkeeper. Which “you”?", options: ["Nuvvu", "Meeru"], answer: "Meeru", explanation: "Meeru is respectful and right for elders and strangers." },
    ],
  },
  {
    id: "order",
    title: "Basic sentence order",
    summary: "The action goes last.",
    prerequisites: ["Pronouns and respect", "Common Verbs vocabulary"],
    meaning: "Telugu sentences usually run: who → what/where → action.",
    when: "Almost every simple statement.",
    explanation: "Where English says “I eat rice”, Telugu says “I rice eat”. Little words like “ki” (to) come after the place, not before.",
    examples: [
      { te: "Nenu annam tintaanu.", en: "I will eat rice." },
      { te: "Nenu bazaar ki veltaanu.", en: "I will go to the market." },
    ],
    practice: [
      { id: "g-o1", kind: "arrange", en: "I will drink coffee.", tokens: ["taagutaanu", "kaafi", "Nenu"], accepted: ["nenu kaafi taagutaanu", "kaafi nenu taagutaanu"], explanation: "The verb taagutaanu goes last." },
    ],
  },
  {
    id: "questions",
    title: "Question words",
    summary: "Entha, ekkada, eppudu, ela, enti.",
    prerequisites: ["Questions and Responses vocabulary"],
    meaning: "Question words replace the thing you're asking about.",
    when: "Asking prices, places, times and ways.",
    explanation: "The question word usually sits just before the verb, or at the end when there's no verb: Idi entha?",
    examples: [
      { te: "Idi entha?", en: "How much is this?" },
      { te: "Meeru ekkada unnaaru?", en: "Where are you?" },
    ],
    practice: [
      { id: "g-q1", kind: "fill", before: "Meeru", after: "unnaaru?", en: "Where are you?", options: ["ekkada", "entha", "ela"], answer: "ekkada", explanation: "Ekkada = where." },
    ],
  },
  {
    id: "wants",
    title: "Wants and needs",
    summary: "Naaku … kaavaali / vaddu.",
    prerequisites: ["Basic sentence order", "Market and Shopping vocabulary"],
    meaning: "“To me, X is wanted” — Telugu's way of saying “I want X”.",
    when: "Ordering, shopping, asking for help.",
    explanation: "Start with Naaku (to me), add the thing, end with kaavaali (want) or vaddu (don't want). No need to change the verb for different things.",
    examples: [
      { te: "Naaku neellu kaavaali.", en: "I want water." },
      { te: "Naaku kaaram vaddu.", en: "I don't want it spicy." },
    ],
    practice: [
      { id: "g-w1", kind: "typed", prompt: "Say: “I want rice.”", hints: ["rice = annam"], accepted: ["naaku annam kaavaali"], explanation: "Naaku annam kaavaali." },
    ],
  },
  {
    id: "tense",
    title: "Past, present and future with Nenu",
    summary: "One verb, three endings.",
    prerequisites: ["Basic sentence order"],
    meaning: "The verb ending shows when something happens. With Nenu (I), endings end in -aanu.",
    when: "Talking about what you did, are doing, or will do.",
    explanation: "Tinu (eat): tinnaanu = I ate · tintunnaanu = I am eating · tintaanu = I will eat / I eat (habit). Vellu (go): vellaanu · veltunnaanu · veltaanu. Just learn these as set forms for now.",
    examples: [
      { te: "Nenu annam tinnaanu.", en: "I ate rice." },
      { te: "Nenu annam tintunnaanu.", en: "I am eating rice." },
      { te: "Nenu bazaar ki veltaanu.", en: "I will go to the market." },
    ],
    practice: [
      { id: "g-t1", kind: "choice", prompt: "Which means “I ate”?", options: ["tintaanu", "tinnaanu", "tintunnaanu"], answer: "tinnaanu", explanation: "tinnaanu is past; tintunnaanu is ongoing; tintaanu is future/habit." },
    ],
  },
];

export const grammarExercises = grammarTopics.flatMap((t) => t.practice);
