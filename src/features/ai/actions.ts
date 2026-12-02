"use server";

import { z } from "zod";
import { getMyTeacherAccess } from "@/features/billing/access";
import { aiDailyLimit, hasAccess } from "@/features/billing/plans";
import { getDefinition } from "@/features/exercises/definitions";
import { getProfile } from "@/lib/auth";
import { generateWithGemini } from "@/lib/gemini";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Json, TablesInsert } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";
import { buildDraft, DRAFT_JSON_SCHEMA, draftSchema } from "./draft";
import { AI_BLOCK_TYPES, LEVELS } from "./options";
import { buildMessages } from "./prompt";

export type AiResult =
  | {
      ok: true;
      sections: number;
      exercises: number;
      skipped: number;
      left: number;
    }
  | {
      ok: false;
      error:
        | "forbidden"
        | "invalid"
        | "no_access"
        | "plan"
        | "limit"
        | "busy"
        | "failed"
        | "generic";
    };

const input = z.object({
  lessonId: z.uuid(),
  topic: z.string().trim().max(300),
  source: z.string().trim().max(8000),
  level: z.enum(LEVELS),
  part: z.enum(["lesson", "homework", "both"]),
  types: z.array(z.enum(AI_BLOCK_TYPES)).min(1).max(AI_BLOCK_TYPES.length),
  count: z.number().int().min(2).max(12),
  instructions: z.enum(["target", "ru", "en", "kk"]),
  /** The teacher's own wishes, e.g. "no past tenses", "for teenagers". */
  wishes: z.string().trim().max(1000),
});
export type AiInput = z.infer<typeof input>;

/**
 * The signed-in teacher's AI requests: the daily limit of their plan (0 when
 * the plan has no AI assistant) and how many are left today.
 */
export async function aiQuota(): Promise<{ limit: number; left: number }> {
  const profile = await getProfile();
  const access = await getMyTeacherAccess();
  if (profile?.role !== "teacher" || !access) return { limit: 0, left: 0 };
  const limit = aiDailyLimit(access);
  if (!limit) return { limit, left: 0 };
  const supabase = await createClient();
  const { count } = await supabase
    .from("ai_usage")
    .select("id", { count: "exact", head: true })
    .eq("teacher_id", profile.id)
    .gte("created_at", startOfDay());
  return { limit, left: Math.max(0, limit - (count ?? 0)) };
}

function startOfDay() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

/**
 * Asks the AI for exercises and adds them to the lesson as new section(s).
 * The teacher reviews and edits them in the builder like any other exercise.
 */
export async function generateExercises(raw: AiInput): Promise<AiResult> {
  const profile = await getProfile();
  if (profile?.role !== "teacher") return { ok: false, error: "forbidden" };
  const parsed = input.safeParse(raw);
  if (!parsed.success || (!parsed.data.topic && !parsed.data.source))
    return { ok: false, error: "invalid" };
  const r = parsed.data;

  const access = await getMyTeacherAccess();
  if (!access || !hasAccess(access)) return { ok: false, error: "no_access" };
  if (!aiDailyLimit(access)) return { ok: false, error: "plan" };

  // The lesson must be the teacher's own (RLS hides other teachers' lessons).
  const supabase = await createClient();
  const { data: lesson } = await supabase
    .from("lessons")
    .select("id, course_id, courses!inner(language, owner_id)")
    .eq("id", r.lessonId)
    .maybeSingle();
  const course = lesson?.courses as unknown as
    | { language: string; owner_id: string }
    | undefined;
  if (!lesson || course?.owner_id !== profile.id)
    return { ok: false, error: "forbidden" };

  if ((await aiQuota()).left <= 0) return { ok: false, error: "limit" };

  const answer = await generateWithGemini(
    buildMessages({
      topic: r.topic,
      source: r.source,
      language: course.language,
      level: r.level,
      part: r.part,
      types: r.types,
      count: r.count,
      wishes: r.wishes,
      instructions:
        r.instructions === "target" ? course.language : r.instructions,
    }),
    DRAFT_JSON_SCHEMA,
  );
  if (!answer.ok)
    return { ok: false, error: answer.reason === "busy" ? "busy" : "failed" };

  let draft;
  try {
    draft = draftSchema.parse(JSON.parse(answer.text));
  } catch {
    return { ok: false, error: "failed" };
  }
  const { sections, skipped } = buildDraft(
    draft,
    `${r.lessonId}:${Date.now()}`,
  );
  if (!sections.length) return { ok: false, error: "failed" };

  // Only a request that produced exercises counts towards the daily limit.
  await createAdminClient().from("ai_usage").insert({ teacher_id: profile.id, kind: "generate" });

  let exercises = 0;
  for (const s of sections) {
    const { data: section, error } = await supabase
      .from("sections")
      // `position` and `course_id` are set by a database trigger.
      .insert({
        lesson_id: r.lessonId,
        title: s.title.slice(0, 100),
        kind: s.kind,
      } as TablesInsert<"sections">)
      .select("id")
      .single();
    if (error || !section) return { ok: false, error: "generic" };

    for (const b of s.blocks) {
      const def = getDefinition(b.type);
      if (!def) continue;
      const content = def.contentSchema.safeParse(b.content);
      const key = def.keySchema ? def.keySchema.safeParse(b.key) : null;
      if (!content.success || (key && !key.success)) continue;
      // What students may read is made on the server, as in the builder's autosave.
      const publicContent =
        def.publicContent && key?.success
          ? def.publicContent(content.data, key.data)
          : content.data;
      const { data: ex } = await supabase
        .from("exercises")
        .insert({
          section_id: section.id,
          type: b.type,
          title: b.title.slice(0, 500),
          content: publicContent as Json,
        } as TablesInsert<"exercises">)
        .select("id")
        .single();
      if (!ex) continue;
      if (key?.success) {
        await supabase
          .from("exercise_keys")
          .insert({
            exercise_id: ex.id,
            answer_key: key.data as Json,
          } as TablesInsert<"exercise_keys">);
      }
      exercises++;
    }
  }

  return {
    ok: true,
    sections: sections.length,
    exercises,
    skipped,
    left: (await aiQuota()).left,
  };
}
