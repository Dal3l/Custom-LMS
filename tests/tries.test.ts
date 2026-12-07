import { describe, expect, it } from "vitest";
import { summarize } from "@/features/exercises/checking";
import { checkWithTries, keepTries, partValue, readTries, withPartValue } from "@/features/exercises/tries";

// A tiny exercise: two parts, the right values are a=1, b=2.
type A = { values: Record<string, number> };
const solution: A = { values: { a: 1, b: 2 } };
const check = (x: A) => summarize({ a: x.values.a === undefined ? null : x.values.a === 1, b: x.values.b === undefined ? null : x.values.b === 2 });

describe("tries", () => {
  it("reads and writes a part in values or selected", () => {
    expect(partValue({ values: { a: 3 } }, "a")).toBe(3);
    expect(partValue({ selected: { q: ["x"] } }, "q")).toEqual(["x"]);
    expect(withPartValue({ selected: { q: ["x"] } }, "q", ["y"])).toEqual({ selected: { q: ["y"] } });
    expect(withPartValue({ values: { a: 3 } }, "b", 2)).toEqual({ values: { a: 3, b: 2 } });
  });

  it("remembers different wrong answers, not the same twice", () => {
    let saved: unknown = null;
    for (const v of [5, 5, 6]) saved = checkWithTries({ values: { a: v } }, saved, check, solution).answer;
    expect(readTries(saved).tries).toEqual({ a: [5, 6] });
  });

  it("after 3 wrong tries puts the right answer in and doesn't count it", () => {
    let saved: unknown = null;
    let last;
    for (const v of [5, 6, 7]) {
      last = checkWithTries({ values: { a: v, b: 2 } }, saved, check, solution);
      saved = last.answer;
    }
    expect(last!.answer.values.a).toBe(1);
    expect(last!.result.parts).toEqual({ a: true, b: true });
    expect(last!.result.revealedParts).toEqual(["a"]);
    expect(last!.result.score).toBe(0.5);
    expect(last!.result.correct).toBe(false);
    // Changing a revealed part does nothing: it stays at the right answer.
    const again = checkWithTries({ values: { a: 9, b: 2 } }, saved, check, solution);
    expect(again.answer.values.a).toBe(1);
    expect(readTries(again.answer).tries.a).toEqual([5, 6, 7]);
  });

  it("a right answer is right, with the earlier tries kept", () => {
    const first = checkWithTries({ values: { a: 5 } }, null, check, solution);
    const second = checkWithTries({ values: { a: 1 } }, first.answer, check, solution);
    expect(second.result.parts.a).toBe(true);
    expect(second.result.revealedParts).toBeUndefined();
    expect(readTries(second.answer).tries).toEqual({ a: [5] });
  });

  it("a save without a check keeps the tries, and ignores tries sent by the browser", () => {
    const saved = { values: { a: 5 }, tries: { a: [5] }, revealed: [] };
    expect(keepTries({ values: { a: 3 }, tries: { a: [] } }, saved)).toEqual({ values: { a: 3 }, tries: { a: [5] }, revealed: [] });
    expect(keepTries({ values: { a: 3 } }, null)).toEqual({ values: { a: 3 } });
    expect(readTries({ tries: "junk", revealed: [1, "a"] })).toEqual({ tries: {}, revealed: ["a"] });
  });
});

import { describeTries } from "@/features/exercises/describe-part";

describe("teacher sees the tries as text", () => {
  const words = { yes: "True", no: "False" };
  it("gap select: options by number, gaps in order", () => {
    const content = { parts: [{ t: "text", text: "I " }, { t: "gap", id: "g1", options: ["am", "is", "are"] }, { t: "gap", id: "g2", options: ["a", "b"] }] };
    const answer = { values: { g1: 0, g2: 1 }, tries: { g2: [0], g1: [1, 2] }, revealed: ["g1"] };
    expect(describeTries("gap_select", content, answer, words)).toEqual([
      { part: "g1", label: { gap: 1 }, tries: ["is", "are"], revealed: true },
      { part: "g2", label: { gap: 2 }, tries: ["a"], revealed: false },
    ]);
  });
  it("typed gaps use their own attempts; true/false shows words", () => {
    const gaps = { parts: [{ t: "gap", id: "g1" }] };
    expect(describeTries("gap_input", gaps, { values: { g1: "x" }, attempts: { g1: ["goed"] } }, words)[0]!.tries).toEqual(["goed"]);
    const tf = { statements: [{ id: "s1", text: "Snow is hot" }] };
    expect(describeTries("true_false", tf, { values: {}, tries: { s1: [true] } }, words)).toEqual([
      { part: "s1", label: { text: "Snow is hot" }, tries: ["True"], revealed: false },
    ]);
  });
});
