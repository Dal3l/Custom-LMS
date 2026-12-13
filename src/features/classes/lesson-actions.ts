"use server";

import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { redirect } from "@/i18n/navigation";
import { getProfile } from "@/lib/auth";
import { getClassLessonAnswers, type StudentAnswers } from "@/features/lessons/answers";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { toggleDoneSection } from "./class-lessons";
import { idSchema } from "./schemas";

// Choosing and running lessons in a class. Teacher only; RLS checks that the
// class is theirs and the lesson is from their own or a library course.

export type PickerCourse = {
  id: string;
  title: string;
  language: string;
  level: string | null;
  coverPath: string | null;
  moduleCount: number;
  lessonCount: number;
};
/** live: going on now; finished: the teacher finished it; started: opened, not finished. */
export type PickerLesson = { id: string; title: string; isTest: boolean; live: boolean; finished: boolean; started: boolean };
export type PickerModule = { id: string; title: string; lessons: PickerLesson[] };
export type PickerOutline = {
  course: { id: string; title: string; language: string; level: string | null; coverPath: string | null };
  modules: PickerModule[];
};

type Result<T> = { ok: true; data: T } | { ok: false; error: "generic" | "forbidden" };

async function teacherContext() {
  const profile = await getProfile();
  if (profile?.role !== "teacher") return null;
  return { profile, supabase: await createClient() };
}

/** Courses for the "Open lesson" catalogue: the teacher's own, or the library. */
export async function listPickerCourses(source: "mine" | "library"): Promise<Result<PickerCourse[]>> {
  const ctx = await teacherContext();
  if (!ctx) return { ok: false, error: "forbidden" };
  let query = ctx.supabase.from("courses").select("id, title, language, level, cover_path, modules(count), lessons(count)");
  query =
    source === "mine"
      ? query.eq("owner_id", ctx.profile.id).order("updated_at", { ascending: false })
      : query.eq("is_library", true).eq("is_published", true).order("title");
  const { data, error } = await query;
  if (error) return { ok: false, error: "generic" };
  return {
    ok: true,
    data: data.map(({ lessons, modules, cover_path, ...c }) => ({
      ...c,
      coverPath: cover_path,
      moduleCount: modules[0]?.count ?? 0,
      lessonCount: lessons[0]?.count ?? 0,
    })),
  };
}

/** A course's modules and lessons, with the lessons already opened in this class marked. */
export async function getPickerOutline(classId: string, courseId: string): Promise<Result<PickerOutline>> {
  const ctx = await teacherContext();
  const ids = z.object({ classId: idSchema, courseId: idSchema }).safeParse({ classId, courseId });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  const [course, history] = await Promise.all([
    ctx.supabase
      .from("courses")
      .select("id, title, language, level, cover_path, modules(id, title, position), lessons(id, module_id, title, is_test, position)")
      .eq("id", ids.data.courseId)
      .maybeSingle(),
    ctx.supabase.from("class_lessons").select("lesson_id, status, finished_at").eq("class_id", ids.data.classId),
  ]);
  if (course.error || history.error) return { ok: false, error: "generic" };
  if (!course.data) return { ok: false, error: "forbidden" };
  const opened = new Map(history.data.map((h) => [h.lesson_id, h]));
  const byPosition = <T extends { position: number }>(a: T, b: T) => a.position - b.position;
  const lessons = [...course.data.lessons].sort(byPosition);
  return {
    ok: true,
    data: {
      course: {
        id: course.data.id,
        title: course.data.title,
        language: course.data.language,
        level: course.data.level,
        coverPath: course.data.cover_path,
      },
      modules: [...course.data.modules].sort(byPosition).map((m) => ({
        id: m.id,
        title: m.title,
        lessons: lessons
          .filter((l) => l.module_id === m.id)
          .map((l) => {
            const h = opened.get(l.id);
            return {
              id: l.id,
              title: l.title,
              isTest: l.is_test,
              live: h?.status === "live",
              finished: Boolean(h?.finished_at),
              started: Boolean(h),
            };
          }),
      })),
    },
  };
}

function refresh(classId: string) {
  revalidatePath(`/[locale]/classes/${classId}`, "layout");
}

/**
 * Opens a lesson in the class: it becomes the current lesson. The previous one
 * stays as it was (finished only if the teacher finished it). Then goes to it.
 */
