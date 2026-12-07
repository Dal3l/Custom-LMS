import { describe, expect, it } from "vitest";
import { IRREGULAR_VERBS, searchVerbs } from "@/features/irregular-verbs/data";

describe("irregular verbs", () => {
  it("has every form and both translations, no repeats", () => {
    expect(IRREGULAR_VERBS.length).toBeGreaterThan(120);
    for (const v of IRREGULAR_VERBS) for (const s of [v.v1, v.v2, v.v3, v.ru, v.kk]) expect(s.trim()).not.toBe("");
    expect(new Set(IRREGULAR_VERBS.map((v) => v.v1)).size).toBe(IRREGULAR_VERBS.length);
  });
  it("finds a verb by any form or translation", () => {
    expect(searchVerbs("went").map((v) => v.v1)).toEqual(["go"]);
    expect(searchVerbs("  WRITTEN ").map((v) => v.v1)).toEqual(["write"]);
    expect(searchVerbs("покупать").map((v) => v.v1)).toEqual(["buy"]);
    expect(searchVerbs("жеу").map((v) => v.v1)).toContain("eat");
    expect(searchVerbs("").length).toBe(IRREGULAR_VERBS.length);
  });
});
