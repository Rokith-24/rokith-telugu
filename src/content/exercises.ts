// Exercises only use words introduced in vocabulary.ts.

export type Exercise =
  | { id: string; kind: "understand"; te: string; en: string; breakdown: { te: string; en: string }[] }
  | { id: string; kind: "choice"; prompt: string; options: string[]; answer: string; explanation: string }
  | { id: string; kind: "fill"; before: string; after: string; en: string; options: string[]; answer: string; explanation: string }
  | { id: string; kind: "arrange"; en: string; tokens: string[]; accepted: string[]; explanation: string }
  | { id: string; kind: "typed"; prompt: string; hints?: string[]; accepted: string[]; explanation: string };

export type ExerciseSet = { id: string; title: string; description: string; exercises: Exercise[] };

export const sentenceSets: ExerciseSet[] = [
  {
    id: "understand",
    title: "Understand complete examples",
    description: "Read real sentences broken into pieces.",
    exercises: [
      { id: "u1", kind: "understand", te: "Naaku neellu kaavaali.", en: "I want water.", breakdown: [{ te: "Naaku", en: "to me" }, { te: "neellu", en: "water" }, { te: "kaavaali", en: "is wanted" }] },
      { id: "u2", kind: "understand", te: "Nenu bazaar ki veltaanu.", en: "I will go to the market.", breakdown: [{ te: "Nenu", en: "I" }, { te: "bazaar ki", en: "to the market" }, { te: "veltaanu", en: "will go" }] },
      { id: "u3", kind: "understand", te: "Meeru ekkada unnaaru?", en: "Where are you? (respectful)", breakdown: [{ te: "Meeru", en: "you (respectful)" }, { te: "ekkada", en: "where" }, { te: "unnaaru", en: "are" }] },
    ],
  },
  {
    id: "fill",
    title: "Fill in the missing word",
    description: "Complete a sentence you've already seen.",
    exercises: [
      { id: "f1", kind: "fill", before: "Naaku kaafi", after: ".", en: "I want coffee.", options: ["kaavaali", "vaddu", "ledu"], answer: "kaavaali", explanation: "Kaavaali means want/need. Vaddu means don't want." },
      { id: "f2", kind: "fill", before: "Idi", after: "?", en: "How much is this?", options: ["ekkada", "entha", "eppudu"], answer: "entha", explanation: "Entha = how much. Ekkada = where, eppudu = when." },
      { id: "f3", kind: "fill", before: "Naaku kaaram", after: ".", en: "I don't want it spicy.", options: ["kaavaali", "vaddu", "avunu"], answer: "vaddu", explanation: "Vaddu is used to refuse something you don't want." },
    ],
  },
  {
    id: "arrange",
    title: "Arrange the words",
    description: "Telugu puts the action at the end.",
    exercises: [
      { id: "a1", kind: "arrange", en: "I will eat rice.", tokens: ["tintaanu", "Nenu", "annam"], accepted: ["nenu annam tintaanu", "annam nenu tintaanu"], explanation: "Doer, then object, then verb: Nenu annam tintaanu." },
      { id: "a2", kind: "arrange", en: "Please give (me) water.", tokens: ["ivvandi", "neellu"], accepted: ["neellu ivvandi"], explanation: "The thing comes first, then the request: Neellu ivvandi." },
      { id: "a3", kind: "arrange", en: "I will go to the market.", tokens: ["veltaanu", "ki", "Nenu", "bazaar"], accepted: ["nenu bazaar ki veltaanu", "bazaar ki nenu veltaanu"], explanation: "“ki” follows the place: bazaar ki. The verb veltaanu comes last." },
    ],
  },
  {
    id: "substitute",
    title: "Swap a word into a pattern",
    description: "Reuse a pattern with new vocabulary.",
    exercises: [
      { id: "s1", kind: "typed", prompt: "Pattern: Naaku neellu kaavaali (I want water). Now say: “I want milk.”", hints: ["milk = paalu"], accepted: ["naaku paalu kaavaali"], explanation: "Swap neellu for paalu: Naaku paalu kaavaali." },
      { id: "s2", kind: "typed", prompt: "Pattern: Nenu kaafi taagutaanu (I will drink coffee). Now say: “I will drink water.”", hints: ["water = neellu"], accepted: ["nenu neellu taagutaanu"], explanation: "Swap kaafi for neellu: Nenu neellu taagutaanu." },
    ],
  },
  {
    id: "construct",
    title: "Build it with hints",
    description: "Put together a sentence from clues.",
    exercises: [
      { id: "c1", kind: "typed", prompt: "Say to a shopkeeper: “A little less, please.” (make it a little less)", hints: ["a little = koncham", "less = takkuva", "please do = cheyyandi"], accepted: ["koncham takkuva cheyyandi"], explanation: "Koncham takkuva cheyyandi — literally “do a little less”." },
      { id: "c2", kind: "typed", prompt: "Ask politely: “How much per kilo?”", hints: ["kilo", "how much = entha"], accepted: ["kilo entha", "oka kilo entha"], explanation: "Kilo entha? is the everyday market question." },
    ],
  },
  {
    id: "free",
    title: "Try it on your own",
    description: "No hints — just say it.",
    exercises: [
      { id: "o1", kind: "typed", prompt: "Ask an elder: “Are you well?”", accepted: ["meeru baagunnaaraa", "baagunnaaraa"], explanation: "Meeru baagunnaaraa? — use Meeru with elders." },
      { id: "o2", kind: "typed", prompt: "Say: “I don't want salt.”", accepted: ["naaku uppu vaddu"], explanation: "Naaku uppu vaddu — same pattern as Naaku kaaram vaddu." },
    ],
  },
];

export const scenarios: ExerciseSet[] = [
  {
    id: "scn-market",
    title: "At the vegetable market",
    description: "Ask the price and bargain gently.",
    exercises: [
      { id: "m1", kind: "choice", prompt: "You point at tomatoes. What do you ask?", options: ["Idi entha?", "Idi ekkada?", "Idi eppudu?"], answer: "Idi entha?", explanation: "Entha asks “how much”." },
      { id: "m2", kind: "choice", prompt: "The price is too high. You say…", options: ["Ekkuva", "Avunu", "Dhanyavaadaalu"], answer: "Ekkuva", explanation: "Ekkuva — “that's too much”." },
    ],
  },
  {
    id: "scn-food",
    title: "Ordering food",
    description: "Tell someone what you'd like.",
    exercises: [
      { id: "m3", kind: "choice", prompt: "You'd like coffee, not milk. Which fits?", options: ["Naaku kaafi kaavaali.", "Naaku kaafi vaddu.", "Naaku paalu kaavaali."], answer: "Naaku kaafi kaavaali.", explanation: "kaavaali = want; kaafi = coffee." },
      { id: "m4", kind: "choice", prompt: "The waiter asks if it's okay. You agree:", options: ["Sare", "Ledu", "Enti"], answer: "Sare", explanation: "Sare means okay." },
    ],
  },
];

export const allExercises: Exercise[] = [...sentenceSets, ...scenarios].flatMap((s) => s.exercises);
export const gradable = (e: Exercise) => e.kind !== "understand";
export const exerciseById = (id: string) => allExercises.find((e) => e.id === id);