export async function openClassLesson(classId: string, lessonId: string): Promise<Result<never>> {
  const ctx = await teacherContext();
  const ids = z.object({ classId: idSchema, lessonId: idSchema }).safeParse({ classId, lessonId });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  const { supabase } = ctx;
  const now = new Date().toISOString();

  const { error: pauseError } = await supabase
    .from("class_lessons")
    .update({ status: "open" })
    .eq("class_id", ids.data.classId)
    .eq("status", "live")
    .neq("lesson_id", ids.data.lessonId);
  if (pauseError) return { ok: false, error: "generic" };

  const { data: reopened, error: reopenError } = await supabase
    .from("class_lessons")
    .update({ status: "live", opened_at: now })
    .eq("class_id", ids.data.classId)
    .eq("lesson_id", ids.data.lessonId)
    .select("lesson_id");
  if (reopenError) return { ok: false, error: "generic" };
  if (!reopened.length) {
    // RLS refuses classes that aren't the teacher's and lessons they can't use.
    const { error } = await supabase
      .from("class_lessons")
      .insert({ class_id: ids.data.classId, lesson_id: ids.data.lessonId });
    if (error) return { ok: false, error: error.code === "42501" ? "forbidden" : "generic" };
  }

  refresh(ids.data.classId);
  return redirect({ href: `/classes/${ids.data.classId}/lessons/${ids.data.lessonId}`, locale: await getLocale() });
}

/** "Finish lesson" (or undo it): a finished lesson has a check mark in the class. */
export async function setClassLessonFinished(
  classId: string,
  lessonId: string,
  finished: boolean,
): Promise<Result<undefined>> {
  const ctx = await teacherContext();
  const ids = z.object({ classId: idSchema, lessonId: idSchema }).safeParse({ classId, lessonId });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  const { data, error } = await ctx.supabase
    .from("class_lessons")
    .update({ finished_at: finished ? new Date().toISOString() : null })
    .eq("class_id", ids.data.classId)
    .eq("lesson_id", ids.data.lessonId)
    .select("lesson_id");
  if (error) return { ok: false, error: "generic" };
  if (!data.length) return { ok: false, error: "forbidden" };
  refresh(ids.data.classId);
  return { ok: true, data: undefined };
}

/** "Finish section" (or undo it). Returns the finished sections. */
export async function setSectionFinished(
  classId: string,
  lessonId: string,
  sectionId: string,
  finished: boolean,
): Promise<Result<string[]>> {
  const ctx = await teacherContext();
  const ids = z
    .object({ classId: idSchema, lessonId: idSchema, sectionId: idSchema })
    .safeParse({ classId, lessonId, sectionId });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  const { supabase } = ctx;
  const { data: row } = await supabase
    .from("class_lessons")
    .select("done_sections, lesson:lessons(sections(id))")
    .eq("class_id", ids.data.classId)
    .eq("lesson_id", ids.data.lessonId)
    .maybeSingle();
  if (!row?.lesson?.sections.some((s) => s.id === ids.data.sectionId)) return { ok: false, error: "forbidden" };
  const next = toggleDoneSection(row.done_sections, ids.data.sectionId, finished);
  const { error } = await supabase
    .from("class_lessons")
    .update({ done_sections: next })
    .eq("class_id", ids.data.classId)
    .eq("lesson_id", ids.data.lessonId);
  if (error) return { ok: false, error: "generic" };
  return { ok: true, data: next };
}

/** Teacher, after the connection comes back: the students' answers again, so nothing is missed. */
export async function fetchLessonAnswers(classId: string, lessonId: string): Promise<Result<StudentAnswers>> {
  const ctx = await teacherContext();
  const ids = z.object({ classId: idSchema, lessonId: idSchema }).safeParse({ classId, lessonId });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  return { ok: true, data: await getClassLessonAnswers(ids.data.classId, ids.data.lessonId) };
}

/** The exercise belongs to a lesson opened in this teacher's class. */
async function teacherExercise(classId: string, lessonId: string, exerciseId: string) {
  const ctx = await teacherContext();
  const ids = z
    .object({ classId: idSchema, lessonId: idSchema, exerciseId: idSchema })
    .safeParse({ classId, lessonId, exerciseId });
  if (!ctx || !ids.success) return null;
  const [row, exercise] = await Promise.all([
    ctx.supabase
      .from("class_lessons")
      .select("revealed, hidden")
      .eq("class_id", ids.data.classId)
      .eq("lesson_id", ids.data.lessonId)
      .maybeSingle(),
    ctx.supabase.from("exercises").select("id").eq("id", ids.data.exerciseId).eq("lesson_id", ids.data.lessonId).maybeSingle(),
  ]);
  if (!row.data || !exercise.data) return null;
  return { ...ctx, ids: ids.data, revealed: row.data.revealed, hidden: row.data.hidden };
}

