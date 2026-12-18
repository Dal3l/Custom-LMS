"use client";

import { BookOpen, ChartColumn, CircleCheck, Hourglass, Loader2, Sparkles, Target } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";
import { ToolButton } from "@/components/classes/lesson-tools";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { ClassStudent } from "@/features/classes/queries";
import { explainPlacement, getPlacementReport, type ExplainResult, type PlacementData, type PlacementInput } from "@/features/placement/actions";
import { refKey } from "@/features/placement/report";
import type { LessonRef } from "../../../content/english-placement/topics";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * The placement test report for the teacher: the level, where to start in our
 * courses, the gaps with the lessons to take, and (on request) the AI
 * assistant's explanation. Built on the server from the student's answers.
 */
export function PlacementReport({ input }: { input: PlacementInput }) {
  const t = useTranslations("placement");
  const locale = useLocale();
  const [state, setState] = useState<{ key: string; data?: PlacementData; error?: string } | null>(null);
  const [ai, setAi] = useState<ExplainResult | null>(null);
  const [explaining, startExplain] = useTransition();
  const key = JSON.stringify(input);

  useEffect(() => {
    let alive = true;
    void getPlacementReport(input).then((r) => {
      if (!alive) return;
      setState(r.ok ? { key, data: r.data } : { key, error: r.error });
      setAi(null);
    });
    return () => {
      alive = false;
    };
    // `key` stands for the input.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!state || state.key !== key) {
    return (
      <p className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        {t("loading")}
      </p>
    );
  }
  if (!state.data) return <p className="py-6 text-sm text-muted-foreground">{state.error === "not_placement" ? t("notPlacement") : t("failed")}</p>;

  const { report, lessons, status } = state.data;
  const lessonLink = (ref: LessonRef) => {
    const l = lessons[refKey(ref)];
    if (!l) return <span>{ref.n}</span>;
    return (
      <Link href={`/library/${l.courseId}/lessons/${l.lessonId}`} className="font-medium text-primary underline-offset-2 hover:underline">
        {l.courseTitle} · {l.moduleTitle} · {l.title}
      </Link>
    );
  };

  return (
    <div className="flex flex-col gap-5" data-testid="placement-report">
      {status.finished ? (
        <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100" role="status">
          <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
          {t("status.finished")}
        </p>
      ) : (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:bg-amber-950/40 dark:text-amber-100" role="status">
          <Hourglass className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold">{t("status.unfinished")}</span>
            {status.current && (
              <span>{t("status.onPart", { part: status.current.title, done: status.current.answered, total: status.current.total })}</span>
            )}
            <span className="opacity-80">{t("status.preliminary")}</span>
          </div>
        </div>
      )}
      <section className="flex items-center gap-4 rounded-2xl border bg-primary/5 p-4" aria-label={t("level")}>
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground">
          {report.level ? `${report.level}${report.plus ? "+" : ""}` : "<A1"}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="font-semibold">{report.level ? t("levelIs", { level: `${report.level}${report.plus ? "+" : ""}` }) : t("belowA1")}</h3>
          <p className="text-sm text-muted-foreground">{report.plus ? t("plusHint") : t("firstTry")}</p>
          <p className="text-xs text-muted-foreground">{t("answered", { count: report.answered })}</p>
        </div>
      </section>

      <section className="flex flex-col gap-2" aria-label={t("parts")}>
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <ChartColumn className="size-4" aria-hidden="true" />
          {t("parts")}
        </h3>
        {report.levels.map((l) => (
          <div key={l.level} className="flex items-center gap-3 text-sm">
            <span className="w-8 font-semibold">{l.level}</span>
            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <span
                className={cn("block h-full rounded-full", l.score >= 0.6 ? "bg-emerald-500" : l.score >= 0.4 ? "bg-amber-500" : "bg-rose-500")}
                style={{ width: `${Math.round(l.score * 100)}%` }}
              />
            </span>
            <span className="w-32 text-right text-muted-foreground tabular-nums">
              {status.current?.level === l.level
                ? t("inProgress", { done: status.current.answered, total: status.current.total })
                : l.taken
                  ? t("rightOf", { right: l.right, total: l.total, percent: Math.round(l.score * 100) })
                  : t("notTaken")}
            </span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2 rounded-2xl border p-4" aria-label={t("start")}>
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Target className="size-4 text-primary" aria-hidden="true" />
          {t("start")}
        </h3>
        {report.start ? (
          <>
            <p className="text-sm">
              {t("startCourse", { level: report.start.level })}{" "}
              {report.start.lesson ? <>— {t("startFrom")} {lessonLink(report.start.lesson)}</> : t("startBeginning")}
            </p>
            {report.start.known.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <p className="text-xs text-muted-foreground">{t("known")}</p>
                <div className="flex flex-wrap gap-1.5">
                  {report.start.known.map((k) => (
                    <Badge key={k.key} variant="secondary" className="font-normal">
                      <CircleCheck className="text-emerald-600" aria-hidden="true" />
                      {k.title}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm">{t("allPassed")}</p>
        )}
      </section>

      <section className="flex flex-col gap-2" aria-label={t("gaps")}>
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="size-4" aria-hidden="true" />
          {t("gaps")}
        </h3>
        {report.gaps.length === 0 ? (
          <p className="text-sm text-muted-foreground">{report.level ? t("noGaps") : t("noGapsYet")}</p>
        ) : (
          <div className="flex flex-col gap-3">
            {/* By course: "from English A1 — only these lessons", lower levels first. */}
            {[...new Set(report.gaps.map((g) => g.level))].map((level) => (
              <div key={level} className="flex flex-col gap-2">
                <p className="text-sm font-medium">{t("gapsFrom", { level })}</p>
                <ul className="flex flex-col gap-2">
                  {report.gaps
                    .filter((g) => g.level === level)
                    .map((g) => (
                      <li key={g.key} className="flex flex-col gap-1 rounded-xl border p-3 text-sm">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-medium">{g.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {t(`skills.${g.skill}`)} · {t("rightOfShort", { right: g.right, total: g.total })}
                          </span>
                        </span>
                        <span className="flex flex-col gap-0.5 pl-1 text-xs">
                          {g.lessons.map((ref) => (
                            <span key={refKey(ref)}>→ {lessonLink(ref)}</span>
                          ))}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-2 rounded-2xl border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-900 dark:bg-violet-950/30" aria-label={t("aiTitle")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="size-4 text-violet-600" aria-hidden="true" />
            {t("aiTitle")}
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={explaining}
            onClick={() => startExplain(async () => setAi(await explainPlacement(input, locale)))}
          >
            {explaining ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
            {ai?.ok ? t("aiAgain") : t("aiButton")}
          </Button>
        </div>
        {!ai && <p className="text-xs text-muted-foreground">{t("aiHint")}</p>}
        {ai && !ai.ok && <p className="text-sm text-rose-700 dark:text-rose-300">{t(`aiErrors.${ai.error}`)}</p>}
        {ai?.ok && (
          <div className="flex flex-col gap-2 text-sm">
            <p className="whitespace-pre-line">{ai.summary}</p>
            <ol className="list-decimal space-y-1 pl-5">
              {ai.plan.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground">{t("aiLeft", { count: ai.left })}</p>
          </div>
        )}
      </section>
    </div>
  );
}

/** "Placement report" in a class lesson's tools: the report of one of the class's students. */
export function PlacementReportTool({
  classId,
  lessonId,
  students,
  viewing,
}: {
  classId: string;
  lessonId: string;
  students: ClassStudent[];
  viewing: string | null;
}) {
  const t = useTranslations("placement");
  const [open, setOpen] = useState(false);
  const [studentId, setStudentId] = useState<string | null>(null);
  const current = studentId ?? viewing ?? students[0]?.id ?? null;
  return (
    <>
      <ToolButton label={t("title")} pressed={open} onClick={() => setOpen(true)}>
        <ChartColumn aria-hidden="true" />
      </ToolButton>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t("title")}</DialogTitle>
            <DialogDescription>{t("description")}</DialogDescription>
          </DialogHeader>
          {students.length > 1 && (
            <nav className="flex gap-2 overflow-x-auto pb-1" aria-label={t("student")}>
              {students.map((s) => (
                <Button
                  key={s.id}
                  type="button"
                  size="sm"
                  variant={s.id === current ? "default" : "outline"}
                  aria-pressed={s.id === current}
                  onClick={() => setStudentId(s.id)}
                  className="shrink-0"
                >
                  {s.fullName || t("noName")}
                </Button>
              ))}
            </nav>
          )}
          {current ? (
            <PlacementReport input={{ classId, lessonId, studentId: current, homeworkId: null }} />
          ) : (
            <p className="text-sm text-muted-foreground">{t("noStudents")}</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
