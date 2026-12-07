// Tries in every auto-checked exercise: each part (gap, question, statement,
// pair, card, sentence) keeps the student's different wrong answers, at most
// MAX_ATTEMPTS. After that the right answer is put in and the part is locked
// ("revealed": shown, but not counted as right). The teacher sees the tries.
// Pure functions; the server runs them (the browser's tries are never trusted).

import { MAX_ATTEMPTS, type CheckResult } from "./checking";

/** Wrong answers per part, oldest first. */
export type Tries = Record<string, unknown[]>;
/** What is kept next to the answer itself. */
export type TriesState = { tries: Tries; revealed: string[] };

type AnswerLike = { values?: Record<string, unknown>; selected?: Record<string, unknown> };

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** One part's value in an answer: `values` for most types, `selected` for questions with options. */
export function partValue(answer: unknown, part: string): unknown {
  const a = (answer ?? {}) as AnswerLike;
  return a.values?.[part] ?? a.selected?.[part];
}

/** The answer with one part's value replaced (in whichever record the answer uses). */
export function withPartValue<T>(answer: T, part: string, value: unknown): T {
  const a = (answer ?? {}) as AnswerLike;
  if (a.selected && !a.values) return { ...answer, selected: { ...a.selected, [part]: value } } as T;
  return { ...answer, values: { ...(a.values ?? {}), [part]: value } } as T;
}

/** The tries kept with a saved answer (anything malformed is dropped). */
export function readTries(saved: unknown): TriesState {
  const s = (saved ?? {}) as { tries?: unknown; revealed?: unknown };
  const tries: Tries = {};
  if (s.tries && typeof s.tries === "object" && !Array.isArray(s.tries)) {
    for (const [part, list] of Object.entries(s.tries as Record<string, unknown>)) {
      if (Array.isArray(list) && list.length) tries[part] = list.slice(0, MAX_ATTEMPTS);
    }
  }
  const revealed = Array.isArray(s.revealed) ? s.revealed.filter((p): p is string => typeof p === "string") : [];
  return { tries, revealed };
}

/** The answer with the kept tries attached (for a save without a check: they must not get lost). */
export function keepTries(answer: unknown, saved: unknown): unknown {
  const { tries, revealed } = readTries(saved);
  if (!answer || typeof answer !== "object" || (!Object.keys(tries).length && !revealed.length)) return answer;
  return { ...answer, tries, revealed };
}

/**
 * Checks an answer with tries: revealed parts stay at the right answer; a new
 * wrong answer of a part is remembered; a part out of tries gets the right
 * answer and is revealed. Revealed parts don't count as right in the score.
 */
export function checkWithTries<A>(
  given: A,
  saved: unknown,
  check: (answer: A) => CheckResult,
  solution: A,
): { result: CheckResult; answer: A & TriesState } {
  const { tries, revealed: before } = readTries(saved);
  const revealed = new Set(before);
  let answer = given;
  for (const part of revealed) {
    const right = partValue(solution, part);
    if (right !== undefined) answer = withPartValue(answer, part, right);
  }
  let result = check(answer);

  const next: Tries = { ...tries };
  let newlyRevealed = false;
  for (const [part, ok] of Object.entries(result.parts)) {
    if (ok !== false || revealed.has(part)) continue;
    const value = partValue(answer, part);
    const list = next[part] ?? [];
    if (value !== undefined && !list.some((v) => same(v, value)) && list.length < MAX_ATTEMPTS) next[part] = [...list, value];
    const right = partValue(solution, part);
    if ((next[part]?.length ?? 0) >= MAX_ATTEMPTS && right !== undefined) {
      answer = withPartValue(answer, part, right);
      revealed.add(part);
      newlyRevealed = true;
    }
  }
  if (newlyRevealed) result = check(answer);

  const parts = Object.entries(result.parts);
  const right = parts.filter(([p, ok]) => ok === true && !revealed.has(p)).length;
  const shown = [...revealed].filter((p) => p in result.parts);
  return {
    result: {
      ...result,
      score: parts.length ? right / parts.length : 0,
      correct: parts.length > 0 && right === parts.length,
      ...(shown.length ? { revealedParts: shown } : {}),
    },
    answer: { ...answer, tries: next, revealed: shown },
  };
}