/** Hide an exercise from the students of the class in this lesson (or show it again). */
export async function setExerciseHidden(classId: string, lessonId: string, exerciseId: string, hidden: boolean): Promise<Result<string[]>> {
  const ctx = await teacherExercise(classId, lessonId, exerciseId);
  if (!ctx) return { ok: false, error: "forbidden" };
  const next = toggleDoneSection(ctx.hidden, ctx.ids.exerciseId, hidden);
  const { error } = await ctx.supabase
    .from("class_lessons")
    .update({ hidden: next })
    .eq("class_id", ctx.ids.classId)
    .eq("lesson_id", ctx.ids.lessonId);
  if (error) return { ok: false, error: "generic" };
  // Students' pages reload on the change and leave the exercise out.
  refresh(ctx.ids.classId);
  return { ok: true, data: next };
}

/** "Show the right answers" (or hide them again) for one exercise in the class. */
export async function setExerciseRevealed(
  classId: string,
  lessonId: string,
  exerciseId: string,
  revealed: boolean,
): Promise<Result<string[]>> {
  const ctx = await teacherExercise(classId, lessonId, exerciseId);
  if (!ctx) return { ok: false, error: "forbidden" };
  const next = toggleDoneSection(ctx.revealed, ctx.ids.exerciseId, revealed);
  const { error } = await ctx.supabase
    .from("class_lessons")
    .update({ revealed: next })
    .eq("class_id", ctx.ids.classId)
    .eq("lesson_id", ctx.ids.lessonId);
  if (error) return { ok: false, error: "generic" };
  refresh(ctx.ids.classId);
  return { ok: true, data: next };
}

/**
 * A note's eye in the class: shows it to the students now, or hides it.
 * Stored as a toggle of the note's own setting (an id in `revealed`).
 */
export async function setNoteShown(classId: string, lessonId: string, exerciseId: string, shown: boolean): Promise<Result<string[]>> {
  const ctx = await teacherExercise(classId, lessonId, exerciseId);
  if (!ctx) return { ok: false, error: "forbidden" };
  const { data: note } = await ctx.supabase.from("exercises").select("type, content").eq("id", ctx.ids.exerciseId).maybeSingle();
  if (note?.type !== "note") return { ok: false, error: "forbidden" };
  const defaultShown = (note.content as { shown?: unknown } | null)?.shown === true;
  const next = toggleDoneSection(ctx.revealed, ctx.ids.exerciseId, shown !== defaultShown);
  const { error } = await ctx.supabase
    .from("class_lessons")
    .update({ revealed: next })
    .eq("class_id", ctx.ids.classId)
    .eq("lesson_id", ctx.ids.lessonId);
  if (error) return { ok: false, error: "generic" };
  refresh(ctx.ids.classId);
  return { ok: true, data: next };
}

/** "Reset answers": every student of the class does the exercise again. Hides revealed answers too. */
export async function resetExerciseAnswers(classId: string, lessonId: string, exerciseId: string): Promise<Result<undefined>> {
  const ctx = await teacherExercise(classId, lessonId, exerciseId);
  if (!ctx) return { ok: false, error: "forbidden" };
  // Answers are written only by the server, so they are removed with server rights.
  const { error } = await createAdminClient()
    .from("class_answers")
    .delete()
    .eq("class_id", ctx.ids.classId)
    .eq("exercise_id", ctx.ids.exerciseId);
  if (error) return { ok: false, error: "generic" };
  if (ctx.revealed.includes(ctx.ids.exerciseId)) {
    await ctx.supabase
      .from("class_lessons")
      .update({ revealed: toggleDoneSection(ctx.revealed, ctx.ids.exerciseId, false) })
      .eq("class_id", ctx.ids.classId)
      .eq("lesson_id", ctx.ids.lessonId);
  }
  refresh(ctx.ids.classId);
  return { ok: true, data: undefined };
}

/** The lesson timer: every student of the class sees the same countdown. null stops it. */
export async function setLessonTimer(classId: string, lessonId: string, seconds: number | null): Promise<Result<string | null>> {
  const ctx = await teacherContext();
  const ids = z
    .object({ classId: idSchema, lessonId: idSchema, seconds: z.number().int().min(5).max(3 * 60 * 60).nullable() })
    .safeParse({ classId, lessonId, seconds });
  if (!ctx || !ids.success) return { ok: false, error: "forbidden" };
  const endsAt = ids.data.seconds ? new Date(Date.now() + ids.data.seconds * 1000).toISOString() : null;
  const { data, error } = await ctx.supabase
    .from("class_lessons")
    .update({ timer_ends_at: endsAt })
    .eq("class_id", ids.data.classId)
    .eq("lesson_id", ids.data.lessonId)
    .select("lesson_id");
  if (error) return { ok: false, error: "generic" };
  if (!data.length) return { ok: false, error: "forbidden" };
  refresh(ids.data.classId);
  return { ok: true, data: endsAt };
}
