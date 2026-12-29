// Updating a lesson that is already in use, without losing the students' work.
//
// "--replace" deletes the lesson's exercises and loads them again: new exercise
// rows, so the students' answers, homework and drawings on them go too. "--patch"
// keeps the rows: an exercise that is still there (same type and title, in order)
// gets its new content in place, new blocks are added, nothing is deleted.
//
// Ids inside an exercise (gaps, questions, options…) come from a counter per
// lesson, so adding a block earlier in the lesson changes them. The students'
// answers are keyed by those ids: the exercise keeps its old ids (matched in
// order) when its structure is the same. A "choose" gap with a new option keeps
// its answers too: the chosen option is found again by its text.

/** A block from content/ (type, title, content, key). */
export type PatchBlock = { type: string; title: string; content: unknown; key: unknown };
/** An exercise already on the platform. */
export type PatchExercise = { id: string; type: string; title: string; content: unknown };

const sameBlock = (b: PatchBlock, e: PatchExercise) => b.type === e.type && (b.title ?? "") === (e.title ?? "");

/**
 * Pairs the new blocks of a section with the exercises already there, keeping
 * the order (the longest common run of same type + title). Each new block gets
 * the index of its exercise, or null (a new block, to add).
 */
export function alignBlocks(blocks: PatchBlock[], existing: PatchExercise[]): (number | null)[] {
  const n = blocks.length;
  const m = existing.length;
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i]![j] = sameBlock(blocks[i]!, existing[j]!) ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
    }
  }
  const out: (number | null)[] = new Array(n).fill(null);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (sameBlock(blocks[i]!, existing[j]!)) {
      out[i] = j;
      i++;
      j++;
    } else if (lcs[i + 1]![j]! >= lcs[i]![j + 1]!) i++;
    else j++;
  }
  // Between two paired blocks: a block whose title changed is still the same
  // exercise if the type is the same (paired in order) — e.g. a renamed task.
  let prevNew = -1;
  let prevOld = -1;
  const anchors = [...out.map((j2, i2) => [i2, j2] as const).filter(([, j2]) => j2 !== null), [n, m] as const];
  for (const [ni, oj] of anchors) {
    const freeOld = Array.from({ length: (oj as number) - prevOld - 1 }, (_, k) => prevOld + 1 + k);
    for (let k = prevNew + 1; k < ni; k++) {
      const at = freeOld.findIndex((o) => existing[o]!.type === blocks[k]!.type);
      if (at >= 0) out[k] = freeOld.splice(0, at + 1).pop()!;
    }
    prevNew = ni;
    prevOld = oj as number;
  }
  return out;
}

/** One item with an id: where it sits (the path without indices) and its text, if any. */
type IdItem = { id: string; group: string; text: string | null };

/** The items with an "id" inside a content, in order, with their group and text. */
function collectIds(value: unknown, path = "", out: IdItem[] = []): IdItem[] {
  if (Array.isArray(value)) value.forEach((v) => collectIds(v, path + "[]", out));
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.id === "string") out.push({ id: o.id, group: path, text: typeof o.text === "string" ? o.text : null });
    for (const [k, v] of Object.entries(o)) if (k !== "id") collectIds(v, path + "." + k, out);
  }
  return out;
}

/** The first letter tells the kind of an id (g1 a gap, w… a word, c… a card…). */
const sameKind = (a: string, b: string) => a[0] === b[0];

/** Replaces ids (as values and as object keys) by the map. */
function renameIds<T>(value: T, map: Map<string, string>): T {
  if (Array.isArray(value)) return value.map((v) => renameIds(v, map)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [map.get(k) ?? k, renameIds(v, map)]),
    ) as T;
  }
  if (typeof value === "string" && map.has(value)) return map.get(value) as T;
  return value;
}

/**
 * The new content and key with the exercise's old ids (matched in order), so
 * the answers given to it still fit. Null when the structure changed (another
 * number of items): then the new ids stay.
 */
export function keepIds<C, K>(oldContent: unknown, content: C, key: K): { content: C; key: K } | null {
  const before = collectIds(oldContent);
  const after = collectIds(content);
  if (before.length !== after.length) return null;
  const map = new Map<string, string>();
  const decided = new Set<string>(); // an id seen twice (a gap and its word) is matched once
  const take = (from: string, to: string) => {
    if (decided.has(from)) return;
    decided.add(from);
    if (from !== to && sameKind(from, to)) map.set(from, to);
  };
  // Items are matched inside their own group (gaps with gaps, cards with cards):
  // by text when every item there has its own text (shuffled lists), else in order.
  const groups = [...new Set(after.map((i) => i.group))];
  for (const g of groups) {
    const olds = before.filter((i) => i.group === g);
    const news = after.filter((i) => i.group === g);
    if (olds.length !== news.length) return null;
    const texts = (list: IdItem[]) => list.map((i) => i.text);
    const byText =
      news.every((i) => i.text !== null) && new Set(texts(news)).size === news.length && new Set(texts(olds)).size === olds.length;
    news.forEach((n, i) => {
      const o = byText ? olds.find((x) => x.text === n.text) : olds[i];
      if (o) take(n.id, o.id);
    });
  }
  // Every id must stay unique after the renaming; otherwise keep the new ids.
  const final = after.map((i) => map.get(i.id) ?? i.id);
  const firstOf = new Map<string, string>();
  for (const [i, f] of final.entries()) {
    const src = after[i]!.id;
    if (firstOf.has(f) && firstOf.get(f) !== src) return { content, key };
    firstOf.set(f, src);
  }
  return { content: renameIds(content, map), key: renameIds(key, map) };
}

type GapPart = { id?: string; options?: string[] };
const optionsOf = (content: unknown): Map<string, string[]> =>
  new Map(
    (((content as { parts?: GapPart[] })?.parts ?? []).filter((p) => p.id && Array.isArray(p.options)) as Required<GapPart>[]).map((p) => [
      p.id,
      p.options,
    ]),
  );

/**
 * A "choose" (gap_select) answer after the gap's options changed: each chosen
 * option (an index) points to the same text in the new list. Also the wrong
 * tries remembered with the answer. Other answers are returned as they are.
 */
export function remapChoice(oldContent: unknown, newContent: unknown, answer: unknown): unknown {
  if (!answer || typeof answer !== "object") return answer;
  const before = optionsOf(oldContent);
  const after = optionsOf(newContent);
  const move = (part: string, index: unknown) => {
    if (typeof index !== "number") return index;
    const text = before.get(part)?.[index];
    const to = text === undefined ? -1 : (after.get(part) ?? []).indexOf(text);
    return to >= 0 ? to : index;
  };
  const a = answer as { values?: Record<string, unknown>; tries?: Record<string, unknown> };
  const out: Record<string, unknown> = { ...a };
  if (a.values) out.values = Object.fromEntries(Object.entries(a.values).map(([p, v]) => [p, move(p, v)]));
  if (a.tries) {
    out.tries = Object.fromEntries(Object.entries(a.tries).map(([p, list]) => [p, Array.isArray(list) ? list.map((v) => move(p, v)) : list]));
  }
  return out;
}
