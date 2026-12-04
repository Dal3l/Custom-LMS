"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { LEARNED } from "@/features/trainer/ladder";
import { wordFields, wordPlace, type WordFields, type WordPlace } from "./schemas";

type Result<T = undefined> = { ok: true; data: T } | { ok: false; error: "generic" | "forbidden" | "invalid" };

const ids = z.array(z.uuid()).min(1).max(100);

/**
 * Adds a word. A student adds to their own dictionary; a teacher adds to the
 * chosen students' dictionaries (RLS: only their own students). A word already
 * in someone's dictionary is left as it is.
 * Returns how many dictionaries got it and how many already had it.
 */
export async function addWord(input: {
  fields: WordFields;
  place: WordPlace;
  studentIds?: string[];
}): Promise<Result<{ added: number; existing: number }>> {
  const profile = await getProfile();
  const fields = wordFields.safeParse(input.fields);
  const place = wordPlace.safeParse(input.place);
  if (!profile || !fields.success || !place.success) return { ok: false, error: "invalid" };
  let students: string[];
  if (profile.role === "teacher") {
    const parsed = ids.safeParse(input.studentIds);
    if (!parsed.success) return { ok: false, error: "invalid" };
    students = [...new Set(parsed.data)];
  } else {
    students = [profile.id];
  }
  const supabase = await createClient();
  const f = fields.data;
  const p = place.data;
  let added = 0;
  let existing = 0;
  // One by one: a word one student already has must not stop the others.
  for (const studentId of students) {
    const { error } = await supabase.from("vocabulary").insert({
      student_id: studentId,
      term: f.term,
      translation: f.translation,
      transcription: f.transcription,
      example: f.example,
      audio_url: f.audioUrl,
      language: p.language,
      course_id: p.courseId,
      lesson_id: p.lessonId,
      class_id: p.classId,
    });
    if (!error) added++;
    else if (error.code === "23505") existing++;
    else if (error.code === "42501") return { ok: false, error: "forbidden" };
    else return { ok: false, error: "generic" };
  }
  revalidatePath("/[locale]/vocabulary", "page");
  return { ok: true, data: { added, existing } };
}

/** Several words at once (the "Words" block's "Add all"); same rules as addWord. */
export async function addWords(input: {
  words: WordFields[];
  place: WordPlace;
  studentIds?: string[];
}): Promise<Result<{ added: number; existing: number }>> {
  if (!Array.isArray(input.words) || input.words.length === 0 || input.words.length > 60) return { ok: false, error: "invalid" };
  let added = 0;
  let existing = 0;
  for (const fields of input.words) {
    const r = await addWord({ fields, place: input.place, studentIds: input.studentIds });
    if (!r.ok) return r;
    added += r.data.added;
    existing += r.data.existing;
  }
  return { ok: true, data: { added, existing } };
}

export async function updateWord(id: string, input: WordFields): Promise<Result> {
  const fields = wordFields.safeParse(input);
  if (!z.uuid().safeParse(id).success || !fields.success) return { ok: false, error: "invalid" };
  const f = fields.data;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .update({ term: f.term, translation: f.translation, transcription: f.transcription, example: f.example, audio_url: f.audioUrl })
    .eq("id", id)
    .select("id");
  if (error) return { ok: false, error: error.code === "23505" ? "invalid" : "generic" };
  if (!data.length) return { ok: false, error: "forbidden" };
  revalidatePath("/[locale]/vocabulary", "page");
  return { ok: true, data: undefined };
}

export async function deleteWord(id: string): Promise<Result> {
  if (!z.uuid().safeParse(id).success) return { ok: false, error: "invalid" };
  const supabase = await createClient();
  const { data, error } = await supabase.from("vocabulary").delete().eq("id", id).select("id");
  if (error) return { ok: false, error: "generic" };
  if (!data.length) return { ok: false, error: "forbidden" };
  revalidatePath("/[locale]/vocabulary", "page");
  return { ok: true, data: undefined };
}

/** A word of this lesson in the lesson's Dictionary panel. */
export type LessonWord = {
  id: string;
  term: string;
  translation: string;
  transcription: string;
  example: string;
  audioUrl: string | null;
  language: string;
  /** learned already (the student's own word) */
  learned: boolean;
  /** the teacher's side: how many students of the class have it */
  students: number;
};

