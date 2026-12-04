"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { extendPaidUntil, graceTrialEnd, periodPrice, PERIODS, PLAN_IDS, trialAfterReject, type PeriodMonths } from "./plans";

// Paying by the Kaspi QR: the teacher says "I've paid" with the plan and period
// they chose; the admin finds the payment in Kaspi Pay and confirms or rejects
// it. Every action checks the signed-in user first; the secret key comes after.

export type PaymentResult = { ok: true } | { ok: false; error: "forbidden" | "invalid" | "pending" | "generic" };

const requestSchema = z.object({
  plan: z.enum(PLAN_IDS),
  months: z.number().refine((m): m is PeriodMonths => PERIODS.some((p) => p.months === m)),
  payerName: z.string().trim().min(1).max(100),
});

/** The teacher's "I've paid". The amount is worked out here, not taken from the page. */
export async function requestPayment(input: { plan: string; months: number; payerName: string }): Promise<PaymentResult> {
  const profile = await getProfile();
  if (profile?.role !== "teacher") return { ok: false, error: "forbidden" };
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const { plan, months, payerName } = parsed.data;

  const admin = createAdminClient();
  const [{ data: sub }, { count: rejected }] = await Promise.all([
    admin.from("subscriptions").select("plan, trial_ends_at, paid_until").eq("teacher_id", profile.id).maybeSingle(),
    admin.from("payment_requests").select("id", { count: "exact", head: true }).eq("teacher_id", profile.id).eq("status", "rejected"),
  ]);
  if (!sub) return { ok: false, error: "forbidden" };

  // 24 hours of access while the payment is checked (not after a rejected one).
  const grace = graceTrialEnd(sub, (rejected ?? 0) > 0);
  const { error } = await admin.from("payment_requests").insert({
    teacher_id: profile.id,
    plan,
    months: months as PeriodMonths,
    amount: periodPrice(plan, months as PeriodMonths),
    payer_name: payerName,
    grace_from: grace ? sub.trial_ends_at : null,
  });
  // the unique index: a request is already waiting
  if (error) return { ok: false, error: error.code === "23505" ? "pending" : "generic" };
  if (grace) await admin.from("subscriptions").update({ trial_ends_at: grace }).eq("teacher_id", profile.id);

  revalidatePath("/[locale]", "layout");
  return { ok: true };
}

/** The teacher takes back a request sent by mistake (the extra hours go too). */
export async function cancelPaymentRequest(id: string): Promise<PaymentResult> {
  const profile = await getProfile();
  if (profile?.role !== "teacher") return { ok: false, error: "forbidden" };
  if (!z.uuid().safeParse(id).success) return { ok: false, error: "invalid" };
  const admin = createAdminClient();
  const { data: req } = await admin
    .from("payment_requests")
    .delete()
    .eq("id", id)
    .eq("teacher_id", profile.id)
    .eq("status", "pending")
    .select("grace_from")
    .maybeSingle();
  if (!req) return { ok: false, error: "invalid" };
  await takeGraceBack(profile.id, req.grace_from);
  revalidatePath("/[locale]", "layout");
  return { ok: true };
}

async function takeGraceBack(teacherId: string, graceFrom: string | null) {
  if (!graceFrom) return;
  const admin = createAdminClient();
  const { data: sub } = await admin.from("subscriptions").select("trial_ends_at").eq("teacher_id", teacherId).maybeSingle();
  if (!sub) return;
  await admin.from("subscriptions").update({ trial_ends_at: trialAfterReject(sub.trial_ends_at, graceFrom) }).eq("teacher_id", teacherId);
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

async function isAdmin() {
  return (await getProfile())?.is_admin === true;
}

/**
 * The admin found the payment: the request is marked confirmed (only once,
 * even if pressed twice) and the plan is turned on for the months paid.
 */
export async function adminConfirmPayment(id: string): Promise<PaymentResult> {
  if (!(await isAdmin())) return { ok: false, error: "forbidden" };
  if (!z.uuid().safeParse(id).success) return { ok: false, error: "invalid" };
  const admin = createAdminClient();
  const { data: req } = await admin
    .from("payment_requests")
    .update({ status: "confirmed", decided_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending")
    .select("teacher_id, plan, months, amount, payer_name")
    .maybeSingle();
  if (!req) return { ok: false, error: "invalid" };

  const { data: sub } = await admin.from("subscriptions").select("paid_until, note").eq("teacher_id", req.teacher_id).maybeSingle();
  if (!sub) return { ok: false, error: "generic" };
  const line = `${new Date().toISOString().slice(0, 10)}: Kaspi QR ${req.amount} ₸, ${req.plan} × ${req.months}, ${req.payer_name}`;
  const { error } = await admin
    .from("subscriptions")
    .update({
      plan: req.plan,
      paid_until: extendPaidUntil(sub.paid_until, req.months),
      note: `${line}\n${sub.note}`.slice(0, 500),
    })
    .eq("teacher_id", req.teacher_id);
  if (error) {
    // put the request back, so it can be confirmed again
    await admin.from("payment_requests").update({ status: "pending", decided_at: null }).eq("id", id);
    return { ok: false, error: "generic" };
  }
  revalidatePath("/[locale]", "layout");
  return { ok: true };
}

/** The payment wasn't found: the request is rejected and the extra hours end. */
export async function adminRejectPayment(id: string): Promise<PaymentResult> {
  if (!(await isAdmin())) return { ok: false, error: "forbidden" };
  if (!z.uuid().safeParse(id).success) return { ok: false, error: "invalid" };
  const admin = createAdminClient();
  const { data: req } = await admin
    .from("payment_requests")
    .update({ status: "rejected", decided_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending")
    .select("teacher_id, grace_from")
    .maybeSingle();
  if (!req) return { ok: false, error: "invalid" };
  await takeGraceBack(req.teacher_id, req.grace_from);
  revalidatePath("/[locale]", "layout");
  return { ok: true };
}
