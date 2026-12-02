// The new teacher's first steps (the checklist on the home page). Each step is
// ticked by what the teacher has really done — nothing to mark by hand.

export type OnboardingFacts = {
  classes: number;
  /** students in the teacher's classes */
  members: number;
  /** lessons opened in the teacher's classes */
  lessons: number;
  homeworks: number;
  aiRequests: number;
  /** the plan includes the AI assistant (then trying it is a step too) */
  hasAi: boolean;
  /** where steps 2–4 happen; null until there's a class */
  firstClassId: string | null;
};

export type OnboardingStepKey = "class" | "student" | "lesson" | "homework" | "ai";
export type OnboardingStep = { key: OnboardingStepKey; done: boolean; href: string };

export function onboardingSteps(f: OnboardingFacts): OnboardingStep[] {
  const inClass = f.firstClassId ? `/classes/${f.firstClassId}` : "/classes";
  const steps: OnboardingStep[] = [
    { key: "class", done: f.classes > 0, href: "/classes" },
    { key: "student", done: f.members > 0, href: inClass },
    { key: "lesson", done: f.lessons > 0, href: inClass },
    { key: "homework", done: f.homeworks > 0, href: inClass },
  ];
  if (f.hasAi) steps.push({ key: "ai", done: f.aiRequests > 0, href: "/courses" });
  return steps;
}

/** The step to do next (the first one not done), or null when all are done. */
export function nextStep(steps: OnboardingStep[]): OnboardingStep | null {
  return steps.find((s) => !s.done) ?? null;
}
