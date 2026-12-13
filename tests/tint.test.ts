import { describe, expect, it } from "vitest";
import { tintFor } from "@/lib/tint";

describe("tintFor", () => {
  it("is the same for the same id", () => {
    expect(tintFor("5f5b9ec4-e3cb")).toBe(tintFor("5f5b9ec4-e3cb"));
  });
  it("spreads different ids over several colours", () => {
    const ids = Array.from({ length: 40 }, (_, i) => `class-${i}-${i * 7}`);
    expect(new Set(ids.map((id) => tintFor(id).icon)).size).toBeGreaterThan(5);
  });
});
