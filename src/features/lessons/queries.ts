import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Json, Tables } from "@/lib/supabase/database.types";

export type BuilderExercise = {
  id: string;
  type: string;
  title: string;
  content: Json;
  /** Correct answers — only ever loaded for the course owner. */
  key: Json | null;
};
/** "lesson": done in class; "homework": the lesson's homework part. */
export type SectionKind = "lesson" | "homework";
export type BuilderSection = { id: string; title: string; kind: SectionKind; exercises: BuilderExercise[] };
export type BuilderData = {
  course: Pick<Tables<"courses">, "id" | "title" | "owner_id" | "language" | "level">;
  module: Pick<Tables<"modules">, "id" | "title">;
  lesson: Pick<Tables<"lessons">, "id" | "title" | "is_test">;
  sections: BuilderSection[];
};

/** Everything the lesson builder needs, in one request. Null if not found or not visible. */
export async function getBuilderData(lessonId: string): Promise<BuilderData | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("lessons")
    .select(
      "id, title, is_test, modules(id, title), courses(id, title, owner_id, language, level), sections(id, title, position, kind), exercises(id, section_id, type, title, content, position, exercise_keys(answer_key))",
    )
    .eq("id", lessonId)
    .maybeSingle();
  if (!data || !data.courses || !data.modules) return null;

  const byPosition = <T extends { position: number }>(a: T, b: T) => a.position - b.position;
  const exercises = [...data.exercises].sort(byPosition);
  return {
    course: data.courses,
    module: data.modules,
    lesson: { id: data.id, title: data.title, is_test: data.is_test },
    sections: [...data.sections].sort(byPosition).map((s) => ({
      id: s.id,
      title: s.title,
      kind: s.kind as SectionKind,
      exercises: exercises
        .filter((e) => e.section_id === s.id)
        .map((e) => ({
          id: e.id,
          type: e.type,
          title: e.title,
          content: e.content,
          key: e.exercise_keys?.answer_key ?? null,
        })),
    })),
  };
}

export type StudentExercise = { id: string; type: string; title: string; content: Json };
export type StudentSection = { id: string; title: string; exercises: StudentExercise[] };
export type StudentLesson = {
  course: Pick<Tables<"courses">, "id" | "title" | "owner_id" | "language">;
  lesson: Pick<Tables<"lessons">, "id" | "title" | "is_test">;
  sections: StudentSection[];
};

/**
 * The lesson as a student sees it. Deliberately does NOT select exercise_keys:
 * correct answers never leave the server; answers are checked by gradeExercise() (POST /api/check).
 */
/** `part`: the class part, the homework part, or "all" (class part first, then homework). */
export async function getStudentLesson(lessonId: string, part: SectionKind | "all" = "lesson"): Promise<StudentLesson | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("lessons")
    .select(
      "id, title, is_test, courses(id, title, owner_id, language), sections(id, title, position, kind), exercises(id, section_id, type, title, content, position)",
    )
    .eq("id", lessonId)
    .maybeSingle();
  if (!data || !data.courses) return null;

  const byPosition = <T extends { position: number }>(a: T, b: T) => a.position - b.position;
  const exercises = [...data.exercises].sort(byPosition);
  return {
    course: data.courses,
    lesson: { id: data.id, title: data.title, is_test: data.is_test },
    // One part of the lesson: what is done in class, or the homework.
    sections: [...data.sections]
      .filter((s) => part === "all" || s.kind === part)
      .sort((a, b) => (a.kind === b.kind ? byPosition(a, b) : a.kind === "lesson" ? -1 : 1))
      .map((s) => ({
        id: s.id,
        title: s.title,
        exercises: exercises
          .filter((e) => e.section_id === s.id)
          .map(({ id, type, title, content }) => ({ id, type, title, content })),
      })),
  };
}
