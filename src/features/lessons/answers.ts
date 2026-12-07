import "server-only";
import { z } from "zod";
import type { CheckResult } from "@/features/exercises/checking";
import type { Json } from "@/lib/supabase/database.types";
import { getUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { toSavedAnswer, type SavedAnswer, type StudentAnswers } from "./answers-shared";
import { getDefinition } from "@/features/exercises/definitions";
import { keepTries } from "@/features/exercises/tries";
import { gradeLoaded } from "./grade";

export type { SavedAnswer, StudentAnswers };

// Saving a student's answer in a class lesson (and checking it on request).
// Access is checked with the student's own rights first; only then the row is
// written with server rights, so a verdict can't be forged from the browser.

export const saveAnswerSchema = z.object({
  classId: z.uuid(),
  exerciseId: z.uuid(),
  answer: z.unknown(),
  /** true: check the answer now and keep the verdict */
  check: z.boolean().default(false),
  /** the answer the current verdict belongs to (after a check, the browser sends it back) */
  checkedAnswer: z.unknown().optional(),
});
export type SaveAnswerRequest = z.input<typeof saveAnswerSchema>;

export type SaveAnswerResponse =
  | { ok: true; result: CheckResult | null; answer: unknown }
  | { ok: false; error: "forbidden" | "invalid" | "generic" };

const MAX_BYTES = 60_000;

export async function saveClassAnswer(body: unknown): Promise<SaveAnswerResponse> {
  const parsed = saveAnswerSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const { classId, exerciseId, answer, check, checkedAnswer } = parsed.data;
  if (answer === undefined || JSON.stringify(answer).length > MAX_BYTES) return { ok: false, error: "invalid" };
  if (checkedAnswer !== undefined && JSON.stringify(checkedAnswer).length > MAX_BYTES) {
    return { ok: false, error: "invalid" };
  }

  const user = await getUser();
  if (!user) return { ok: false, error: "forbidden" };
  const supabase = await createClient();
  const admin = createAdminClient();

  // One round trip: the exercise (RLS: visible to this user), membership, the
  // class's opened lessons and the saved answer.
  const [exercise, member, opened, saved] = await Promise.all([
    supabase.from("exercises").select("id, lesson_id, type, content, kind").eq("id", exerciseId).maybeSingle(),
    supabase
      .from("class_members")
      .select("student_id")
      .eq("class_id", classId)
      .eq("student_id", user.id)
      .maybeSingle(),
    supabase.from("class_lessons").select("lesson_id").eq("class_id", classId),
    admin
      .from("class_answers")
      .select("answer")
      .eq("class_id", classId)
      .eq("exercise_id", exerciseId)
      .eq("student_id", user.id)
      .maybeSingle(),
  ]);
  if (exercise.error || member.error || opened.error || saved.error) return { ok: false, error: "generic" };
  const lessonId = exercise.data?.lesson_id;
  // Lesson exercises only: homework answers go through saveHomeworkAnswer.
  if (
    !exercise.data ||
    exercise.data.kind !== "lesson" ||
    !member.data ||
    !lessonId ||
    !opened.data.some((l) => l.lesson_id === lessonId)
  ) {
    return { ok: false, error: "forbidden" };
  }

  // The answer must have the exercise type's shape (teacher-checked types too).
  const def = getDefinition(exercise.data.type);
  const shape = def?.manual?.answerSchema ?? def?.grading?.answerSchema;
  if (!shape || !shape.safeParse(answer).success) return { ok: false, error: "invalid" };
  if (check && !def?.grading) return { ok: false, error: "invalid" };

  let result: CheckResult | null = null;
  // The tries are kept by the server only: a plain save carries the saved ones over.
  let kept: unknown = keepTries(answer, saved.data?.answer);
  if (check) {
    const graded = await gradeLoaded(
      { id: exercise.data.id, type: exercise.data.type, content: exercise.data.content },
      answer,
      saved.data?.answer ?? null,
    );
    if (!graded.ok) return graded;
    result = graded.result;
    kept = graded.answer;
  }

  const row = {
    class_id: classId,
    exercise_id: exerciseId,
    student_id: user.id,
    lesson_id: lessonId,
    answer: kept as Json,
    ...(check
      ? { checked_answer: kept as Json, result: result as unknown as Json }
      : checkedAnswer !== undefined
        ? { checked_answer: checkedAnswer as Json }
        : {}),
  };
  const { error } = await admin.from("class_answers").upsert(row);
  if (error) return { ok: false, error: "generic" };
  return { ok: true, result, answer: kept };
}


/** The signed-in student's saved answers for one lesson in a class, by exercise. */
export async function getMyClassAnswers(classId: string, lessonId: string, userId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("class_answers")
    .select("exercise_id, answer, checked_answer, result")
    .eq("class_id", classId)
    .eq("lesson_id", lessonId)
    .eq("student_id", userId);
  const out: Record<string, SavedAnswer> = {};
  for (const row of data ?? []) out[row.exercise_id] = toSavedAnswer(row);
  return out;
}

/** Teacher: every student's saved answers for one lesson in their class (RLS: own classes only). */
export async function getClassLessonAnswers(classId: string, lessonId: string): Promise<StudentAnswers> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("class_answers")
    .select("student_id, exercise_id, answer, checked_answer, result")
    .eq("class_id", classId)
    .eq("lesson_id", lessonId);
  const out: StudentAnswers = {};
  for (const row of data ?? []) {
    (out[row.student_id] ??= {})[row.exercise_id] = toSavedAnswer(row);
  }
  return out;
}
