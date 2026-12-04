import { describe, expect, it } from "vitest";
import {
  graceTrialEnd,
  trialAfterReject,
  accessOf,
  aiMonthlyLimit,
  monthStart,
  extendPaidUntil,
  hasAccess,
  normalizePromo,
  periodPrice,
  PLANS,
  PROMO_RE,
  studentLimit,
} from "@/features/billing/plans";

const now = new Date("2026-12-01T12:00:00Z");
const days = (n: number) => new Date(now.getTime() + n * 86_400_000).toISOString();

describe("prices", () => {
  it("one month is the monthly price", () => {
    expect(periodPrice("start", 1)).toBe(4990);
    expect(periodPrice("pro", 1)).toBe(8990);
    expect(periodPrice("max", 1)).toBe(13990);
  });

  it("longer periods get the discount, rounded to 10 tenge", () => {
    expect(periodPrice("start", 3)).toBe(14220); // 14 971 × 0.95 = 14 221.5
    expect(periodPrice("pro", 6)).toBe(48550); // 53 940 × 0.9 = 48 546
    expect(periodPrice("max", 12)).toBe(134300); // 167 880 × 0.8 = 134 304
  });
});

describe("access", () => {
  it("the trial gives access, 15 students and the AI assistant (like Pro, fewer requests)", () => {
    const a = accessOf({ plan: "trial", trial_ends_at: days(10), paid_until: null }, false, now);
    expect(a).toEqual({ state: "trial", endsAt: days(10), daysLeft: 10 });
    expect(studentLimit(a)).toBe(15);
    expect(aiMonthlyLimit(a)).toBe(30);
  });

  it("days left are rounded up until the very end", () => {
    const a = accessOf({ plan: "trial", trial_ends_at: days(0.1), paid_until: null }, false, now);
    expect(a.state === "trial" && a.daysLeft).toBe(1);
  });

  it("after the trial without payment, access ends", () => {
    const a = accessOf({ plan: "trial", trial_ends_at: days(-1), paid_until: null }, false, now);
    expect(a.state).toBe("expired");
    expect(hasAccess(a)).toBe(false);
    expect(studentLimit(a)).toBe(0);
    expect(aiMonthlyLimit(a)).toBe(0);
  });

  it("paid time wins over the trial, and the plan sets the limit", () => {
    const a = accessOf({ plan: "pro", trial_ends_at: days(5), paid_until: days(40) }, false, now);
    expect(a.state).toBe("active");
    expect(studentLimit(a)).toBe(15);
    expect(aiMonthlyLimit(a)).toBe(130);
  });

  it("Start has 6 students and no AI assistant; Max has 30 and more AI", () => {
    const start = accessOf({ plan: "start", trial_ends_at: days(-5), paid_until: days(10) }, false, now);
    expect(studentLimit(start)).toBe(6);
    expect(aiMonthlyLimit(start)).toBe(0);
    const max = accessOf({ plan: "max", trial_ends_at: days(-5), paid_until: days(10) }, false, now);
    expect(studentLimit(max)).toBe(30);
    expect(aiMonthlyLimit(max)).toBe(200);
  });

  it("paid time that is over falls back to the trial date", () => {
    const a = accessOf({ plan: "max", trial_ends_at: days(-60), paid_until: days(-1) }, false, now);
    expect(a.state).toBe("expired");
  });

  it("the admin always has access, without a limit", () => {
    const a = accessOf(null, true, now);
    expect(hasAccess(a)).toBe(true);
    expect(studentLimit(a)).toBe(Infinity);
  });

  it("no subscription row means no access", () => {
    expect(accessOf(null, false, now).state).toBe("expired");
  });
});

describe("AI requests", () => {
  it("cost at most ~15% of the plan at 10 ₸ a request", () => {
    for (const plan of ["pro", "max"] as const) expect(PLANS[plan].aiMonthly * 10).toBeLessThanOrEqual(PLANS[plan].monthly * 0.15);
  });

  it("are counted from the 1st of the month, Almaty time", () => {
    expect(monthStart(new Date("2026-12-15T10:00:00Z"))).toBe("2026-11-30T19:00:00.000Z");
    // 22:00 UTC on 31 Dec is already 1 January in Almaty
    expect(monthStart(new Date("2026-12-31T22:00:00Z"))).toBe("2026-12-31T19:00:00.000Z");
  });
});

describe("extending paid time", () => {
  it("adds months to paid time that hasn't ended", () => {
    expect(extendPaidUntil("2026-12-20T00:00:00.000Z", 1, now)).toBe("2027-01-20T00:00:00.000Z");
  });

  it("counts from now when paid time is over or missing", () => {
    expect(extendPaidUntil(null, 3, now)).toBe("2027-03-01T12:00:00.000Z");
    expect(extendPaidUntil("2026-01-01T00:00:00.000Z", 1, now)).toBe("2027-01-01T12:00:00.000Z");
  });
});

describe("promo codes", () => {
  it("are upper-cased and trimmed", () => {
    expect(normalizePromo("  start-2026 ")).toBe("START-2026");
  });

  it("allow only letters, digits and dashes", () => {
    expect(PROMO_RE.test("START2026")).toBe(true);
    expect(PROMO_RE.test("НОВЫЙ")).toBe(false);
    expect(PROMO_RE.test("A B")).toBe(false);
    expect(PROMO_RE.test("AB")).toBe(false);
  });
});

describe("access while a payment is checked", () => {
  const now = new Date("2026-12-10T12:00:00Z");
  const day = (d: number) => new Date(now.getTime() + d * 86_400_000).toISOString();
  const in24h = "2026-12-11T12:00:00.000Z";

  it("gives 24 hours when the trial is over", () => {
    expect(graceTrialEnd({ plan: "trial", trial_ends_at: day(-3), paid_until: null }, false, now)).toBe(in24h);
  });
  it("gives 24 hours when paid time is ending", () => {
    expect(graceTrialEnd({ plan: "pro", trial_ends_at: day(-40), paid_until: day(0.2) }, false, now)).toBe(in24h);
  });
  it("gives nothing while there is enough time left", () => {
    expect(graceTrialEnd({ plan: "trial", trial_ends_at: day(5), paid_until: null }, false, now)).toBeNull();
    expect(graceTrialEnd({ plan: "pro", trial_ends_at: day(-40), paid_until: day(3) }, false, now)).toBeNull();
  });
  it("gives nothing after a rejected payment", () => {
    expect(graceTrialEnd({ plan: "trial", trial_ends_at: day(-3), paid_until: null }, true, now)).toBeNull();
  });
  it("takes the hours back when a payment is rejected", () => {
    // the trial was over: it ends now
    expect(trialAfterReject(in24h, day(-3), now)).toBe(now.toISOString());
    // the trial still had some hours: they stay
    expect(trialAfterReject(in24h, day(0.5), now)).toBe(day(0.5));
    // the trial was extended later (e.g. a promo code): left as it is
    expect(trialAfterReject(day(-1), day(-3), now)).toBe(day(-1));
  });
});
