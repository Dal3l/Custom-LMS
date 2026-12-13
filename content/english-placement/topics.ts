// The placement test's topics: every block of the test checks one topic of one
// level and points at the lessons of our ready-made courses that teach it
// ("english-a2", "6.1" = English A2, module 6, lesson 1 — as numbered on the platform).
// Titles are course content (English grammar names), like lesson titles.

export type PlacementLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type PlacementSkill = "grammar" | "vocabulary" | "reading" | "listening";
export type LessonRef = { course: "english-a1" | "english-a2" | "english-b1" | "english-b2" | "english-c1"; n: string };
export type PlacementTopic = { key: string; level: PlacementLevel; skill: PlacementSkill; title: string; lessons: LessonRef[] };

export const LEVELS: PlacementLevel[] = ["A1", "A2", "B1", "B2", "C1"];
export const COURSE_OF: Record<PlacementLevel, LessonRef["course"]> = {
  A1: "english-a1",
  A2: "english-a2",
  B1: "english-b1",
  B2: "english-b2",
  C1: "english-c1",
};

/** The library courses the lessons belong to (content/<course>/course.ts). */
export const COURSE_IDS: Record<LessonRef["course"], string> = {
  "english-a1": "ed41ba8e-00d0-46e3-8314-6ed35197aeff",
  "english-a2": "5b0c2f7e-8a41-4d6e-9c3b-2e7a1f6d4a92",
  "english-b1": "10811520-58c5-4bfa-aa9e-f2ef58411c7c",
  "english-b2": "16c4b34d-a422-4384-b9a2-880ea4c250ad",
  "english-c1": "13794922-8171-4daa-a64a-00dab942e840",
};

/** The number of each course's first module on the platform (A2–C1 start with an entry test, module 0). */
export const FIRST_MODULE: Record<LessonRef["course"], number> = {
  "english-a1": 1,
  "english-a2": 0,
  "english-b1": 0,
  "english-b2": 0,
  "english-c1": 0,
};

const refs = (course: LessonRef["course"], ...ns: string[]): LessonRef[] => ns.map((n) => ({ course, n }));
const a1 = (...ns: string[]) => refs("english-a1", ...ns);
const a2 = (...ns: string[]) => refs("english-a2", ...ns);
const b1 = (...ns: string[]) => refs("english-b1", ...ns);
const b2 = (...ns: string[]) => refs("english-b2", ...ns);
const c1 = (...ns: string[]) => refs("english-c1", ...ns);

