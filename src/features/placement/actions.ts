"use server";

import { z } from "zod";
import { COURSE_IDS, FIRST_MODULE, type LessonRef } from "../../../content/english-placement/topics";
import { getMyTeacherAccess } from "@/features/billing/access";
import { aiMonthlyLimit, hasAccess } from "@/features/billing/plans";
import { aiQuota } from "@/features/ai/actions";
import { getDefinition } from "@/features/exercises/definitions";
import { getProfile } from "@/lib/auth";
import { generateWithGemini } from "@/lib/gemini";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { exerciseFingerprint, itemOutcomes, MIN_BLOCKS, placementMap, readTries } from "./map";
import { placementReport, refKey, type ItemOutcome, type PlacementReport } from "./report";

const input = z.object({
  classId: z.uuid(),
  lessonId: z.uuid(),
  studentId: z.uuid(),
  /** the answers of a homework; without it — the answers given in the class lesson */
  homeworkId: z.uuid().nullable(),
});
export type PlacementInput = z.infer<typeof input>;

/** A lesson of our courses the report points at, as it is on the platform now. */
export type LessonLink = { courseId: string; lessonId: string; title: string; courseTitle: string; moduleTitle: string };
export type PlacementData = { report: PlacementReport; lessons: Record<string, LessonLink> };
type Failure = { ok: false; error: "forbidden" | "not_placement" | "generic" };


/**
 * The placement report of one student — TEACHER of the class only. Answers are
 * checked again here with the answer keys (also those the student never
 * checked); only first-try right answers count.
 */
async function buildReport(raw: PlacementInput): Promise<{ ok: true; data: PlacementData } | Failure> {
  const parsed = input.safeParse(raw);
  const profile = await getProfile();
  if (!parsed.success || profile?.role !== "teacher") return { ok: false, error: "forbidden" };
  const { classId, lessonId, studentId, homeworkId } = parsed.data;
  const supabase = await createClient();

  // Access: the teacher's class, the student in it, and the lesson in the class (or the homework of it).
  const [cls, member, place] = await Promise.all([
    supabase.from("classes").select("id").eq("id", classId).eq("teacher_id", profile.id).maybeSingle(),
    supabase.from("class_members").select("student_id").eq("class_id", classId).eq("student_id", studentId).maybeSingle(),
    homeworkId
      ? supabase.from("homeworks").select("id").eq("id", homeworkId).eq("class_id", classId).eq("lesson_id", lessonId).maybeSingle()
      : supabase.from("class_lessons").select("id").eq("class_id", classId).eq("lesson_id", lessonId).maybeSingle(),
  ]);
  if (!cls.data || !member.data || !place.data) return { ok: false, error: "forbidden" };

  const admin = createAdminClient();
  const { data: exercises, error } = await admin
    .from("exercises")
    .select("id, type, content, exercise_keys(answer_key)")
    .eq("lesson_id", lessonId);
  if (error || !exercises) return { ok: false, error: "generic" };
  const map = placementMap();
  const tagged = exercises.flatMap((e) => {
    const topic = map.get(exerciseFingerprint(e.type, e.content));
    return topic ? [{ ...e, topic }] : [];
  });
  if (tagged.length < MIN_BLOCKS) return { ok: false, error: "not_placement" };

  const ids = tagged.map((e) => e.id);
  const answers = homeworkId
    ? await admin.from("homework_answers").select("exercise_id, answer").eq("homework_id", homeworkId).eq("student_id", studentId).in("exercise_id", ids)
    : await admin.from("class_answers").select("exercise_id, answer").eq("class_id", classId).eq("student_id", studentId).in("exercise_id", ids);
  if (answers.error) return { ok: false, error: "generic" };
  const saved = new Map(answers.data.map((a) => [a.exercise_id, a.answer]));

  const items: ItemOutcome[] = [];
  for (const e of tagged) {
    const def = getDefinition(e.type);
    const content = def?.contentSchema.safeParse(e.content);
    const key = def?.keySchema?.safeParse(e.exercise_keys?.answer_key);
    if (!def?.grading || !content?.success || !key?.success) continue;
    const k = key.data as { answers?: Record<string, unknown>; correct?: Record<string, unknown> };
    const allParts = Object.keys(k.answers ?? k.correct ?? {});
    const answer = saved.get(e.id);
    const given = answer === undefined ? null : def.grading.answerSchema.safeParse(answer);
    const parts = given?.success ? def.grading.check(content.data, key.data, given.data).parts : {};
    items.push(...itemOutcomes(e.topic, parts, readTries(answer), allParts));
  }
  const report = placementReport(items);

  // The lessons the report points at, with their names on the platform now.
  const refs = [...report.gaps.flatMap((g) => g.lessons), ...(report.start?.lesson ? [report.start.lesson] : [])];
  const lessons: Record<string, LessonLink> = {};
  if (refs.length) {
    const { data: courses } = await admin
      .from("courses")
      .select("id, title, modules(id, title, position, lessons(id, title, position))")
      .in("id", Object.values(COURSE_IDS));
    for (const ref of refs) {
      const course = courses?.find((c) => c.id === COURSE_IDS[ref.course]);
      const [m, l] = ref.n.split(".").map(Number);
      const mod = course?.modules.find((x) => x.position === m! - FIRST_MODULE[ref.course]);
      const lesson = mod?.lessons.find((x) => x.position === l! - 1);
      if (course && mod && lesson) {
        lessons[refKey(ref)] = { courseId: course.id, lessonId: lesson.id, title: lesson.title, courseTitle: course.title, moduleTitle: mod.title };
      }
    }
  }
  return { ok: true, data: { report, lessons } };
}

