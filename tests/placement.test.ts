import { describe, expect, it } from "vitest";
import { course as a1 } from "../content/english-a1/course";
import { course as a2 } from "../content/english-a2/course";
import { course as b1 } from "../content/english-b1/course";
import { course as b2 } from "../content/english-b2/course";
import { course as c1 } from "../content/english-c1/course";
import { TAGGED } from "../content/english-placement/test";
import { LEVELS, TOPICS, topicByKey } from "../content/english-placement/topics";
import { placementReport, type ItemOutcome } from "@/features/placement/report";
import { placementMap, exerciseFingerprint, itemOutcomes } from "@/features/placement/map";

// Every question of the test, answered right (true), wrong (false) or not at all (null) by level.
function answers(byLevel: Partial<Record<string, boolean | null | number>>): ItemOutcome[] {
  const out: ItemOutcome[] = [];
  for (const topic of TOPICS) {
    const n = TAGGED.filter((t) => t.topic === topic.key).reduce((s, t) => s + Object.keys((t.block.key as { answers?: object; correct?: object }).answers ?? (t.block.key as { correct: object }).correct).length, 0);
    const how = byLevel[topic.level] ?? null;
    for (let i = 0; i < n; i++) {
      // A number = the share of right answers in every topic of the level.
      const right = typeof how === "number" ? i < Math.round(n * how) : how;
      out.push({ topic: topic.key, right });
    }
  }
  return out;
}

describe("placement test content", () => {
  it("has a block for every topic, and every block has a known topic", () => {
    const tagged = new Set(TAGGED.map((t) => t.topic));
    for (const topic of TOPICS) expect(tagged.has(topic.key), topic.key).toBe(true);
    for (const t of TAGGED) expect(topicByKey.has(t.topic), t.topic).toBe(true);
  });

  it("points only at lessons that exist in our courses", () => {
    const courses = { "english-a1": a1, "english-a2": a2, "english-b1": b1, "english-b2": b2, "english-c1": c1 };
    for (const topic of TOPICS) {
      for (const ref of topic.lessons) {
        const c = courses[ref.course];
        const [m, l] = ref.n.split(".").map(Number);
        const mod = c.modules[m! - (c.firstModule ?? 1)];
        expect(mod?.lessons[l! - 1], `${topic.key} → ${ref.course} ${ref.n}`).toBeTruthy();
      }
    }
  });

  it("knows the id of every course", async () => {
    const { COURSE_IDS } = await import("../content/english-placement/topics");
    const { FIRST_MODULE } = await import("../content/english-placement/topics");
    expect(FIRST_MODULE).toEqual({ "english-a1": a1.firstModule ?? 1, "english-a2": a2.firstModule ?? 1, "english-b1": b1.firstModule ?? 1, "english-b2": b2.firstModule ?? 1, "english-c1": c1.firstModule ?? 1 });
    expect(COURSE_IDS).toEqual({ "english-a1": a1.id, "english-a2": a2.id, "english-b1": b1.id, "english-b2": b2.id, "english-c1": c1.id });
  });

  it("recognises every test block by its text, whatever the order of options", () => {
    const map = placementMap();
    expect(map.size).toBe(TAGGED.length);
    const { block, topic } = TAGGED[0]!;
    const shuffled = JSON.parse(JSON.stringify(block.content)) as { parts: { t: string; options?: string[] }[] };
    for (const p of shuffled.parts) if (p.options) p.options.reverse();
    expect(map.get(exerciseFingerprint(block.type, shuffled))).toBe(topic);
  });
});

describe("first-try outcomes", () => {
  it("counts a part right only without wrong tries, revealed parts as wrong, missing parts as unanswered", () => {
    const outcomes = itemOutcomes("t", { g1: true, g2: true, g3: false, g4: null }, { tries: { g2: ["x"] }, revealed: [] }, ["g1", "g2", "g3", "g4", "g5"]);
    expect(outcomes.map((o) => o.right)).toEqual([true, false, false, null, null]);
  });
});

describe("placement report", () => {
  it("a beginner who fails A1 starts English A1 from the first gap", () => {
    const r = placementReport(answers({ A1: 0.3 }));
    expect(r.level).toBeNull();
    expect(r.start?.level).toBe("A1");
    expect(r.start?.lesson).toEqual({ course: "english-a1", n: "1.1" });
    expect(r.gaps).toEqual([]);
  });

  it("passes A1, stops in A2: level A1, starts English A2", () => {
    const r = placementReport(answers({ A1: 0.9, A2: 0.2 }));
    expect(r.level).toBe("A1");
    expect(r.plus).toBe(false);
    expect(r.start?.level).toBe("A2");
  });

  it("a part partly known gives “+” and skips the topics already known", () => {
    const items = answers({ A1: 1, A2: 1, B1: 0.5 });
    // B1: the first two topics fully right — the start moves past them.
    const firstTwo = ["b1-ppc", "b1-narrative"];
    const tuned = items.map((i) => (firstTwo.includes(i.topic) ? { ...i, right: true } : i.topic.startsWith("b1-") && !firstTwo.includes(i.topic) ? { ...i, right: false } : i));
    const r = placementReport(tuned);
    expect(r.level).toBe("A2");
    expect(r.start?.level).toBe("B1");
    expect(r.start?.known.map((t) => t.key)).toEqual(firstTwo);
    expect(r.start?.lesson).toEqual({ course: "english-b1", n: "3.1" });
  });

  it("finds gaps in a passed level and orders them lower levels first", () => {
    const items = answers({ A1: 1, A2: 1, B1: 0.1 }).map((i) =>
      i.topic === "a2-pp" || i.topic === "a1-count" ? { ...i, right: false } : i,
    );
    const r = placementReport(items);
    expect(r.level).toBe("A2");
    expect(r.gaps.map((g) => g.key)).toEqual(["a1-count", "a2-pp"]);
    expect(r.gaps[1]!.lessons[0]).toEqual({ course: "english-a2", n: "6.1" });
  });

  it("a level can't be skipped: failing A2 but passing B1 is still A1", () => {
    const r = placementReport(answers({ A1: 1, A2: 0.3, B1: 0.9 }));
    expect(r.level).toBe("A1");
  });

  it("unanswered questions of a started part count as wrong", () => {
    const items = answers({ A1: 1, A2: 1 }).map((i, n) => (i.topic.startsWith("a2-") && n % 2 ? { ...i, right: null } : i));
    expect(placementReport(items).levels.find((l) => l.level === "A2")!.score).toBeLessThan(0.6);
  });

  it("everything right: C1, nothing left to start", () => {
    const r = placementReport(answers(Object.fromEntries(LEVELS.map((l) => [l, true]))));
    expect(r.level).toBe("C1");
    expect(r.start).toBeNull();
    expect(r.gaps).toEqual([]);
  });
});
