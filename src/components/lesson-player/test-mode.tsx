"use client";

import { ArrowRight, CircleCheck, ClipboardCheck, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { answeredPartIds } from "@/features/exercises/answer-diff";
import type { CheckResult } from "@/features/exercises/checking";
import type { StudentSection } from "@/features/lessons/queries";
import type { PlacementProgress } from "@/features/placement/report";

// The placement test as the student does it: answers are not checked one task at
// a time — the student answers every question of a part, then checks the whole
// part once ("Check part"). Checked answers can't be changed. Right after the
// check the page counts again and the next part opens (when half is right).

export type TestMode = {
  /** the test's graded exercises → the ids of their questions (ids only, never the answers) */
  questions: Record<string, string[]>;
  /** where the student is in the test (counted on the server) */
  progress: PlacementProgress;
  /** after a part's check: count again on the server (opens the next part) */
  onPartChecked: () => void;
};

type Entry = { answer: unknown; locked: boolean; right: number; check: () => Promise<CheckResult | null> };

type TestContext = {
  questions: Record<string, string[]>;
  register: (id: string, entry: Entry) => void;
  unregister: (id: string) => void;
  entries: Record<string, Entry>;
};

const Ctx = createContext<TestContext | null>(null);

/** In a test: the graded exercise's question ids (null: not a test, or not a graded exercise). */
export function useTestQuestions(exerciseId: string) {
  const ctx = useContext(Ctx);
  return ctx ? { questions: ctx.questions[exerciseId] ?? null, register: ctx.register, unregister: ctx.unregister } : null;
}

/** All the questions of the exercise are answered in this answer. */
export function allAnswered(questions: string[], answer: unknown) {
  const done = new Set(answeredPartIds(answer));
  return questions.every((q) => done.has(q));
}

export function TestModeProvider({ mode, children }: { mode: TestMode | undefined; children: React.ReactNode }) {
  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const register = useCallback((id: string, entry: Entry) => setEntries((prev) => ({ ...prev, [id]: entry })), []);
  const unregister = useCallback(
    (id: string) =>
      setEntries((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      }),
    [],
  );
  const value = useMemo(
    () => (mode ? { questions: mode.questions, register, unregister, entries } : null),
    [mode, register, unregister, entries],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/**
 * Under a part of the test: how many questions are answered, "Check part" (once),
 * then the part's result and the way on — the next part, or the end of the test.
 */
export function TestPartFooter({
  mode,
  section,
  hasNext,
  onChecked,
}: {
  mode: TestMode;
  section: StudentSection;
  hasNext: boolean;
  /** the part was checked: go on to the next part once it opens */
  onChecked: () => void;
}) {
  const t = useTranslations("player.test");
  const ctx = useContext(Ctx);
  const [confirming, setConfirming] = useState(false);
  const [checking, setChecking] = useState(false);
  const ids = section.exercises.map((e) => e.id).filter((id) => mode.questions[id]);
  if (!ctx || ids.length === 0) return null;

  let total = 0;
  let answered = 0;
  let right = 0;
  let locked = true;
  for (const id of ids) {
    const questions = mode.questions[id]!;
    const entry = ctx.entries[id];
    const done = new Set(answeredPartIds(entry?.answer));
    total += questions.length;
    answered += questions.filter((q) => done.has(q)).length;
    right += entry?.right ?? 0;
    if (!entry?.locked) locked = false;
  }
  const left = total - answered;

  async function checkPart() {
    setConfirming(false);
    setChecking(true);
    const open = ids.map((id) => ctx!.entries[id]).filter((e): e is Entry => Boolean(e && !e.locked));
    const results = await Promise.all(open.map((e) => e.check()));
    setChecking(false);
    // A failed check says so itself (a toast); the part stays open to try again.
    if (results.some((r) => r === null)) return;
    onChecked();
    mode.onPartChecked();
  }

  if (!locked) {
    return (
      <section className="flex flex-col gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4" data-testid="test-part">
        <div className="flex flex-col gap-1">
          <p className="font-semibold tabular-nums">{t("answered", { done: answered, total })}</p>
          <span className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <span className="block h-full rounded-full bg-primary transition-all" style={{ width: `${total ? (answered / total) * 100 : 0}%` }} />
          </span>
          <p className="text-sm text-muted-foreground">{left > 0 ? t("left", { count: left }) : t("ready")}</p>
        </div>
        <Button size="lg" className="self-start" disabled={left > 0 || checking} onClick={() => setConfirming(true)}>
          {checking ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ClipboardCheck aria-hidden="true" />}
          {t("checkPart")}
        </Button>
        <AlertDialog open={confirming} onOpenChange={setConfirming}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t("confirmTitle")}</AlertDialogTitle>
              <AlertDialogDescription>{t("confirmText")}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
              <AlertDialogAction onClick={() => void checkPart()}>{t("checkPart")}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    );
  }

  const level = mode.progress.level ? `${mode.progress.level}${mode.progress.plus ? "+" : ""}` : null;
  return (
    <section className="flex flex-col gap-2 rounded-2xl border p-4" data-testid="test-part">
      <p className="flex items-center gap-2 font-semibold">
        <CircleCheck className="size-5 text-emerald-600" aria-hidden="true" />
        {t("checked", { right, total })}
      </p>
      {hasNext ? (
        <p className="text-sm text-muted-foreground">{t("nextOpen")}</p>
      ) : mode.progress.finished ? (
        <p className="text-sm">
          {t("finished")} {level ? t("level", { level }) : t("belowA1")}
        </p>
      ) : (
        // Checked, but the next part isn't here yet: it is being opened (or the page needs to count again).
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          {t("opening")}
          <Button variant="outline" size="sm" onClick={mode.onPartChecked}>
            <ArrowRight aria-hidden="true" />
            {t("openNext")}
          </Button>
        </div>
      )}
    </section>
  );
}
