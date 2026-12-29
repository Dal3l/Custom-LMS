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
  activity: TeacherActivity;
};

/** Counted in the database by admin_teacher_activity(). */
export type TeacherStats = {
  classes: number;
  firstClassId: string | null;
  /** distinct students in their classes */
  members: number;
  lessonsOpened: number;
  homeworks: number;
  aiRequests: number;
  /** latest thing they did (on the platform, lesson, homework, course edit, chat, AI) */
  lastActive: string | null;
  /** last time a page of the platform was open (see PresencePing) */
  lastSeen: string | null;
  /** latest work with students: lessons, answers in a lesson, drawing, homework given or checked, words, chat */
  lastTeaching: string | null;
  lastLesson: string | null;
  lessonsFinished: number;
  liveNow: number;
  lessons7: number;
  lessons30: number;
  lastHomework: string | null;
  homeworks30: number;
  hwAssigned: number;
  hwSubmitted: number;
  hwReviewed: number;
  ownCourses: number;
  ownLessons: number;
  ownExercises: number;
  classAnswers: number;
  homeworkAnswers: number;
  wordsAdded: number;
  wordReviews30: number;
  chatTeacher: number;
  chatStudents: number;
  schedules: number;
  studentsActive7: number;
  studentsNever: number;
  ai30: number;
  aiByKind: Record<string, number>;
  paidSum: number;
  payments: number;
};

export type TeacherActivity = Omit<TeacherStats, "firstClassId"> & {
  lastSignIn: string | null;
  /** the first-steps step they are on (null: all done) */
  nextStep: OnboardingStepKey | null;
};

const EMPTY_STATS: TeacherStats = {
  classes: 0, firstClassId: null, members: 0, lessonsOpened: 0, homeworks: 0, aiRequests: 0,
  lastActive: null, lastSeen: null, lastTeaching: null, lastLesson: null, lessonsFinished: 0, liveNow: 0, lessons7: 0, lessons30: 0,
  lastHomework: null, homeworks30: 0, hwAssigned: 0, hwSubmitted: 0, hwReviewed: 0,
  ownCourses: 0, ownLessons: 0, ownExercises: 0, classAnswers: 0, homeworkAnswers: 0,
  wordsAdded: 0, wordReviews30: 0, chatTeacher: 0, chatStudents: 0, schedules: 0,
  studentsActive7: 0, studentsNever: 0, ai30: 0, aiByKind: {}, paidSum: 0, payments: 0,
};

/** The latest of two ISO dates (either may be missing). */
function later(...dates: (string | null)[]): string | null {
  let best: string | null = null;
  for (const d of dates) if (d && (!best || new Date(d) > new Date(best))) best = d;
  return best;
}

export async function listTeachersForAdmin(): Promise<AdminTeacherRow[]> {
  const admin = createAdminClient();
  const [{ data: subs }, { data: links }, users, { data: activity }] = await Promise.all([
    admin
      .from("subscriptions")
      .select("teacher_id, plan, trial_ends_at, paid_until, promo_code, note, created_at, profile:profiles!subscriptions_teacher_id_fkey(full_name, is_admin, created_at)")
      .order("created_at", { ascending: false }),
    admin.from("teacher_students").select("teacher_id"),
    listAllUsers(),
    admin.rpc("admin_teacher_activity"),
  ]);
  const stats = new Map((activity ?? []).map((r) => [r.teacher_id, { ...EMPTY_STATS, ...(r.stats as Partial<TeacherStats>) }]));
  const lastSignIn = new Map(users.map((u) => [u.id, u.lastSignIn ?? null]));
  const studentCount = new Map<string, number>();
  for (const l of links ?? []) studentCount.set(l.teacher_id, (studentCount.get(l.teacher_id) ?? 0) + 1);
  const email = new Map(users.map((u) => [u.id, u.email ?? ""]));

  return (subs ?? []).map((s) => {
    const access = accessOf(s, s.profile?.is_admin ?? false);
    const id = s.teacher_id;
    const { firstClassId, ...st } = stats.get(id) ?? EMPTY_STATS;
    const signIn = lastSignIn.get(id) ?? null;
    const facts = {
      classes: st.classes,
      members: st.members,
      lessons: st.lessonsOpened,
      homeworks: st.homeworks,
      aiRequests: st.aiRequests,
      hasAi: aiMonthlyLimit(access) > 0,
      firstClassId,
    };
    return {
      id,
      name: s.profile?.full_name ?? "",
      email: email.get(id) ?? "",
      createdAt: s.profile?.created_at ?? s.created_at,
      plan: s.plan,
      trialEndsAt: s.trial_ends_at,
      paidUntil: s.paid_until,
      promoCode: s.promo_code,
      note: s.note,
      students: studentCount.get(id) ?? 0,
      access,
      activity: {
        ...st,
        lastSignIn: signIn,
        lastActive: later(st.lastActive, st.lastTeaching, st.lastSeen, signIn),
        // pages open on the platform; a sign-in or anything they did counts too
        // (so it's never earlier than their last work)
        lastSeen: later(st.lastSeen, signIn, st.lastTeaching, st.lastActive),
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
