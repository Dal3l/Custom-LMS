import { z } from "zod";
import {
  choose,
  drag,
  gaps,
  match,
  order,
  quiz,
  sort,
  text,
  trueFalse,
  withIds,
  words,
  write,
  type ContentBlock,
} from "../../../content/kit";

// What the AI writes: a small, flat JSON format (easy for the model to follow),
// turned here into real exercises with the same helpers the platform's own
// courses use — so a generated block opens in the builder like any other.

import { AI_BLOCK_TYPES } from "./options";

export { AI_BLOCK_TYPES, type AiBlockType } from "./options";

const str = (max: number) => z.string().trim().min(1).max(max);

const blockSchema = z.object({
  type: z.enum(AI_BLOCK_TYPES),
  title: str(300),
  text: z.string().max(6000).optional(),
  distractors: z.array(str(60)).max(10).optional(),
  words: z
    .array(
      z.object({
        word: str(80),
        meaning: str(200),
        example: z.string().max(300).optional(),
      }),
    )
    .max(30)
    .optional(),
  questions: z
    .array(
      z.object({
        question: str(300),
        options: z.array(str(200)).min(2).max(6),
        correct: z.number().int().min(0),
      }),
    )
    .max(20)
    .optional(),
  statements: z
    .array(z.object({ text: str(300), is_true: z.boolean() }))
    .max(20)
    .optional(),
  pairs: z
    .array(z.object({ left: str(200), right: str(200) }))
    .max(20)
    .optional(),
  sentences: z.array(str(300)).max(20).optional(),
  groups: z
    .array(z.object({ name: str(80), items: z.array(str(100)).min(1).max(20) }))
    .max(6)
    .optional(),
  min_words: z.number().int().min(0).max(1000).optional(),
});
export type AiBlock = z.infer<typeof blockSchema>;

export const draftSchema = z.object({
  sections: z
    .array(
      z.object({
        title: str(100),
        kind: z.enum(["lesson", "homework"]),
        blocks: z.array(blockSchema).max(30),
      }),
    )
    .min(1)
    .max(6),
});
export type AiDraft = z.infer<typeof draftSchema>;

/** The same format as a JSON schema, for the model's structured output. */
export const DRAFT_JSON_SCHEMA = {
  type: "object",
  properties: {
    sections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          kind: { type: "string", enum: ["lesson", "homework"] },
          blocks: {
            type: "array",
            items: {
              type: "object",
              properties: {
                type: { type: "string", enum: [...AI_BLOCK_TYPES] },
                title: { type: "string" },
                text: { type: "string" },
                distractors: { type: "array", items: { type: "string" } },
                words: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      word: { type: "string" },
                      meaning: { type: "string" },
                      example: { type: "string" },
                    },
                    required: ["word", "meaning"],
                  },
                },
                questions: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      question: { type: "string" },
                      options: { type: "array", items: { type: "string" } },
                      correct: { type: "integer" },
                    },
                    required: ["question", "options", "correct"],
                  },
                },
                statements: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      text: { type: "string" },
                      is_true: { type: "boolean" },
                    },
                    required: ["text", "is_true"],
                  },
                },
                pairs: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      left: { type: "string" },
                      right: { type: "string" },
                    },
                    required: ["left", "right"],
                  },
                },
                sentences: { type: "array", items: { type: "string" } },
                groups: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      items: { type: "array", items: { type: "string" } },
                    },
                    required: ["name", "items"],
                  },
                },
                min_words: { type: "integer" },
              },
              required: ["type", "title"],
            },
          },
        },
        required: ["title", "kind", "blocks"],
      },
    },
  },
  required: ["sections"],
} as const;

/** One AI block → an exercise; null when the block is incomplete or broken. */
function toBlock(b: AiBlock): ContentBlock | null {
  const source = b.text?.trim() ?? "";
  const hasGap = /\[[^\]]+\]/.test(source);
  switch (b.type) {
    case "text":
      return source ? text(b.title, source) : null;
    case "words":
      return b.words?.length
        ? words(
            b.title,
            b.words.map((w) => [
              w.word,
              w.meaning,
              w.example?.trim() || undefined,
            ]),
          )
        : null;
    case "gaps":
      return hasGap ? gaps(b.title, source) : null;
    case "choose":
      return hasGap ? choose(b.title, source) : null;
    case "drag":
      return hasGap ? drag(b.title, source, b.distractors ?? []) : null;
    case "quiz": {
      const qs = (b.questions ?? []).filter(
        (q) => q.correct < q.options.length,
      );
      if (!qs.length) return null;
      return quiz(
        b.title,
        qs.map((q) => ({
          q: q.question,
          options: q.options.map((o, i) =>
            i === q.correct ? `*${o}` : o.replace(/^\*/, ""),
          ),
        })),
      );
    }
    case "true_false":
      return b.statements?.length
        ? trueFalse(
            b.title,
            b.statements.map((s) => [s.text, s.is_true]),
          )
        : null;
    case "match":
      return (b.pairs?.length ?? 0) >= 2
        ? match(
            b.title,
            b.pairs!.map((p) => [p.left, p.right]),
          )
        : null;
    case "order": {
      // Each sentence becomes a "put the words in order" task.
      const list = (b.sentences ?? []).filter(
        (s) => s.split(/\s+/).length >= 2,
      );
      return list.length ? order(b.title, list) : null;
    }
    case "sort": {
      const groups = (b.groups ?? []).filter((g) => g.items.length);
      return groups.length >= 2
        ? sort(
            b.title,
            Object.fromEntries(groups.map((g) => [g.name, g.items])),
          )
        : null;
    }
    case "write":
      return write(b.title, b.min_words || null);
  }
}

export type BuiltSection = {
  title: string;
  kind: "lesson" | "homework";
  blocks: ContentBlock[];
};

/**
 * The draft → sections of ready exercises. Broken blocks are left out and
 * counted; sections left empty are dropped.
 */
export function buildDraft(
  draft: AiDraft,
  seed: string,
): { sections: BuiltSection[]; skipped: number } {
  let skipped = 0;
  const sections = withIds(seed, () =>
    draft.sections.map((s) => ({
      title: s.title,
      kind: s.kind,
      blocks: s.blocks.flatMap((b) => {
        try {
          const block = toBlock(b);
          if (block) return [block];
        } catch {
          // e.g. a "choose" gap without exactly one right option
        }
        skipped++;
        return [];
      }),
    })),
  );
  return { sections: sections.filter((s) => s.blocks.length), skipped };
}
