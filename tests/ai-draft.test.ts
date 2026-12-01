import { describe, expect, it } from "vitest";
import { buildDraft, draftSchema, type AiDraft } from "@/features/ai/draft";
import { getDefinition } from "@/features/exercises/definitions";

const draft: AiDraft = {
  sections: [
    {
      title: "Food",
      kind: "lesson",
      blocks: [
        { type: "text", title: "Read", text: "I like **apples**." },
        { type: "words", title: "Words", words: [{ word: "apple", meaning: "a fruit", example: "An apple a day." }] },
        { type: "gaps", title: "Fill in", text: "I [am] hungry. She [does not/doesn't] eat meat." },
        { type: "choose", title: "Choose", text: "She [*is/are] hungry." },
        { type: "drag", title: "Drag", text: "I eat [bread] and [cheese].", distractors: ["milk"] },
        { type: "quiz", title: "Quiz", questions: [{ question: "Apples are…", options: ["fruit", "meat"], correct: 0 }] },
        { type: "true_false", title: "T/F", statements: [{ text: "Bread is a drink.", is_true: false }] },
        { type: "match", title: "Match", pairs: [{ left: "apple", right: "яблоко" }, { left: "bread", right: "хлеб" }] },
        { type: "order", title: "Order", sentences: ["I like green apples."] },
        { type: "sort", title: "Sort", groups: [{ name: "Fruit", items: ["apple"] }, { name: "Drinks", items: ["tea"] }] },
        { type: "write", title: "Write about your breakfast.", min_words: 50 },
      ],
    },
  ],
};

describe("AI draft → exercises", () => {
  it("builds every block type into a valid exercise", () => {
    const { sections, skipped } = buildDraft(draft, "test");
    expect(skipped).toBe(0);
    expect(sections[0]!.blocks.map((b) => b.type)).toEqual([
      "text",
      "glossary",
      "gap_input",
      "gap_select",
      "gap_drag",
      "multiple_choice",
      "true_false",
      "matching",
      "ordering",
      "categorize",
      "open_answer",
    ]);
    for (const b of sections[0]!.blocks) {
      const def = getDefinition(b.type)!;
      expect(def.contentSchema.safeParse(b.content).success, b.type).toBe(true);
      if (def.keySchema) expect(def.keySchema.safeParse(b.key).success, b.type).toBe(true);
    }
  });

  it("keeps the right answers on the server side only", () => {
    const { sections } = buildDraft(draft, "test");
    const quiz = sections[0]!.blocks.find((b) => b.type === "multiple_choice")!;
    expect(JSON.stringify(quiz.content)).not.toContain('"right"');
    const gaps = sections[0]!.blocks.find((b) => b.type === "gap_input")!;
    expect(JSON.stringify(gaps.content)).not.toContain("doesn't");
  });

  it("skips broken blocks and drops empty sections", () => {
    const broken: AiDraft = {
      sections: [
        {
          title: "Broken",
          kind: "homework",
          blocks: [
            { type: "gaps", title: "No gaps", text: "Nothing to fill." },
            { type: "choose", title: "No right option", text: "She [is/are] here." },
            { type: "quiz", title: "Bad index", questions: [{ question: "?", options: ["a", "b"], correct: 5 }] },
            { type: "match", title: "One pair", pairs: [{ left: "a", right: "b" }] },
          ],
        },
      ],
    };
    const { sections, skipped } = buildDraft(broken, "x");
    expect(skipped).toBe(4);
    expect(sections).toHaveLength(0);
  });

  it("gives the same ids for the same seed, different ones for another", () => {
    const a = JSON.stringify(buildDraft(draft, "one").sections);
    expect(JSON.stringify(buildDraft(draft, "one").sections)).toBe(a);
    expect(JSON.stringify(buildDraft(draft, "two").sections)).not.toBe(a);
  });

  it("rejects answers that don't follow the format", () => {
    expect(draftSchema.safeParse({ sections: [] }).success).toBe(false);
    expect(draftSchema.safeParse({ sections: [{ title: "x", kind: "lesson", blocks: [{ type: "video", title: "x" }] }] }).success).toBe(false);
    expect(draftSchema.safeParse(draft).success).toBe(true);
  });
});
