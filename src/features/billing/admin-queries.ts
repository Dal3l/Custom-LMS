import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { nextStep, onboardingSteps, type OnboardingStepKey } from "@/features/onboarding/steps";
import { accessOf, aiMonthlyLimit, type AccessState } from "./plans";

// For the admin page only (the page checks is_admin before calling these).

export type AdminTeacherRow = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  plan: string;
  trialEndsAt: string;
  paidUntil: string | null;
  promoCode: string | null;
  note: string;
  students: number;
  access: AccessState;
  /** What the teacher has done on the platform. */
  activity: {
    lastSignIn: string | null;
    classes: number;
    /** students in their classes */
    members: number;
    lessonsOpened: number;
    homeworks: number;
    aiRequests: number;
    /** the first-steps step they are on (null: all done) */
    nextStep: OnboardingStepKey | null;
  };
};

/** How many rows each teacher has, from a list of teacher ids. */
function countBy(ids: (string | undefined)[]) {
  const m = new Map<string, number>();
  for (const id of ids) if (id) m.set(id, (m.get(id) ?? 0) + 1);
  return m;
}
type WithClass = { classes: { teacher_id: string } | null };

export async function listTeachersForAdmin(): Promise<AdminTeacherRow[]> {
  const admin = createAdminClient();
  const [{ data: subs }, { data: links }, users, classes, members, lessons, homeworks, ai] = await Promise.all([
    admin
      .from("subscriptions")
      .select("teacher_id, plan, trial_ends_at, paid_until, promo_code, note, created_at, profile:profiles!subscriptions_teacher_id_fkey(full_name, is_admin, created_at)")
      .order("created_at", { ascending: false }),
    admin.from("teacher_students").select("teacher_id"),
    listAllUsers(),
    admin.from("classes").select("id, teacher_id, created_at").order("created_at"),
    admin.from("class_members").select("classes!inner(teacher_id)"),
    admin.from("class_lessons").select("classes!inner(teacher_id)"),
    admin.from("homeworks").select("classes!inner(teacher_id)"),
    admin.from("ai_usage").select("teacher_id"),
  ]);
  const byClass = (rows: unknown[] | null) => countBy(((rows ?? []) as WithClass[]).map((r) => r.classes?.teacher_id));
  const classCount = countBy((classes.data ?? []).map((c) => c.teacher_id));
  const firstClass = new Map<string, string>();
  for (const c of classes.data ?? []) if (!firstClass.has(c.teacher_id)) firstClass.set(c.teacher_id, c.id);
  const memberCount = byClass(members.data);
  const lessonCount = byClass(lessons.data);
  const homeworkCount = byClass(homeworks.data);
  const aiCount = countBy((ai.data ?? []).map((a) => a.teacher_id));
  const lastSignIn = new Map(users.map((u) => [u.id, u.lastSignIn ?? null]));
  const studentCount = new Map<string, number>();
  for (const l of links ?? []) studentCount.set(l.teacher_id, (studentCount.get(l.teacher_id) ?? 0) + 1);
  const email = new Map(users.map((u) => [u.id, u.email ?? ""]));

  return (subs ?? []).map((s) => {
    const access = accessOf(s, s.profile?.is_admin ?? false);
    const id = s.teacher_id;
    const facts = {
      classes: classCount.get(id) ?? 0,
      members: memberCount.get(id) ?? 0,
      lessons: lessonCount.get(id) ?? 0,
      homeworks: homeworkCount.get(id) ?? 0,
      aiRequests: aiCount.get(id) ?? 0,
      hasAi: aiMonthlyLimit(access) > 0,
      firstClassId: firstClass.get(id) ?? null,
    };
    return {
    id: s.teacher_id,
    name: s.profile?.full_name ?? "",
    email: email.get(s.teacher_id) ?? "",
    createdAt: s.profile?.created_at ?? s.created_at,
    plan: s.plan,
    trialEndsAt: s.trial_ends_at,
    paidUntil: s.paid_until,
    promoCode: s.promo_code,
    note: s.note,
    students: studentCount.get(s.teacher_id) ?? 0,
    access,
    activity: {
      lastSignIn: lastSignIn.get(id) ?? null,
      classes: facts.classes,
      members: facts.members,
      lessonsOpened: facts.lessons,
      homeworks: facts.homeworks,
      aiRequests: facts.aiRequests,
      nextStep: nextStep(onboardingSteps(facts))?.key ?? null,
    },
  };
  });
}

async function listAllUsers() {
  const admin = createAdminClient();
  const out: { id: string; email?: string; lastSignIn?: string | null }[] = [];
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error || !data) break;
    out.push(...data.users.map((u) => ({ id: u.id, email: u.email, lastSignIn: u.last_sign_in_at ?? null })));
    if (data.users.length < 1000) break;
  }
  return out;
}

export async function listPromoCodes() {
  const { data } = await createAdminClient()
    .from("promo_codes")
    .select("code, extra_days, max_uses, uses, active, created_at")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export type AdminPaymentRequest = {
  id: string;
  teacherId: string;
  plan: string;
  months: number;
  amount: number;
  payerName: string;
  status: string;
  createdAt: string;
  decidedAt: string | null;
};

/** Requests waiting to be checked (oldest first), and the last decided ones. */
export async function listPaymentRequests(): Promise<{ pending: AdminPaymentRequest[]; recent: AdminPaymentRequest[] }> {
  const admin = createAdminClient();
  const cols = "id, teacher_id, plan, months, amount, payer_name, status, created_at, decided_at";
  const [pending, recent] = await Promise.all([
    admin.from("payment_requests").select(cols).eq("status", "pending").order("created_at"),
    admin.from("payment_requests").select(cols).neq("status", "pending").order("decided_at", { ascending: false }).limit(10),
  ]);
  const map = (rows: typeof pending.data) =>
    (rows ?? []).map((r) => ({
      id: r.id,
      teacherId: r.teacher_id,
      plan: r.plan,
      months: r.months,
      amount: r.amount,
      payerName: r.payer_name,
      status: r.status,
      createdAt: r.created_at,
      decidedAt: r.decided_at,
    }));
  return { pending: map(pending.data), recent: map(recent.data) };
}

/** How many requests wait for the admin (for the dot on the account menu). */
export async function countPendingPayments(): Promise<number> {
  const { count } = await createAdminClient()
    .from("payment_requests")
    .select("id", { count: "exact", head: true })
    .eq("status", "pending");
  return count ?? 0;
}
