// Plain-text names for an exercise's parts and the values a student gave, so
// the teacher can read the student's earlier (wrong) tries. Pure, tested.

import { readTries } from "./tries";

type Content = Record<string, unknown>;
export type PartLabel = { gap: number } | { task: number } | { text: string };
export type PartTries = { part: string; label: PartLabel; tries: string[]; revealed: boolean };

const asArray = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);
const short = (s: string, n = 60) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/** The gaps of a gap text, in order: id → number (1, 2, 3…). */
function gapNumbers(content: Content) {
  const out = new Map<string, number>();
  for (const p of asArray<{ t: string; id?: string }>(content.parts)) if (p.t === "gap" && p.id) out.set(p.id, out.size + 1);
  return out;
}

function label(type: string, content: Content, part: string): PartLabel {
  switch (type) {
    case "gap_input":
    case "gap_select":
    case "gap_drag":
      return { gap: gapNumbers(content).get(part) ?? 0 };
    case "ordering":
      return { task: asArray<{ id: string }>(content.tasks).findIndex((x) => x.id === part) + 1 };
    case "multiple_choice":
      return { text: short(asArray<{ id: string; text: string }>(content.questions).find((q) => q.id === part)?.text ?? "") };
    case "true_false":
      return { text: short(asArray<{ id: string; text: string }>(content.statements).find((q) => q.id === part)?.text ?? "") };
    case "matching": {
      const left = asArray<{ id: string; kind: string; text?: string }>(content.left).find((l) => l.id === part);
      return { text: short(left?.text ?? "") };
    }
    case "categorize":
      return { text: short(asArray<{ id: string; text: string }>(content.cards).find((c) => c.id === part)?.text ?? "") };
    default:
      return { text: "" };
  }
}

/** One value as text; `yes`/`no` are the words for true/false. */
function valueText(type: string, content: Content, part: string, value: unknown, words: { yes: string; no: string }): string {
  switch (type) {
    case "gap_input":
      return String(value ?? "");
    case "gap_select": {
      const gap = asArray<{ t: string; id?: string; options?: string[] }>(content.parts).find((p) => p.id === part);
      return typeof value === "number" ? (gap?.options?.[value] ?? "") : "";
    }
    case "gap_drag":
      return asArray<{ id: string; text: string }>(content.bank).find((w) => w.id === value)?.text ?? "";
    case "multiple_choice": {
      const q = asArray<{ id: string; options: { id: string; text: string }[] }>(content.questions).find((x) => x.id === part);
      return asArray<string>(value).map((id) => q?.options.find((o) => o.id === id)?.text ?? "?").join(", ");
    }
    case "true_false":
      return value === true ? words.yes : value === false ? words.no : "";
    case "matching":
      return asArray<{ id: string; text: string }>(content.right).find((r) => r.id === value)?.text ?? "";
    case "ordering": {
      const task = asArray<{ id: string; pieces: { id: string; text: string }[] }>(content.tasks).find((x) => x.id === part);
      return asArray<string>(value).map((id) => task?.pieces.find((p) => p.id === id)?.text ?? "?").join(content.mode === "lines" ? " / " : " ");
    }
    case "categorize":
      return asArray<{ id: string; title: string }>(content.groups).find((g) => g.id === value)?.title ?? "";
    default:
      return "";
  }
}

/**
 * The parts a student got wrong at least once, with those tries as text, in
 * the exercise's order. Typed gaps keep their tries in `attempts`; every other
 * type in `tries` (see tries.ts).
 */
export function describeTries(type: string, content: unknown, answer: unknown, words: { yes: string; no: string }): PartTries[] {
  const c = (content ?? {}) as Content;
  const { tries, revealed } = readTries(answer);
  const attempts = ((answer ?? {}) as { attempts?: Record<string, unknown> }).attempts;
  const all: Record<string, unknown[]> = { ...tries };
  if (type === "gap_input" && attempts && typeof attempts === "object") {
    for (const [part, list] of Object.entries(attempts)) if (Array.isArray(list) && list.length) all[part] = list;
  }
  return Object.entries(all)
    .map(([part, list]) => ({
      part,
      label: label(type, c, part),
      tries: list.map((v) => valueText(type, c, part, v, words)).filter(Boolean),
      revealed: revealed.includes(part),
    }))
    .filter((x) => x.tries.length)
    .sort((a, b) => order(a.label) - order(b.label));
}
const order = (l: PartLabel) => ("gap" in l ? l.gap : "task" in l ? l.task : 0);
