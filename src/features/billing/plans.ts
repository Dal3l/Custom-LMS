// Plans, prices and access rules. Pure functions: tested in tests/billing.test.ts.

export const PLAN_IDS = ["start", "pro", "max"] as const;
export type PaidPlan = (typeof PLAN_IDS)[number];
export type PlanId = "trial" | PaidPlan;

/**
 * Each plan: students a teacher can have, the price in tenge per month, and
 * AI requests per calendar month (0 = no AI assistant on this plan).
 * AI requests are kept under ~15% of the price: one costs up to ~10 ₸
 * (Gemini prices from 2027, short "thinking").
 */
export const PLANS: Record<PaidPlan, { students: number; monthly: number; aiMonthly: number }> = {
  start: { students: 6, monthly: 4990, aiMonthly: 0 },
  pro: { students: 15, monthly: 8990, aiMonthly: 130 },
  max: { students: 30, monthly: 13990, aiMonthly: 200 },
};

/** The free trial gives everything of Pro, with fewer AI requests (it brings no money). */
export const TRIAL_STUDENTS = PLANS.pro.students;
export const TRIAL_AI_MONTHLY = 30;
/** The admin's AI requests per month (enough for making courses). */
export const ADMIN_AI_MONTHLY = 500;

/** Pay for several months at once: a discount in percent. */
export const PERIODS = [
  { months: 1, discount: 0 },
  { months: 3, discount: 5 },
  { months: 6, discount: 10 },
  { months: 12, discount: 20 },
] as const;
export type PeriodMonths = (typeof PERIODS)[number]["months"];

/**
 * The Kaspi QR code of the business account (an image in /public), or null
 * until it's added: then the page shows the phone number for a transfer.
 */
export const KASPI_QR_SRC: string | null = "/payment/kaspi-qr.png";
/** The link inside that QR code: on a phone it opens Kaspi to pay (null until known). */
export const KASPI_PAY_URL: string | null = "https://qr.kaspi.kz/11247073429797065717130490606568132887939";
/** Who the payment goes to, as Kaspi shows it (so the teacher knows it's the right place). */
export const PAYEE_NAME = "ИП YOUWELEAR";

/** Where to send the money (a Kaspi transfer for now). */
export const PAYMENT_PHONE = "+7 700 304 87 55";
export const PAYMENT_WHATSAPP = "https://wa.me/77003048755";

/** The total for a period, rounded to 10 tenge. */
export function periodPrice(plan: PaidPlan, months: PeriodMonths): number {
  const period = PERIODS.find((p) => p.months === months)!;
  const total = PLANS[plan].monthly * months * (1 - period.discount / 100);
  return Math.round(total / 10) * 10;
}

export type Subscription = { plan: string; trial_ends_at: string; paid_until: string | null };

export type AccessState =
  | { state: "admin" }
  | { state: "trial"; endsAt: string; daysLeft: number }
  | { state: "active"; endsAt: string; daysLeft: number; plan: PaidPlan }
  | { state: "expired" };

const DAY = 24 * 60 * 60 * 1000;

function isPaidPlan(plan: string): plan is PaidPlan {
  return (PLAN_IDS as readonly string[]).includes(plan);
}

/**
 * A teacher's access now. Paid time wins over the trial; a teacher without a
 * subscription row (shouldn't happen) has no access. Days left are rounded up:
 * "1 day left" until the very end.
 */
export function accessOf(sub: Subscription | null, isAdmin: boolean, now: Date = new Date()): AccessState {
  if (isAdmin) return { state: "admin" };
  if (!sub) return { state: "expired" };
  const t = now.getTime();
  if (sub.paid_until && new Date(sub.paid_until).getTime() > t) {
    const end = new Date(sub.paid_until).getTime();
    return {
      state: "active",
      endsAt: sub.paid_until,
      daysLeft: Math.ceil((end - t) / DAY),
      plan: isPaidPlan(sub.plan) ? sub.plan : "start",
    };
  }
  const trialEnd = new Date(sub.trial_ends_at).getTime();
  if (trialEnd > t) return { state: "trial", endsAt: sub.trial_ends_at, daysLeft: Math.ceil((trialEnd - t) / DAY) };
  return { state: "expired" };
}

export function hasAccess(access: AccessState): boolean {
  return access.state !== "expired";
}

/** How many students the teacher may have (Infinity for the admin, 0 when expired). */
export function studentLimit(access: AccessState): number {
  switch (access.state) {
    case "admin":
      return Infinity;
    case "trial":
      return TRIAL_STUDENTS;
    case "active":
      return PLANS[access.plan].students;
    case "expired":
      return 0;
  }
}

/** AI requests per month on the teacher's plan (0: no AI assistant). */
export function aiMonthlyLimit(access: AccessState): number {
  switch (access.state) {
    case "admin":
      return ADMIN_AI_MONTHLY;
    case "trial":
      return TRIAL_AI_MONTHLY;
    case "active":
      return PLANS[access.plan].aiMonthly;
    case "expired":
      return 0;
  }
}

/**
 * The start of the current month in Almaty time (UTC+5), as an ISO date:
 * AI requests are counted from here and start again on the 1st.
 */
export function monthStart(now: Date = new Date()): string {
  const local = new Date(now.getTime() + 5 * 60 * 60 * 1000);
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - 5 * 60 * 60 * 1000).toISOString();
}

/** A new paid-until date: adds months to the current paid time, or from now if it's over. */
export function extendPaidUntil(paidUntil: string | null, months: number, now: Date = new Date()): string {
  const base = paidUntil && new Date(paidUntil) > now ? new Date(paidUntil) : new Date(now);
  const out = new Date(base);
  out.setUTCMonth(out.getUTCMonth() + months);
  return out.toISOString();
}

/** Promo codes: capital letters, digits and dashes (stored in upper case). */
export const PROMO_RE = /^[A-Z0-9-]{3,32}$/;
export function normalizePromo(code: string): string {
  return code.trim().toUpperCase();
}

/** While a payment is checked, the teacher keeps access for this long. */
export const GRACE_HOURS = 24;

/**
 * A new trial end that keeps the teacher in for GRACE_HOURS while the admin
 * checks their payment — or null when no extra time is given: they still have
 * paid time or enough trial left, or a payment of theirs was rejected before
 * (so pressing "I've paid" can't be used for free days).
 */
export function graceTrialEnd(sub: Subscription, everRejected: boolean, now: Date = new Date()): string | null {
  if (everRejected) return null;
  const until = now.getTime() + GRACE_HOURS * 60 * 60 * 1000;
  if (sub.paid_until && new Date(sub.paid_until).getTime() >= until) return null;
  if (new Date(sub.trial_ends_at).getTime() >= until) return null;
  return new Date(until).toISOString();
}

/** When a payment is rejected: the trial end before the extra hours (or now, if that's later than it). */
export function trialAfterReject(currentEnd: string, graceFrom: string, now: Date = new Date()): string {
  const restored = Math.max(new Date(graceFrom).getTime(), now.getTime());
  return new Date(Math.min(new Date(currentEnd).getTime(), restored)).toISOString();
}
