// The placement report: from the student's first-try results per topic to a
// level, where to start in our courses and the gaps to fill. Pure functions —
// the same answers always give the same report (the AI only explains it).
import { LEVELS, TOPICS, type LessonRef, type PlacementLevel, type PlacementTopic } from "../../../content/english-placement/topics";

/** One question of the test: its topic and how the student did on the FIRST try (null: not answered). */
export type ItemOutcome = { topic: string; right: boolean | null };

export type TopicResult = PlacementTopic & { total: number; answered: number; right: number };
export type LevelResult = { level: PlacementLevel; total: number; answered: number; right: number; taken: boolean; score: number };

export type PlacementReport = {
  levels: LevelResult[];
  /** the level the student has: null = not yet A1 */
  level: PlacementLevel | null;
  /** the next level is already partly known (e.g. "A2+") */
  plus: boolean;
  /** where to start: the course of the next level and the first lesson to take there; null when C1 is passed */
  start: { level: PlacementLevel; lesson: LessonRef | null; known: TopicResult[] } | null;
  /** topics of the passed levels (and the start level's known part excluded) that need work, most urgent first */
  gaps: TopicResult[];
  answered: number;
};

/** The key of a lesson reference ("english-a2|6.1"). */
export const refKey = (ref: LessonRef) => `${ref.course}|${ref.n}`;

/** A level counts as passed with half right on the first try (below it the test stops by itself). */
export const PASS = 0.5;
/** A topic is "known" with 2 of 3 right (and all answered). */
export const KNOWN = 2 / 3;
/** "+" when the next level already has 30% right. */
export const PLUS = 0.3;

const levelIndex = (l: PlacementLevel) => LEVELS.indexOf(l);
/** "6.1" → 6 * 100 + 1, for the course order. */
const order = (ref: LessonRef) => {
  const [m, l] = ref.n.split(".").map(Number);
  return (m ?? 0) * 100 + (l ?? 0);
};
const known = (t: TopicResult) => t.total > 0 && t.answered === t.total && t.right / t.total >= KNOWN;

export function topicResults(items: ItemOutcome[]): TopicResult[] {
  return TOPICS.map((topic) => {
    const mine = items.filter((i) => i.topic === topic.key);
    return {
      ...topic,
      total: mine.length,
      answered: mine.filter((i) => i.right !== null).length,
      right: mine.filter((i) => i.right === true).length,
    };
  });
}

export function placementReport(items: ItemOutcome[]): PlacementReport {
  const topics = topicResults(items);
  const levels: LevelResult[] = LEVELS.map((level) => {
    const own = topics.filter((t) => t.level === level);
    const total = own.reduce((n, t) => n + t.total, 0);
    const answered = own.reduce((n, t) => n + t.answered, 0);
    const right = own.reduce((n, t) => n + t.right, 0);
    // Unanswered questions of a part the student started count as wrong.
    return { level, total, answered, right, taken: answered > 0, score: total ? right / total : 0 };
  });

  // The level: every part from A1 up passed, without skipping one.
  let reached = -1;
  for (const [i, l] of levels.entries()) {
    if (l.taken && l.score >= PASS) reached = i;
    else break;
  }
  const level = reached >= 0 ? LEVELS[reached]! : null;
  const next = levels[reached + 1];
  const plus = Boolean(next?.taken && next.score >= PLUS);

  // Where to start: the next level's course, from the first lesson of the first topic not known yet.
  let start: PlacementReport["start"] = null;
  if (reached < LEVELS.length - 1) {
    const startLevel = LEVELS[reached + 1]!;
    const own = topics.filter((t) => t.level === startLevel && t.skill === "grammar").sort((a, b) => order(a.lessons[0]!) - order(b.lessons[0]!));
    const firstGap = own.find((t) => !known(t));
    start = { level: startLevel, lesson: firstGap ? firstGap.lessons[0]! : null, known: own.filter(known) };
  }

  // Gaps: topics of the levels the student has that are not known — lower levels first, then the weakest.
  const gaps = topics
    .filter((t) => level !== null && levelIndex(t.level) <= reached && t.total > 0 && !known(t))
    .sort((a, b) => levelIndex(a.level) - levelIndex(b.level) || a.right / a.total - b.right / b.total);

  return { levels, level, plus, start, gaps, answered: items.filter((i) => i.right !== null).length };
}

/** One part of the test as the student does it: its section and the first-try outcomes of its questions. */
export type PartOutcomes = { sectionId: string; items: ItemOutcome[] };

export type PlacementProgress = {
  /** the parts the student sees (done ones and the current one); the rest are locked */
  open: string[];
  /** the part to do now (null when the test is over) */
  current: { sectionId: string; answered: number; total: number } | null;
  /** the test is over: every part done, or a part with less than half right */
  finished: boolean;
  /** the approximate level so far (null = not yet A1) */
  level: PlacementLevel | null;
  plus: boolean;
};

/**
 * The test step by step: the next part opens only when every question of the
 * current one is answered and at least half are right on the first try;
 * otherwise the test ends there.
 */
export function placementProgress(parts: PartOutcomes[]): PlacementProgress {
  const open: string[] = [];
  let current: PlacementProgress["current"] = null;
  let finished = true;
  for (const part of parts) {
    open.push(part.sectionId);
    const total = part.items.length;
    const answered = part.items.filter((i) => i.right !== null).length;
    if (answered < total) {
      current = { sectionId: part.sectionId, answered, total };
      finished = false;
      break;
    }
    const right = part.items.filter((i) => i.right === true).length;
    if (total === 0 || right / total < PASS) break;
  }
  const report = placementReport(parts.flatMap((p) => p.items));
  return { open, current, finished, level: report.level, plus: report.plus };
}
