import { describe, expect, it } from "vitest";
import { nextStep, onboardingSteps, type OnboardingFacts } from "@/features/onboarding/steps";

const empty: OnboardingFacts = { classes: 0, members: 0, lessons: 0, homeworks: 0, aiRequests: 0, hasAi: true, firstClassId: null };

describe("onboarding steps", () => {
  it("a new teacher starts with creating a class", () => {
    const steps = onboardingSteps(empty);
    expect(steps.map((s) => s.key)).toEqual(["class", "student", "lesson", "homework", "ai"]);
    expect(steps.every((s) => !s.done)).toBe(true);
    expect(nextStep(steps)?.key).toBe("class");
    expect(steps[1]!.href).toBe("/classes");
  });

  it("steps are ticked by what was done; links lead into the first class", () => {
    const steps = onboardingSteps({ ...empty, classes: 2, members: 1, firstClassId: "c1" });
    expect(steps.filter((s) => s.done).map((s) => s.key)).toEqual(["class", "student"]);
    expect(nextStep(steps)).toEqual({ key: "lesson", done: false, href: "/classes/c1" });
  });

  it("without the AI assistant on the plan, there's no AI step", () => {
    const steps = onboardingSteps({ ...empty, hasAi: false });
    expect(steps.map((s) => s.key)).not.toContain("ai");
  });

  it("all done → nothing next", () => {
    const steps = onboardingSteps({ classes: 1, members: 1, lessons: 1, homeworks: 1, aiRequests: 1, hasAi: true, firstClassId: "c" });
    expect(nextStep(steps)).toBeNull();
  });
});