export const TOPICS: PlacementTopic[] = [
  // A1
  { key: "a1-be", level: "A1", skill: "grammar", title: "to be: am / is / are", lessons: a1("1.1", "1.2") },
  { key: "a1-this", level: "A1", skill: "grammar", title: "this / that / these / those, plurals", lessons: a1("2.1", "2.2") },
  { key: "a1-have", level: "A1", skill: "grammar", title: "have / has, possessive 's", lessons: a1("3.1", "3.2") },
  { key: "a1-there", level: "A1", skill: "grammar", title: "there is / there are, prepositions of place", lessons: a1("4.1", "4.2") },
  { key: "a1-ps", level: "A1", skill: "grammar", title: "Present Simple: + / − / ?", lessons: a1("5.1", "5.2", "6.1", "6.2") },
  { key: "a1-can", level: "A1", skill: "grammar", title: "can / can't", lessons: a1("7.1", "7.2") },
  { key: "a1-like", level: "A1", skill: "grammar", title: "like + -ing, object pronouns (me, him, them)", lessons: a1("8.1", "8.2") },
  { key: "a1-pc", level: "A1", skill: "grammar", title: "Present Continuous vs Present Simple", lessons: a1("10.1", "10.2") },
  { key: "a1-count", level: "A1", skill: "grammar", title: "countable / uncountable, some / any, how much / how many", lessons: a1("11.1", "11.2") },
  { key: "a1-past", level: "A1", skill: "grammar", title: "was / were, Past Simple (first steps)", lessons: a1("12.1", "12.2") },
  { key: "a1-time", level: "A1", skill: "grammar", title: "in / on / at with time, dates", lessons: a1("5.3", "3.5") },
  { key: "a1-vocab", level: "A1", skill: "vocabulary", title: "Everyday words: family, food, clothes, the body, the city", lessons: a1("3.1", "10.4", "11.1", "10.2", "9.1") },
  { key: "a1-reading", level: "A1", skill: "reading", title: "Reading: short everyday texts", lessons: a1("3.3", "6.3") },
  { key: "a1-listening", level: "A1", skill: "listening", title: "Listening: simple dialogues", lessons: a1("3.4", "5.4") },

  // A2
  { key: "a2-past", level: "A2", skill: "grammar", title: "Past Simple: questions, irregular verbs", lessons: a2("1.1", "1.2") },
  { key: "a2-pastcont", level: "A2", skill: "grammar", title: "Past Continuous, when / while", lessons: a2("2.1", "2.2") },
  { key: "a2-compare", level: "A2", skill: "grammar", title: "comparatives, superlatives, as … as", lessons: a2("3.1", "3.2") },
  { key: "a2-future", level: "A2", skill: "grammar", title: "future: going to, Present Continuous, will, might", lessons: a2("4.1", "4.2", "5.1", "5.2") },
  { key: "a2-pp", level: "A2", skill: "grammar", title: "Present Perfect: ever / never, vs Past Simple", lessons: a2("6.1", "6.2") },
  { key: "a2-pp2", level: "A2", skill: "grammar", title: "just / already / yet, for / since", lessons: a2("7.1", "7.2") },
  { key: "a2-modals", level: "A2", skill: "grammar", title: "have to / must / mustn't / should", lessons: a2("8.1", "8.3") },
  { key: "a2-quant", level: "A2", skill: "grammar", title: "a few / a little / much / many, too / enough", lessons: a2("9.1", "9.2") },
  { key: "a2-patterns", level: "A2", skill: "grammar", title: "adverbs, -ed / -ing adjectives, want to / enjoy -ing", lessons: a2("10.1", "10.2") },
  { key: "a2-relative", level: "A2", skill: "grammar", title: "who / which / that / where, mine / yours", lessons: a2("11.1", "11.2") },
  { key: "a2-cond", level: "A2", skill: "grammar", title: "Zero and First Conditional", lessons: a2("12.1", "12.2") },
  { key: "a2-vocab", level: "A2", skill: "vocabulary", title: "Travel, health, work, describing people and places", lessons: a2("1.4", "7.4", "9.4", "11.1", "11.4") },
  { key: "a2-reading", level: "A2", skill: "reading", title: "Reading: articles and messages", lessons: a2("3.4", "9.3") },
  { key: "a2-listening", level: "A2", skill: "listening", title: "Listening: conversations and announcements", lessons: a2("11.4", "12.1") },

  // B1
  { key: "b1-ppc", level: "B1", skill: "grammar", title: "Present Perfect Continuous, state verbs", lessons: b1("1.1", "1.2") },
  { key: "b1-narrative", level: "B1", skill: "grammar", title: "Past Perfect, narrative tenses", lessons: b1("2.1", "2.2") },
  { key: "b1-usedto", level: "B1", skill: "grammar", title: "used to / would, be used to / get used to", lessons: b1("3.1", "3.2") },
  { key: "b1-future", level: "B1", skill: "grammar", title: "Future Continuous, when / as soon as + present", lessons: b1("4.1", "4.2") },
  { key: "b1-ability", level: "B1", skill: "grammar", title: "could / was able to / managed to", lessons: b1("5.2") },
  { key: "b1-passive", level: "B1", skill: "grammar", title: "the passive", lessons: b1("6.1", "6.2") },
  { key: "b1-verbpat", level: "B1", skill: "grammar", title: "-ing or to-infinitive, make / let / allow", lessons: b1("7.1", "7.2") },
  { key: "b1-cond2", level: "B1", skill: "grammar", title: "Second Conditional, unless / in case", lessons: b1("8.1", "8.2") },
  { key: "b1-reported", level: "B1", skill: "grammar", title: "reported speech", lessons: b1("9.1", "9.2") },
  { key: "b1-deduction", level: "B1", skill: "grammar", title: "must / might / can't (+ have done)", lessons: b1("10.1", "10.2") },
  { key: "b1-relative", level: "B1", skill: "grammar", title: "relative clauses, both / either / neither", lessons: b1("11.1", "11.2") },
  { key: "b1-wish", level: "B1", skill: "grammar", title: "I wish / If only, Third Conditional", lessons: b1("12.1", "12.2") },
  { key: "b1-vocab", level: "B1", skill: "vocabulary", title: "Phrasal verbs, work and study, media, money", lessons: b1("1.1", "5.1", "6.2", "8.1") },
  { key: "b1-reading", level: "B1", skill: "reading", title: "Reading: longer articles, opinions", lessons: b1("6.3", "10.3") },
  { key: "b1-listening", level: "B1", skill: "listening", title: "Listening: interviews and stories", lessons: b1("9.2", "2.2") },

  // B2
  { key: "b2-questions", level: "B2", skill: "grammar", title: "question forms, indirect questions, auxiliaries", lessons: b2("1.1", "1.2") },
  { key: "b2-narrative", level: "B2", skill: "grammar", title: "Past Perfect Continuous, so / such … that", lessons: b2("2.1", "2.2") },
  { key: "b2-verbpat", level: "B2", skill: "grammar", title: "gerund and infinitive (advanced), verbs of perception", lessons: b2("3.1", "3.2") },
  { key: "b2-future", level: "B2", skill: "grammar", title: "Future Perfect, the future in the past", lessons: b2("4.1", "4.2") },
  { key: "b2-modalspast", level: "B2", skill: "grammar", title: "needn't have / should have / be supposed to", lessons: b2("5.1", "5.2") },
  { key: "b2-passive", level: "B2", skill: "grammar", title: "It is said that… / He is said to…, have something done", lessons: b2("6.1", "6.2") },
  { key: "b2-reporting", level: "B2", skill: "grammar", title: "reporting verbs (accuse of, persuade to…)", lessons: b2("7.1", "7.2") },
  { key: "b2-cond", level: "B2", skill: "grammar", title: "mixed conditionals, wish + past perfect, alternatives to if", lessons: b2("8.1", "8.2") },
  { key: "b2-deduction", level: "B2", skill: "grammar", title: "past deduction: must have been doing, can't have", lessons: b2("9.1", "9.2") },
  { key: "b2-participle", level: "B2", skill: "grammar", title: "participle clauses, advanced relative clauses", lessons: b2("10.1", "10.2") },
  { key: "b2-emphasis", level: "B2", skill: "grammar", title: "cleft sentences, inversion (Never have I…)", lessons: b2("11.1", "11.2") },
  { key: "b2-linkers", level: "B2", skill: "grammar", title: "although / despite / whereas, word formation", lessons: b2("12.1", "12.3") },
  { key: "b2-vocab", level: "B2", skill: "vocabulary", title: "Collocations, idioms, abstract topics", lessons: b2("1.2", "3.2", "8.2", "11.1") },
  { key: "b2-reading", level: "B2", skill: "reading", title: "Reading: opinion and detail in long texts", lessons: b2("3.3", "8.3") },
  { key: "b2-listening", level: "B2", skill: "listening", title: "Listening: talks and discussions", lessons: b2("11.3", "9.3") },

  // C1
  { key: "c1-habits", level: "C1", skill: "grammar", title: "perfect forms, habits (will keep -ing, would)", lessons: c1("1.1", "1.2") },
  { key: "c1-unreal", level: "C1", skill: "grammar", title: "inverted conditionals, the unreal past (it's high time…)", lessons: c1("2.1", "2.2") },
  { key: "c1-hedging", level: "C1", skill: "grammar", title: "hedging and distancing, comment adverbs", lessons: c1("3.1", "3.2") },
  { key: "c1-future", level: "C1", skill: "grammar", title: "the future at C1: be to, be on the verge of", lessons: c1("4.1", "4.2") },
  { key: "c1-subjunctive", level: "C1", skill: "grammar", title: "the subjunctive, whatever / no matter", lessons: c1("5.1", "5.2") },
  { key: "c1-nominal", level: "C1", skill: "grammar", title: "nominalization and cohesion", lessons: c1("6.1", "6.2") },
  { key: "c1-fronting", level: "C1", skill: "grammar", title: "cleft sentences and fronting", lessons: c1("7.1", "7.2") },
  { key: "c1-modals", level: "C1", skill: "grammar", title: "complex modals, need / dare", lessons: c1("8.1", "8.2") },
  { key: "c1-ellipsis", level: "C1", skill: "grammar", title: "ellipsis and substitution, register", lessons: c1("9.1", "9.2") },
  { key: "c1-passive", level: "C1", skill: "grammar", title: "the passive and causatives at C1", lessons: c1("10.1", "10.2") },
  { key: "c1-participle", level: "C1", skill: "grammar", title: "absolute constructions, comparing and quantifying", lessons: c1("11.1", "11.2") },
  { key: "c1-linkers", level: "C1", skill: "grammar", title: "advanced linkers and concession, word formation", lessons: c1("12.1", "12.3") },
  { key: "c1-vocab", level: "C1", skill: "vocabulary", title: "Advanced collocations and idiomatic language", lessons: c1("3.2", "9.2", "11.1", "12.1") },
  { key: "c1-reading", level: "C1", skill: "reading", title: "Reading: implication, tone and attitude", lessons: c1("3.3", "9.3") },
  { key: "c1-listening", level: "C1", skill: "listening", title: "Listening: lectures and nuanced opinions", lessons: c1("5.3", "11.3") },
];

export const topicByKey = new Map(TOPICS.map((t) => [t.key, t]));
