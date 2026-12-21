import { describe, expect, it } from "vitest";
import { alignBlocks, keepIds, remapChoice } from "../scripts/content/patch";

const block = (type: string, title: string) => ({ type, title, content: {}, key: null });
const ex = (id: string, type: string, title: string) => ({ id, type, title, content: {} });

describe("alignBlocks: new blocks paired with the exercises already there", () => {
  it("keeps the old ones in order and marks the added blocks", () => {
    const blocks = [block("text", "Talk"), block("note", "Suggested answers"), block("quiz", "Choose")];
    const existing = [ex("a", "text", "Talk"), ex("b", "quiz", "Choose")];
    expect(alignBlocks(blocks, existing)).toEqual([0, null, 1]);
  });
  it("a renamed block in the same place is the same exercise; another type is new", () => {
    expect(alignBlocks([block("quiz", "Choose!")], [ex("a", "quiz", "Choose")])).toEqual([0]);
    expect(alignBlocks([block("text", "Choose")], [ex("a", "quiz", "Choose")])).toEqual([null]);
    const blocks = [block("text", "Talk"), block("note", "Suggested answers"), block("quiz", "Choose the right word.")];
    expect(alignBlocks(blocks, [ex("a", "text", "Talk"), ex("b", "quiz", "a or an?")])).toEqual([0, null, 1]);
  });
  it("same titles twice: paired in order", () => {
    const blocks = [block("text", "Talk"), block("text", "Talk")];
    expect(alignBlocks(blocks, [ex("a", "text", "Talk"), ex("b", "text", "Talk")])).toEqual([0, 1]);
  });
});

describe("keepIds: the exercise keeps its old item ids", () => {
  it("renames ids in the content and in the key (values and keys)", () => {
    const old = { parts: [{ t: "text", text: "I " }, { t: "gap", id: "g7", options: ["am", "is"] }] };
    const content = { parts: [{ t: "text", text: "I " }, { t: "gap", id: "g1", options: ["is", "are", "am"] }] };
    const key = { source: "I [*am/is/are]", answers: { g1: 2 } };
    expect(keepIds(old, content, key)).toEqual({
      content: { parts: [{ t: "text", text: "I " }, { t: "gap", id: "g7", options: ["is", "are", "am"] }] },
      key: { source: "I [*am/is/are]", answers: { g7: 2 } },
    });
  });
  it("another number of items: null (the structure changed)", () => {
    expect(keepIds({ questions: [{ id: "a" }] }, { questions: [{ id: "x" }, { id: "y" }] }, null)).toBeNull();
  });
});

describe("remapChoice: a student's pick points to the same option text", () => {
  const before = { parts: [{ t: "gap", id: "g1", options: ["was", "were"] }] };
  const after = { parts: [{ t: "gap", id: "g1", options: ["did", "were", "was"] }] };
  it("moves the chosen index and the wrong tries", () => {
    expect(remapChoice(before, after, { values: { g1: 1 }, tries: { g1: [0] } })).toEqual({ values: { g1: 1 }, tries: { g1: [2] } });
    expect(remapChoice(before, after, { values: { g1: 0 } })).toEqual({ values: { g1: 2 } });
  });
  it("leaves unknown parts and other answers alone", () => {
    expect(remapChoice(before, after, { values: { g9: 0 } })).toEqual({ values: { g9: 0 } });
    expect(remapChoice(before, after, null)).toBeNull();
  });
});

describe("keepIds: shuffled lists and kinds of ids", () => {
  it("a gap never gets a word's id, and shuffled words are matched by text", () => {
    const old = {
      bank: [{ id: "w9", text: "go" }, { id: "g1", text: "did" }],
      parts: [{ t: "text", text: "I " }, { t: "gap", id: "g1" }],
    };
    const content = {
      bank: [{ id: "g1", text: "did" }, { id: "w3", text: "go" }],
      parts: [{ t: "text", text: "I " }, { t: "gap", id: "g1" }],
    };
    const key = { source: "I [did]" };
    const r = keepIds(old, content, key)!;
    expect(r.content.parts[1]).toEqual({ t: "gap", id: "g1" });
    expect(r.content.bank).toEqual([{ id: "g1", text: "did" }, { id: "w9", text: "go" }]);
  });
  it("cards keep their ids by text; broken old ids are not taken", () => {
    const old = { categories: [{ id: "k1", name: "A" }], cards: [{ id: "c1", text: "cat" }, { id: "67s", text: "dog" }] };
    const content = { categories: [{ id: "k1", name: "A" }], cards: [{ id: "c8", text: "dog" }, { id: "c9", text: "cat" }] };
    const r = keepIds(old, content, { answers: { c8: "k1", c9: "k1" } })!;
    expect(r.content.cards).toEqual([{ id: "c8", text: "dog" }, { id: "c1", text: "cat" }]);
    expect(r.key).toEqual({ answers: { c8: "k1", c1: "k1" } });
  });
});
