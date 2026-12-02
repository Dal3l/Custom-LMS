import "server-only";
import { getMyTeacherAccess } from "@/features/billing/access";
import { aiMonthlyLimit } from "@/features/billing/plans";
import type { ProfileWithRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { onboardingSteps, type OnboardingStep } from "./steps";

/** The teacher's first-steps checklist (RLS: a teacher reads only their own classes and work). */
export async function teacherOnboarding(profile: ProfileWithRole): Promise<OnboardingStep[]> {
  const supabase = await createClient();
  const mine = { "classes.teacher_id": profile.id };
  const [classes, members, lessons, homeworks, ai, access] = await Promise.all([
    supabase.from("classes").select("id", { count: "exact" }).eq("teacher_id", profile.id).order("created_at").limit(1),
    supabase.from("class_members").select("class_id, classes!inner(teacher_id)", { count: "exact", head: true }).match(mine),
    supabase.from("class_lessons").select("id, classes!inner(teacher_id)", { count: "exact", head: true }).match(mine),
    supabase.from("homeworks").select("id, classes!inner(teacher_id)", { count: "exact", head: true }).match(mine),
    supabase.from("ai_usage").select("id", { count: "exact", head: true }).eq("teacher_id", profile.id),
    getMyTeacherAccess(),
  ]);
  return onboardingSteps({
    classes: classes.count ?? 0,
    members: members.count ?? 0,
    lessons: lessons.count ?? 0,
    homeworks: homeworks.count ?? 0,
    aiRequests: ai.count ?? 0,
    hasAi: access ? aiMonthlyLimit(access) > 0 : false,
    firstClassId: classes.data?.[0]?.id ?? null,
  });
}
