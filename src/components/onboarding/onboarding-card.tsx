"use client";

import { Check, MoreHorizontal, Rocket } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import { SupportDialog } from "@/components/support/support-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { nextStep, type OnboardingStep } from "@/features/onboarding/steps";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

// "Hidden" is remembered in this browser only — a small convenience, the
// checklist also disappears by itself once every step is done.
const key = (userId: string) => `onboarding-hidden:${userId}`;
function readHidden(userId: string): boolean {
  try {
    return window.localStorage.getItem(key(userId)) === "1";
  } catch {
    return false;
  }
}
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

/** The new teacher's first steps, ticked by what they have done. */
export function OnboardingCard({ steps, userId }: { steps: OnboardingStep[]; userId: string }) {
  const t = useTranslations("firstSteps");
  const [hiddenNow, setHiddenNow] = useState(false);
  // On the server (and before hydration) nothing is shown, so the page never flickers.
  const hidden = useSyncExternalStore(subscribe, () => readHidden(userId), () => true);
  const [support, setSupport] = useState(false);
  const next = nextStep(steps);
  if (!next || hidden || hiddenNow) return null;
  const done = steps.filter((s) => s.done).length;

  function hide() {
    try {
      window.localStorage.setItem(key(userId), "1");
    } catch {
      // not remembered: hidden until the page is reloaded
    }
    setHiddenNow(true);
  }

  return (
    <Card className="rounded-2xl border-primary/30">
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Rocket className="size-5" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 className="font-semibold">{t("title")}</h2>
            <p className="text-sm text-muted-foreground">{t("progress", { done, total: steps.length })}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8 shrink-0" aria-label={t("more")}>
                <MoreHorizontal aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={hide}>{t("hide")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(done / steps.length) * 100}%` }} />
        </div>

        <ol className="flex flex-col gap-2">
          {steps.map((s, i) => {
            const current = s.key === next.key;
            return (
              <li
                key={s.key}
                className={cn("flex gap-3 rounded-xl p-2", current && "bg-accent")}
                aria-current={current ? "step" : undefined}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    s.done ? "bg-primary text-primary-foreground" : current ? "border-2 border-primary text-primary" : "border text-muted-foreground",
                  )}
                >
                  {s.done ? <Check className="size-4" aria-label={t("doneLabel")} /> : i + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className={cn("pt-0.5 font-medium", s.done && "text-muted-foreground line-through")}>{t(`steps.${s.key}.title`)}</p>
                  {current && (
                    <>
                      <p className="text-sm text-muted-foreground">{t(`steps.${s.key}.text`)}</p>
                      <Button asChild size="sm" className="w-fit">
                        <Link href={s.href}>{t(`steps.${s.key}.action`)}</Link>
                      </Button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="text-sm text-muted-foreground">
          {t("stuck")}{" "}
          <button type="button" className="font-medium text-primary underline-offset-4 hover:underline" onClick={() => setSupport(true)}>
            {t("writeUs")}
          </button>
        </p>
        <SupportDialog open={support} onOpenChange={setSupport} />
      </CardContent>
    </Card>
  );
}
