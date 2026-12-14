"use client";

import { ArrowRight, Loader2, PartyPopper } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { PlacementProgress } from "@/features/placement/report";
import { useRouter } from "@/i18n/navigation";

/**
 * The student's placement test, step by step: how much of the current part is
 * answered and "Next part" — or, when the test is over, the approximate level.
 */
export function PlacementGate({ progress, partTitle, homework }: { progress: PlacementProgress; partTitle: string | null; homework: boolean }) {
  const t = useTranslations("placement.gate");
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const level = progress.level ? `${progress.level}${progress.plus ? "+" : ""}` : null;

  if (progress.finished) {
    return (
      <section className="flex items-start gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100" data-testid="placement-gate">
        <PartyPopper className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h2 className="font-semibold">{t("finishedTitle")}</h2>
          <p>{level ? t("level", { level }) : t("belowA1")}</p>
          <p className="text-sm opacity-80">{homework ? t("finishedHomework") : t("finishedText")}</p>
        </div>
      </section>
    );
  }

  const current = progress.current!;
  const left = current.total - current.answered;
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:flex-row sm:items-center" data-testid="placement-gate">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="font-semibold">{partTitle ?? t("part")}</h2>
        <p className="text-sm">{t("answered", { done: current.answered, total: current.total })}</p>
        <p className="text-xs text-muted-foreground">{left > 0 ? t("answerAll", { count: left }) : t("ready")}</p>
      </div>
      <Button
        type="button"
        disabled={pending}
        className="shrink-0"
        // Answers are saved a moment after the last click: wait, then count again on the server.
        onClick={() => startTransition(() => new Promise<void>((done) => setTimeout(() => {
          router.refresh();
          done();
        }, 1500)))}
      >
        {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        {t("next")}
      </Button>
    </section>
  );
}