const lessonInput = z.object({ lessonId: z.uuid(), classId: z.uuid() });

/**
 * The words added in this lesson of this class, oldest first. A student sees
 * their own; the teacher sees their students' (RLS), one line per word.
 */
export async function listLessonWords(input: { lessonId: string; classId: string }): Promise<Result<LessonWord[]>> {
  const parsed = lessonInput.safeParse(input);
  const profile = await getProfile();
  if (!parsed.success || !profile) return { ok: false, error: "invalid" };
  const supabase = await createClient();
  let query = supabase
    .from("vocabulary")
    .select("id, term, translation, transcription, example, audio_url, language, stage")
    .eq("lesson_id", parsed.data.lessonId)
    .eq("class_id", parsed.data.classId)
    .order("created_at");
  if (profile.role === "student") query = query.eq("student_id", profile.id);
  const { data, error } = await query;
  if (error) return { ok: false, error: "generic" };
  const byTerm = new Map<string, LessonWord>();
  for (const w of data ?? []) {
    const key = w.term.trim().toLowerCase();
    const seen = byTerm.get(key);
    if (seen) {
      seen.students++;
      continue;
    }
    byTerm.set(key, {
      id: w.id,
      term: w.term,
      translation: w.translation,
      transcription: w.transcription,
      example: w.example,
      audioUrl: w.audio_url,
      language: w.language,
      learned: w.stage >= LEARNED,
      students: 1,
    });
  }
  return { ok: true, data: [...byTerm.values()] };
}

/**
 * Removes a word of this lesson: the student from their dictionary, the
 * teacher from their students' (only words they may remove — RLS).
 */
export async function removeLessonWord(input: { lessonId: string; classId: string; term: string }): Promise<Result> {
  const parsed = lessonInput.extend({ term: z.string().trim().min(1).max(200) }).safeParse(input);
  const profile = await getProfile();
  if (!parsed.success || !profile) return { ok: false, error: "invalid" };
  const supabase = await createClient();
  let query = supabase
    .from("vocabulary")
    .delete()
    .eq("lesson_id", parsed.data.lessonId)
    .eq("class_id", parsed.data.classId)
    .ilike("term", parsed.data.term.replace(/[\\%_]/g, (c) => `\\${c}`));
  if (profile.role === "student") query = query.eq("student_id", profile.id);
  const { data, error } = await query.select("id");
  if (error) return { ok: false, error: "generic" };
  if (!data.length) return { ok: false, error: "forbidden" };
  revalidatePath("/[locale]/vocabulary", "page");
  return { ok: true, data: undefined };
}

export type TrainerWord = {
  id: string;
  term: string;
  translation: string;
  transcription: string;
  example: string;
  audioUrl: string | null;
  language: string;
  learned: boolean;
};

/**
 * The student's words for "Learn words" in a lesson: this lesson's words (with
 * a translation), and the rest of their dictionary for wrong options to choose from.
 */
export async function lessonTrainerWords(input: { lessonId: string; classId: string }): Promise<Result<{ words: TrainerWord[]; pool: TrainerWord[] }>> {
  const parsed = lessonInput.safeParse(input);
  const profile = await getProfile();
  if (!parsed.success || profile?.role !== "student") return { ok: false, error: "invalid" };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .select("id, term, translation, transcription, example, audio_url, language, stage, lesson_id, class_id")
    .eq("student_id", profile.id)
    .neq("translation", "")
    .order("created_at", { ascending: false })
    .limit(400);
  if (error) return { ok: false, error: "generic" };
  const all = (data ?? []).map((w) => ({
    id: w.id,
    term: w.term,
    translation: w.translation,
    transcription: w.transcription,
    example: w.example,
    audioUrl: w.audio_url,
    language: w.language,
    learned: w.stage >= LEARNED,
    here: w.lesson_id === parsed.data.lessonId && w.class_id === parsed.data.classId,
  }));
  const strip = (w: (typeof all)[number]): TrainerWord => ({
    id: w.id,
    term: w.term,
    translation: w.translation,
    transcription: w.transcription,
    example: w.example,
    audioUrl: w.audioUrl,
    language: w.language,
    learned: w.learned,
  });
  return { ok: true, data: { words: all.filter((w) => w.here).map(strip).reverse(), pool: all.map(strip) } };
}
