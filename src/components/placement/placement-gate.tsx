"use client";

import { PartyPopper } from "lucide-react";
import { useTranslations } from "next-intl";
import type { PlacementProgress } from "@/features/placement/report";

/**
 * The student's placement test, step by step: the current part and how the test
 * goes (the counter and "Check part" are under the part) — or, when the test is
 * over, the approximate level.
 */
export function PlacementGate({ progress, partTitle, homework }: { progress: PlacementProgress; partTitle: string | null; homework: boolean }) {
  const t = useTranslations("placement.gate");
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

  return (
    <section className="flex flex-col gap-1 rounded-2xl border border-primary/30 bg-primary/5 p-4" data-testid="placement-gate">
      <h2 className="font-semibold">{partTitle ?? t("part")}</h2>
      <p className="text-sm">{t("howTo")}</p>
    </section>
  );
}
