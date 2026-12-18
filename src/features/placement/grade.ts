import "server-only";
import { getDefinition } from "@/features/exercises/definitions";
import { createAdminClient } from "@/lib/supabase/admin";
import { exerciseFingerprint, itemOutcomes, MIN_BLOCKS, placementMap, readTries } from "./map";
import type { ItemOutcome } from "./report";

/** The placement test's exercises of a lesson, graded: per section (part), the first-try outcome of every question. */
export type GradedPart = {
  sectionId: string;
  items: ItemOutcome[];
  /** the part's graded exercises with the ids of their questions (ids only, never the answers) */
  exercises: { id: string; parts: string[] }[];
};

/**
 * Grades a student's answers to the placement test of a lesson with the answer
 * keys (read with server rights). Call ONLY after checking that the user may see
 * these answers. `answers`: exercise id → the saved answer (with its tries).
 * Null when the lesson isn't the placement test.
 */
export async function gradePlacement(lessonId: string, answers: Map<string, unknown>): Promise<GradedPart[] | null> {
  const admin = createAdminClient();
  const [{ data: exercises }, { data: sections }] = await Promise.all([
    admin.from("exercises").select("id, section_id, type, content, position, exercise_keys(answer_key)").eq("lesson_id", lessonId),
    admin.from("sections").select("id, position, kind").eq("lesson_id", lessonId),
  ]);
  if (!exercises || !sections) return null;
  const map = placementMap();
  const tagged = exercises.flatMap((e) => {
    const topic = map.get(exerciseFingerprint(e.type, e.content));
    return topic ? [{ ...e, topic }] : [];
  });
  if (tagged.length < MIN_BLOCKS) return null;

  const parts = new Map<string, ItemOutcome[]>();
  const questions = new Map<string, { id: string; parts: string[] }[]>();
  for (const e of tagged) {
    const def = getDefinition(e.type);
    const content = def?.contentSchema.safeParse(e.content);
    const key = def?.keySchema?.safeParse(e.exercise_keys?.answer_key);
    if (!def?.grading || !content?.success || !key?.success) continue;
    const k = key.data as { answers?: Record<string, unknown>; correct?: Record<string, unknown> };
    const all = Object.keys(k.answers ?? k.correct ?? {});
    const answer = answers.get(e.id);
    const given = answer === undefined ? null : def.grading.answerSchema.safeParse(answer);
    const verdicts = given?.success ? def.grading.check(content.data, key.data, given.data).parts : {};
    const list = parts.get(e.section_id) ?? [];
    list.push(...itemOutcomes(e.topic, verdicts, readTries(answer), all));
    parts.set(e.section_id, list);
    questions.set(e.section_id, [...(questions.get(e.section_id) ?? []), { id: e.id, parts: all }]);
  }
  // In the lesson's order (class part first).
  const order = (id: string) => {
    const s = sections.find((x) => x.id === id);
    return (s?.kind === "homework" ? 1000 : 0) + (s?.position ?? 0);
  };
  return [...parts.entries()].sort((a, b) => order(a[0]) - order(b[0])).map(([sectionId, items]) => ({ sectionId, items, exercises: questions.get(sectionId) ?? [] }));
}
