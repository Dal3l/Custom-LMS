import { describe, expect, it } from "vitest";
import { addPoint, cleanStrokes, strokePath, strokesHit, type Stroke } from "@/features/live/ink";

const size = { width: 500, height: 200 };
const line: Stroke = { id: "a", tool: "pen", color: "#e11d48", width: 4, points: [0.1, 0.5, 0.9, 0.5] };

describe("ink", () => {
  it("keeps only well-formed strokes", () => {
    expect(cleanStrokes([line, { ...line, id: "b", color: "red" }, { ...line, id: "c", points: [1] }, null, "x"])).toEqual([line]);
    expect(cleanStrokes("nope")).toEqual([]);
    expect(cleanStrokes([{ ...line, points: [0, 0, 5, 5] }])).toEqual([]);
  });

  it("skips points right next to the last one", () => {
    const p = addPoint([], 0.1, 0.1, size);
    expect(addPoint(p, 0.1001, 0.1001, size)).toBe(p);
    expect(addPoint(p, 0.2, 0.1, size)).toHaveLength(4);
  });

  it("the eraser hits strokes near it, not far ones", () => {
    expect(strokesHit([line], 0.5, 0.52, size).has("a")).toBe(true);
    expect(strokesHit([line], 0.5, 0.9, size).has("a")).toBe(false);
  });

  it("draws a path, even for a single dot", () => {
    expect(strokePath(line.points)).toBe("M0.1 0.5L0.9 0.5");
    expect(strokePath([0.2, 0.3])).toMatch(/^M0.2 0.3L/);
  });
});
