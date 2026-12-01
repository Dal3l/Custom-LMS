// Choices of the "Create with AI" window, shared by the browser and the server.

export const AI_BLOCK_TYPES = [
  "text",
  "words",
  "gaps",
  "choose",
  "drag",
  "quiz",
  "true_false",
  "match",
  "order",
  "sort",
  "write",
] as const;
export type AiBlockType = (typeof AI_BLOCK_TYPES)[number];

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof LEVELS)[number];

export const DEFAULT_TYPES: AiBlockType[] = [
  "words",
  "gaps",
  "choose",
  "quiz",
  "match",
  "write",
];

/** Requests a teacher may make per day (each one costs money and quota). */
export const AI_DAILY_LIMIT = 20;
