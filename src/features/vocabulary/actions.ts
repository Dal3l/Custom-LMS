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

/** A word in the lesson's Dictionary panel. */
export type PanelWord = {
  id: string;
  term: string;
  translation: string;
  transcription: string;
  example: string;
  audioUrl: string | null;
  language: string;
  learned: boolean;
  /** added in this lesson of this class */
  here: boolean;
  /** the signed-in user may remove it (their own word, or one the teacher added) */
  removable: boolean;
};

export type TrainerWord = Omit<PanelWord, "here" | "removable">;

const panelInput = z.object({ lessonId: z.uuid(), classId: z.uuid(), studentId: z.uuid().optional() });

/** How many words one "Learn words" takes. */
const TRAINER_WORDS = 10;

async function readDictionary(studentId: string, me: string, lessonId: string, classId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vocabulary")
    .select("id, term, translation, transcription, example, audio_url, language, stage, due, lesson_id, class_id, added_by")
    .eq("student_id", studentId)
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) return null;
  return (data ?? []).map((w) => ({
    id: w.id,
    term: w.term,
    translation: w.translation,
    transcription: w.transcription,
    example: w.example,
    audioUrl: w.audio_url,
    language: w.language,
    learned: w.stage >= LEARNED,
    here: w.lesson_id === lessonId && w.class_id === classId,
    // a student removes any of their words; a teacher only the ones they added (RLS)
    removable: me === studentId || w.added_by === me,
    due: w.due,
  }));
}

/**
 * A student's whole dictionary for the lesson's Dictionary panel (newest
 * first): the student's own, or — for the teacher — the chosen student's
 * (RLS: only their own students).
 */
export async function listPanelWords(input: { lessonId: string; classId: string; studentId?: string }): Promise<Result<PanelWord[]>> {
  const parsed = panelInput.safeParse(input);
  const profile = await getProfile();
  if (!parsed.success || !profile) return { ok: false, error: "invalid" };
  const studentId = profile.role === "student" ? profile.id : parsed.data.studentId;
  if (!studentId) return { ok: false, error: "invalid" };
  const words = await readDictionary(studentId, profile.id, parsed.data.lessonId, parsed.data.classId);
  if (!words) return { ok: false, error: "generic" };
  return {
    ok: true,
    data: words.map((w) => ({
      id: w.id,
      term: w.term,
      translation: w.translation,
      transcription: w.transcription,
      example: w.example,
      audioUrl: w.audioUrl,
      language: w.language,
      learned: w.learned,
      here: w.here,
      removable: w.removable,
    })),
  };
}

/**
 * The student's words for "Learn words" in a lesson: up to 10 they haven't
 * learned yet (this lesson's first); when all are learned — a review of the
 * ones it's time to repeat first. `pool`: their dictionary, for wrong options.
 */
export async function lessonTrainerWords(input: {
  lessonId: string;
  classId: string;
}): Promise<Result<{ kind: "learn" | "review"; words: TrainerWord[]; pool: TrainerWord[] }>> {
  const parsed = panelInput.safeParse(input);
  const profile = await getProfile();
  if (!parsed.success || profile?.role !== "student") return { ok: false, error: "invalid" };
  const all = await readDictionary(profile.id, profile.id, parsed.data.lessonId, parsed.data.classId);
  if (!all) return { ok: false, error: "generic" };
  const usable = all.filter((w) => w.translation.trim());
  const strip = (w: (typeof usable)[number]): TrainerWord => ({
    id: w.id,
    term: w.term,
    translation: w.translation,
    transcription: w.transcription,
    example: w.example,
    audioUrl: w.audioUrl,
    language: w.language,
    learned: w.learned,
  });
  const fresh = usable.filter((w) => !w.learned).sort((a, b) => Number(b.here) - Number(a.here));
  const kind = fresh.length ? "learn" : "review";
  const words = fresh.length ? fresh : [...usable].sort((a, b) => a.due.localeCompare(b.due));
  return { ok: true, data: { kind, words: words.slice(0, TRAINER_WORDS).map(strip), pool: usable.map(strip) } };
}