export async function getPlacementReport(raw: PlacementInput): Promise<{ ok: true; data: PlacementData } | Failure> {
  return buildReport(raw);
}

const locales = z.enum(["ru", "en", "kk"]);
const explanationSchema = {
  type: "object",
  properties: {
    summary: { type: "string" },
    plan: { type: "array", items: { type: "string" } },
  },
  required: ["summary", "plan"],
};

export type ExplainResult =
  | { ok: true; summary: string; plan: string[]; left: number }
  | { ok: false; error: "forbidden" | "not_placement" | "generic" | "no_access" | "plan" | "limit" | "busy" | "failed" };

/**
 * The AI assistant's explanation of a report: a short summary and a study plan
 * for the teacher, in the teacher's language. It only explains the report built
 * above (the level and the lessons come from the rules, not from the AI).
 * Counts as one AI request.
 */
export async function explainPlacement(raw: PlacementInput, locale: string): Promise<ExplainResult> {
  const lang = locales.safeParse(locale);
  if (!lang.success) return { ok: false, error: "forbidden" };
  const built = await buildReport(raw);
  if (!built.ok) return built;
  const access = await getMyTeacherAccess();
  if (!access || !hasAccess(access)) return { ok: false, error: "no_access" };
  if (!aiMonthlyLimit(access)) return { ok: false, error: "plan" };
  if ((await aiQuota()).left <= 0) return { ok: false, error: "limit" };

  const { report, lessons } = built.data;
  const name = (ref: LessonRef) => {
    const l = lessons[refKey(ref)];
    return l ? `${l.courseTitle}, ${l.moduleTitle}, ${l.title}` : `${ref.course} ${ref.n}`;
  };
  const facts = {
    level: report.level ? `${report.level}${report.plus ? "+" : ""}` : "below A1",
    parts: report.levels.map((l) => ({ level: l.level, taken: l.taken, right: l.right, total: l.total })),
    start: report.start ? { course: `English ${report.start.level}`, firstLesson: report.start.lesson ? name(report.start.lesson) : "the first lesson", alreadyKnown: report.start.known.map((t) => t.title) } : "all levels passed",
    gaps: report.gaps.map((g) => ({ topic: g.title, level: g.level, skill: g.skill, right: `${g.right}/${g.total}`, lessons: g.lessons.map(name) })),
  };
  const language = { ru: "Russian", en: "English", kk: "Kazakh" }[lang.data];
  const answer = await generateWithGemini(
    [
      {
        role: "system",
        content: `You are an experienced English teacher's assistant. You get the result of a placement test that was already scored by fixed rules. Do NOT change the level or the lessons — explain them. Write in ${language}, for the teacher, plainly and briefly. "summary": 3–5 sentences: the level, strengths, the most important gaps and why they matter. "plan": 4–7 short, concrete steps in order (which course and lessons first, what to review along the way, what to practise: reading, listening, vocabulary). Use the lesson names exactly as given. No greetings.`,
      },
      { role: "user", content: JSON.stringify(facts) },
    ],
    explanationSchema,
    40_000,
  );
  if (!answer.ok) return { ok: false, error: answer.reason === "busy" ? "busy" : "failed" };
  let parsed: { summary: string; plan: string[] };
  try {
    parsed = z.object({ summary: z.string().min(1).max(3000), plan: z.array(z.string().max(500)).max(12) }).parse(JSON.parse(answer.text));
  } catch {
    return { ok: false, error: "failed" };
  }
  const profile = await getProfile();
  await createAdminClient().from("ai_usage").insert({ teacher_id: profile!.id, kind: "placement" });
  return { ok: true, summary: parsed.summary, plan: parsed.plan, left: (await aiQuota()).left };
}
