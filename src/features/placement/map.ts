// Which exercise of a lesson is which block of the placement test — found by the
// exercise's texts (not by ids or order), so it works in a teacher's copy of the
// test too, even with shuffled options or renamed tasks.
import { TAGGED } from "../../../content/english-placement/test";
import { readTries, type TriesState } from "@/features/exercises/tries";
import type { ItemOutcome } from "./report";

/** All the strings under "text" keys (sentences, questions, options, the reading), sorted. */
function texts(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => texts(v, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "text" && typeof v === "string") out.push(v.trim());
      else texts(v, out);
    }
  }
  return out;
}

export function exerciseFingerprint(type: string, content: unknown): string {
  return `${type}|${texts(content).sort().join("\u0001")}`;
}

let cached: Map<string, string> | null = null;
/** Fingerprint → topic key, for every block of the test. */
export function placementMap(): Map<string, string> {
  cached ??= new Map(TAGGED.map(({ topic, block }) => [exerciseFingerprint(block.type, block.content), topic]));
  return cached;
}

/** How many tagged blocks a lesson must contain to be the placement test (a half is enough — a teacher may cut parts). */
export const MIN_BLOCKS = Math.ceil(TAGGED.length / 2);

/** True when a lesson's exercises are (mostly) the blocks of the placement test. */
export function isPlacementLesson(exercises: { type: string; content: unknown }[]): boolean {
  const map = placementMap();
  return exercises.filter((e) => map.has(exerciseFingerprint(e.type, e.content))).length >= MIN_BLOCKS;
}

/**
 * The first-try outcome of every part of one exercise: right only if checked
 * right with no wrong tries; a revealed part (out of tries) is wrong; a part
 * without a verdict is unanswered.
 */
export function itemOutcomes(
  topic: string,
  parts: Record<string, boolean | null>,
  state: TriesState,
  allParts: string[],
): ItemOutcome[] {
  return allParts.map((id) => {
    const verdict = parts[id];
    if (verdict === undefined || verdict === null) return { topic, right: null };
    const triedWrong = (state.tries[id]?.length ?? 0) > 0 || state.revealed.includes(id);
    return { topic, right: verdict && !triedWrong };
  });
}

export { readTries };
