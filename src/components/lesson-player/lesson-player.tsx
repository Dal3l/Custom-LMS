"use client";

import { ArrowLeft, ArrowRight, Check, CircleCheck, CloudOff, EyeOff, LayoutGrid, Loader2, StickyNote } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { Attachment } from "@/features/exercises/attachment";
import { AttachmentViewer } from "@/features/exercises/attachment-ui";
import { changedParts, hasAnyAnswer, withoutVerdicts } from "@/features/exercises/answer-diff";
import { AnswerPlaceContext } from "@/features/exercises/answer-context";
import { checkMode, exerciseMeta, isAutoChecked } from "@/features/exercises/catalog";
import type { CheckResult } from "@/features/exercises/checking";
import { EXERCISE_UI } from "@/features/exercises/client";
import { LessonLanguageProvider } from "@/features/exercises/lesson-language";
import { requestSaveAnswer } from "@/features/lessons/answer-client";
import type { SavedAnswer } from "@/features/lessons/answers-shared";
import type { Solution } from "@/features/lessons/grade";
import { requestCheck } from "@/features/lessons/check-client";
import { SaveQueue } from "@/features/lessons/save-queue";
import type { StudentExercise, StudentSection } from "@/features/lessons/queries";
import { exerciseNumbers } from "@/features/lessons/sections";
import { cn } from "@/lib/utils";
import { describeTries } from "@/features/exercises/describe-part";
import { PartTriesContext } from "@/features/exercises/part-tries";
import { InkLayer } from "./ink-layer";
import { allAnswered, TestModeProvider, TestPartFooter, useTestQuestions, type TestMode } from "./test-mode";

/**
 * A lesson as the student sees it: one section at a time, answers checked on the
 * server right away (right parts turn green, wrong ones red; the student may try again).
 */
export function LessonPlayer({
  language,
  sections,
  initialSectionId,
  resetSignal = 0,
  completedSectionIds,
  sectionFooter,
  classAnswers,
  review,
  focus,
  onSectionChange,
  exerciseMenu,
  solutions,
  hints,
  pointer,
  resets,
  stickyTop,
  tools,
  extraGroup,
  notes,
  saveQueue,
  test,
}: {
  /** the language the course teaches */
  language: string;
  sections: StudentSection[];
  initialSectionId?: string | null;
  /** Change it to clear all answers. */
  resetSignal?: number;
  /** Sections the teacher finished in class: shown with a check mark. */
  completedSectionIds?: readonly string[];
  /** Extra controls under a section (the teacher's "Finish section" in class). */
  sectionFooter?: (section: StudentSection, isLast: boolean) => React.ReactNode;
  /** A student in a class lesson: answers are saved (and restored from `saved`). */
  classAnswers?: { classId: string; userId: string; saved: Record<string, SavedAnswer>; homeworkId?: string };
  /** The teacher looks at a student's answers (read-only, updated live). */
  review?: Record<string, SavedAnswer>;
  /** "Show to students": open this section and scroll to this exercise (a new nonce repeats it). */
  focus?: { sectionId: string; exerciseId: string; nonce: number } | null;
  /** Called when the open section changes (shared with the teacher). */
  onSectionChange?: (sectionId: string) => void;
  /** Extra "…" menu on each exercise (the teacher's "Show to students"). */
  exerciseMenu?: (exercise: StudentExercise, sectionId: string) => React.ReactNode;
  /** Right answers the teacher revealed, by exercise. */
  solutions?: Record<string, Solution>;
  /** TEACHER ONLY: right answers shown as quiet hints in the exercises, by exercise. */
  hints?: Record<string, unknown>;
  /** The teacher's pointer (students' view). */
  pointer?: { exerciseId: string; x: number; y: number } | null;
  /** "Reset answers": a new number for an exercise clears it (and drops its waiting save). */
  resets?: Record<string, number>;
  /** Shown above the sections, staying at the top too (the teacher's students bar). */
  stickyTop?: React.ReactNode;
  /** Lesson tools (pointer, board, timer…): a column on the left on wide screens. */
  tools?: React.ReactNode;
  /**
   * A second group of sections under the lesson's (the teacher's view of the
   * lesson's homework). Students' class answers don't apply there.
   */
  extraGroup?: { label: string; sections: StudentSection[] };
  /** Something shown under an exercise: the teacher's comment, tries… (by exercise id) */
  notes?: Record<string, React.ReactNode>;
  /** The autosave queue, when the page must wait for it (e.g. before handing homework in). */
  saveQueue?: SaveQueue;
  /** The placement test: each part is checked once, as a whole, and then can't be changed. */
  test?: TestMode;
}) {
  const t = useTranslations("player");
  const [queue] = useState(() => saveQueue ?? new SaveQueue());
  const answerPlace = useMemo(
    () => (classAnswers ? { classId: classAnswers.classId, userId: classAnswers.userId } : null),
    [classAnswers],
  );

  // Leaving the page or hiding the app: send what is still waiting.
  useEffect(() => {
    if (!classAnswers) return;
    const flush = () => {
      if (document.visibilityState === "hidden") void queue.flushAll();
    };
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("pagehide", flush);
    };
  }, [classAnswers, queue]);
  const extra = extraGroup?.sections ?? [];
  const [activeId, setActiveId] = useState(
    [...sections, ...extra].find((s) => s.id === initialSectionId)?.id ?? sections[0]?.id ?? extra[0]?.id ?? null,
  );
  // The open section is in the lesson or in the second group; "next" stays in its group.
  const inExtra = extra.some((s) => s.id === activeId);
  const group = inExtra ? extra : sections;
  const index = group.findIndex((s) => s.id === activeId);
  const active = index >= 0 ? group[index]! : null;
  const next = index >= 0 ? group[index + 1] : undefined;
  const previous = index > 0 ? group[index - 1] : undefined;

  // The test: after a part's check the page counts again; when the next part
  // comes, it opens by itself (and the page goes up to its start).
  const [advanceFrom, setAdvanceFrom] = useState<string | null>(null);
  const [jumped, setJumped] = useState(0);
  const sectionIds = sections.map((s) => s.id).join();
  const [seenSections, setSeenSections] = useState(sectionIds);
  if (sectionIds !== seenSections) {
    setSeenSections(sectionIds);
    const from = sections.findIndex((s) => s.id === advanceFrom);
    const after = from >= 0 ? sections[from + 1] : undefined;
    if (after) {
      setAdvanceFrom(null);
      setActiveId(after.id);
      setJumped((n) => n + 1);
    }
  }
  useEffect(() => {
    if (jumped) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [jumped]);

  // A reset exercise must not save its old answer after all.
  const resetKey = JSON.stringify(resets ?? {});
  useEffect(() => {
    for (const id of Object.keys(resets ?? {})) queue.drop(id);
    // resetKey stands for resets.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, queue]);

  // Report the open section (also the first one).
  useEffect(() => {
    if (activeId) onSectionChange?.(activeId);
  }, [activeId, onSectionChange]);

  // "Show to students": switch section, then scroll to the exercise and flash it.
  const [pendingFocus, setPendingFocus] = useState<string | null>(null);
  const [lastFocus, setLastFocus] = useState<number | null>(null);
  if (focus && focus.nonce !== lastFocus && [...sections, ...extra].some((s) => s.id === focus.sectionId)) {
    setLastFocus(focus.nonce);
    setActiveId(focus.sectionId);
    setPendingFocus(focus.exerciseId);
  }
  useEffect(() => {
    if (!pendingFocus) return;
    const el = document.getElementById(`exercise-${pendingFocus}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.dataset.flash = "true";
    const timer = setTimeout(() => {
      delete el.dataset.flash;
      setPendingFocus(null);
    }, 2500);
    return () => clearTimeout(timer);
  }, [pendingFocus, activeId]);

  function select(id: string) {
    setActiveId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("section", id);
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!active) {
    return <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">{t("emptyLesson")}</p>;
  }

  return (
    <LessonLanguageProvider value={language}>
    <TestModeProvider mode={classAnswers ? test : undefined}>
    <AnswerPlaceContext.Provider value={answerPlace}>
    {/* Wide screens: tools on the left, sections on the right, both always in view. */}
    <div className="xl:grid xl:grid-cols-[3.5rem_minmax(0,1fr)_17rem] xl:items-start xl:gap-7">
      {/* The tools: one white column (wide screens); its place stays even without tools. */}
      <aside
        className="hidden empty:invisible xl:sticky xl:top-20 xl:flex xl:flex-col xl:items-center xl:gap-1.5 xl:rounded-[20px] xl:bg-card xl:p-2 xl:shadow-[0_2px_10px_rgba(27,31,59,0.06)]"
        aria-label={t("toolsLabel")}
        data-tour="lesson-tools"
      >
        {tools}
      </aside>
    <div className="flex min-w-0 flex-col gap-4">
      {classAnswers && <AnswersStatus queue={queue} />}
      {/* Narrower screens: the same things in one strip that stays at the top. */}
      <div
        data-sticky-lesson
        className={cn(
          "sticky top-14 z-[9] -mx-4 flex flex-col gap-2 border-b bg-background/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 xl:mx-0 xl:rounded-2xl xl:border xl:px-2",
          !stickyTop && "xl:hidden",
        )}
      >
        {stickyTop}
        <div className="flex items-center gap-2 xl:hidden">
          {tools && <ToolsMenu label={t("tools")}>{tools}</ToolsMenu>}
          <nav aria-label={t("sections")} className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
            {sections.map((s, i) => (
              <Button
                key={s.id}
                size="sm"
                variant={s.id === activeId ? "default" : "secondary"}
                className="shrink-0 rounded-full"
                aria-current={s.id === activeId ? "true" : undefined}
                onClick={() => select(s.id)}
              >
                {completedSectionIds?.includes(s.id) && <Check aria-label={t("sectionDone")} />}
                {i + 1}. {s.title}
              </Button>
            ))}
            {extraGroup && extra.length > 0 && (
              <>
                <span className="shrink-0 self-center text-xs font-medium text-muted-foreground">{extraGroup.label}:</span>
                {extra.map((s, i) => (
                  <Button
                    key={s.id}
                    size="sm"
                    variant={s.id === activeId ? "default" : "outline"}
                    className="shrink-0 rounded-full"
                    aria-current={s.id === activeId ? "true" : undefined}
                    onClick={() => select(s.id)}
                  >
                    {i + 1}. {s.title}
                  </Button>
                ))}
              </>
            )}
          </nav>
        </div>
      </div>

      {/* The lesson's sheet: the section's title, then its tasks divided by lines. */}
      <div
        data-lesson-sheet
        className="-mx-4 bg-card px-4 pt-6 pb-6 sm:mx-0 sm:rounded-[28px] sm:px-8 sm:pt-9 sm:shadow-[0_4px_24px_rgba(27,31,59,0.07)] sm:ring-1 sm:ring-border/50 lg:px-12"
      >
        <div className="flex flex-col gap-1.5 border-b pb-6">
          <span className="text-xs font-black tracking-[0.08em] text-primary uppercase">
            {inExtra && extraGroup ? `${extraGroup.label} · ` : ""}
            {t("sectionNumber", { n: index + 1 })}
          </span>
          <h2 className="text-[26px] leading-tight font-black sm:text-[34px]">{active.title}</h2>
        </div>

        {active.exercises.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed p-6 text-center text-muted-foreground">{t("emptySection")}</p>
        ) : (
          <ol className="flex flex-col divide-y text-[17px] sm:text-lg">
            {active.exercises.map((exercise, i) => (
              <PlayerExercise
                // Remounting clears typed answers when the teacher presses "Reset".
                key={`${exercise.id}:${resetSignal}:${resets?.[exercise.id] ?? 0}`}
                exercise={exercise}
                number={exerciseNumbers(index, active.exercises)[i] ?? ""}
                review={review && !inExtra ? { saved: review[exercise.id] } : undefined}
                menu={exerciseMenu?.(exercise, active.id)}
                solution={solutions?.[exercise.id]}
                hint={hints?.[exercise.id]}
                pointer={pointer?.exerciseId === exercise.id ? pointer : null}
                note={notes?.[exercise.id]}
                persist={
                  classAnswers && !inExtra
                    ? { classId: classAnswers.classId, homeworkId: classAnswers.homeworkId, saved: classAnswers.saved[exercise.id], queue }
                    : undefined
                }
              />
            ))}
          </ol>
        )}

        {test && classAnswers && !inExtra && (
          <div className="pt-2">
            <TestPartFooter mode={test} section={active} hasNext={Boolean(next)} onChecked={() => setAdvanceFrom(active.id)} />
          </div>
        )}

        {(next || previous || sectionFooter) && (
          <div className="mt-6 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {previous && (
                <Button variant="outline" size="lg" className="h-12 max-w-full rounded-2xl px-5" onClick={() => select(previous.id)}>
                  <ArrowLeft aria-hidden="true" />
                  <span className="truncate">{t("previous", { title: previous.title })}</span>
                </Button>
              )}
              {sectionFooter?.(active, !next)}
            </div>
            {next && (
              <Button size="lg" className="h-12 max-w-full rounded-2xl px-6 shadow-md shadow-primary/25" onClick={() => select(next.id)}>
                <span className="truncate">{t("next", { title: next.title })}</span>
                <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
      <aside className="hidden xl:sticky xl:top-20 xl:block" data-lesson-sections>
        <nav aria-label={t("sections")} className="flex flex-col gap-0.5 rounded-3xl bg-card p-4 shadow-[0_2px_10px_rgba(27,31,59,0.06)]">
          <p className="px-2 text-xs font-black tracking-[0.06em] text-muted-foreground uppercase">{t("sections")}</p>
          {completedSectionIds && (
            <div className="mb-2 flex flex-col gap-1.5 px-2 pt-1">
              <p className="text-xs font-semibold text-muted-foreground">
                {t("sectionsDone", { done: sections.filter((s) => completedSectionIds.includes(s.id)).length, total: sections.length })}
              </p>
              <span className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-emerald-500"
                  style={{ width: `${(sections.filter((s) => completedSectionIds.includes(s.id)).length / Math.max(sections.length, 1)) * 100}%` }}
                />
              </span>
            </div>
          )}
          {sections.map((s, i) => {
            const isDone = completedSectionIds?.includes(s.id);
            const isActive = s.id === activeId;
            return (
              <button
                key={s.id}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => select(s.id)}
                className={cn(
                  "flex items-start gap-2.5 rounded-xl px-2 py-2 text-left text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent",
                  isActive && "bg-primary/10 text-primary hover:bg-primary/15",
                )}
              >
                <span
                  className={cn(
                    "mt-px grid size-5 shrink-0 place-items-center rounded-full border-2 border-border bg-background",
                    isDone && "border-emerald-500 bg-emerald-500 text-white",
                    isActive && !isDone && "border-primary shadow-[inset_0_0_0_3px_var(--background)] bg-primary",
                  )}
                >
                  {isDone && <Check className="size-3 stroke-[3]" aria-label={t("sectionDone")} />}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  {i + 1}. {s.title}
                </span>
              </button>
            );
          })}
        </nav>
        {extraGroup && (
          <nav aria-label={extraGroup.label} className="mt-3 flex flex-col gap-0.5 rounded-3xl border border-dashed bg-card p-4">
            <p className="px-2 pb-1 text-xs font-black tracking-[0.06em] text-muted-foreground uppercase">{extraGroup.label}</p>
            {extra.length === 0 && <p className="px-2 pb-1 text-sm text-muted-foreground">{t("noExtraSections")}</p>}
            {extra.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-current={s.id === activeId ? "true" : undefined}
                onClick={() => select(s.id)}
                className={cn(
                  "flex items-start gap-2 rounded-xl px-2 py-2 text-left text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent",
                  s.id === activeId && "bg-primary/10 text-primary hover:bg-primary/15",
                )}
              >
                <span className="tabular-nums opacity-70">{i + 1}.</span>
                <span className="min-w-0 flex-1 break-words">{s.title}</span>
              </button>
            ))}
          </nav>
        )}
      </aside>
    </div>
    </AnswerPlaceContext.Provider>
    </TestModeProvider>
    </LessonLanguageProvider>
  );
}

/** Something written or recorded (teacher-checked types). */
function hasManualAnswer(answer: unknown): boolean {
  if (!answer || typeof answer !== "object") return false;
  const a = answer as { text?: unknown; file?: unknown };
  return (typeof a.text === "string" && a.text.trim() !== "") || Boolean(a.file);
}

/** "Answers saved ✓" / "Saving…" / "Not saved: no connection" for a student in a class lesson. */
function AnswersStatus({ queue }: { queue: SaveQueue }) {
  const t = useTranslations("player");
  const status = useSyncExternalStore(queue.subscribe, queue.getStatus, () => "saved" as const);
  const map = {
    saved: { Icon: CircleCheck, text: t("answersSaved"), cls: "text-muted-foreground" },
    saving: { Icon: Loader2, text: t("answersSaving"), cls: "text-muted-foreground [&_svg]:animate-spin" },
    error: { Icon: CloudOff, text: t("answersError"), cls: "text-destructive" },
  } as const;
  const { Icon, text, cls } = map[status];
  return (
    <p className={cn("flex items-center gap-1.5 text-sm", cls)} role="status" aria-live="polite">
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );
}

type Persist = { classId: string; homeworkId?: string; saved: SavedAnswer | undefined; queue: SaveQueue };

/** Restores a saved answer; parts changed since the last check lose their old verdict. */
function restored(saved: SavedAnswer | undefined) {
  if (!saved) return { answer: null, checkedAnswer: undefined, result: null };
  const result = saved.result ? withoutVerdicts(saved.result, changedParts(saved.checkedAnswer, saved.answer)) : null;
  return { answer: saved.answer, checkedAnswer: saved.checkedAnswer, result };
}

function PlayerExercise({
  exercise,
  number,
  persist,
  review,
  menu,
  solution,
  pointer,
  note,
  hint,
}: {
  exercise: StudentExercise;
  number: string;
  persist?: Persist;
  /** read-only: a student's saved answer, shown to the teacher */
  review?: { saved: SavedAnswer | undefined };
  menu?: React.ReactNode;
  solution?: Solution;
  pointer?: { x: number; y: number } | null;
  note?: React.ReactNode;
  hint?: unknown;
}) {
  if (exercise.type === "note") return <NoteCard exercise={exercise} menu={menu} />;
  const extra = (
    <>
      {solution && <SolutionBlock exercise={exercise} solution={solution} />}
      {note}
      {pointer && <PointerDot x={pointer.x} y={pointer.y} />}
      {/* The teacher's drawing (a class lesson only). */}
      <InkLayer exerciseId={exercise.id} />
    </>
  );
  if (review) return <ReviewExercise exercise={exercise} number={number} saved={review.saved} menu={menu} extra={extra} hint={hint} />;
  return <AnswerExercise exercise={exercise} number={number} persist={persist} menu={menu} extra={extra} hint={hint} />;
}

/**
 * A note beside the exercises (no number, nothing to answer). Students get it
 * only while it is shown; the teacher always sees it, marked when students don't.
 */
function NoteCard({ exercise, menu }: { exercise: StudentExercise; menu?: React.ReactNode }) {
  const t = useTranslations("player");
  const meta = EXERCISE_UI.note;
  const content = exercise.content as { shown?: boolean; doc?: unknown };
  if (!content.doc || !meta) return null;
  const hidden = content.shown === false;
  return (
    <li className="group list-none py-5" id={`exercise-${exercise.id}`}>
      <section
        className={cn(
          "relative flex flex-col gap-2 rounded-2xl border p-4 transition-shadow group-data-[flash=true]:ring-4 group-data-[flash=true]:ring-primary/50",
          hidden ? "border-dashed border-amber-300 bg-amber-50/40" : "border-amber-300 bg-amber-50",
        )}
        aria-label={exercise.title || t("note")}
      >
        <div className="flex items-center gap-2">
          <StickyNote className="size-4 shrink-0 text-amber-700" aria-hidden="true" />
          <h3 className="flex-1 text-sm font-medium text-amber-900">{exercise.title || t("note")}</h3>
          {hidden && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <EyeOff className="size-3.5" aria-hidden="true" />
              {t("noteHidden")}
            </span>
          )}
          {menu}
        </div>
        <meta.Viewer content={exercise.content} />
        <InkLayer exerciseId={exercise.id} />
      </section>
    </li>
  );
}

/** "Right answers", revealed by the teacher: the exercise filled in correctly. */
function SolutionBlock({ exercise, solution }: { exercise: StudentExercise; solution: Solution }) {
  const t = useTranslations("player");
  const meta = exerciseMeta(exercise.type);
  const ui = meta ? EXERCISE_UI[meta.id] : undefined;
  if (!ui) return null;
  return (
    <section className="flex flex-col gap-2 rounded-xl border border-emerald-300 bg-emerald-50/60 p-3" aria-label={t("rightAnswers")}>
      <h3 className="flex items-center gap-1.5 text-sm font-medium text-emerald-800">
        <CircleCheck className="size-4" aria-hidden="true" />
        {t("rightAnswers")}
      </h3>
      <div className="pointer-events-none">
        <ui.Viewer content={exercise.content} answer={solution.answer} result={solution.result} />
      </div>
    </section>
  );
}

/** The teacher's pointer, on top of the exercise. */
function PointerDot({ x, y }: { x: number; y: number }) {
  const t = useTranslations("player");
  return (
    <span
      className="pointer-events-none absolute z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/80 ring-4 ring-rose-300/60 transition-[left,top] duration-75"
      style={{ left: `${Math.min(Math.max(x, 0), 1) * 100}%`, top: `${Math.min(Math.max(y, 0), 1) * 100}%` }}
      role="img"
      aria-label={t("teacherPointer")}
    />
  );
}

/**
 * A student's answer as the teacher sees it, refreshed whenever it changes.
 * The teacher can also do the task themselves right here (to show or try it):
 * that stays on the teacher's screen and never changes the student's answer.
 */
function ReviewExercise({
  exercise,
  number,
  saved,
  menu,
  extra,
  hint,
}: {
  exercise: StudentExercise;
  number: string;
  saved: SavedAnswer | undefined;
  menu?: React.ReactNode;
  extra?: React.ReactNode;
  hint?: unknown;
}) {
  const t = useTranslations("player");
  const meta = exerciseMeta(exercise.type);
  const ui = meta ? EXERCISE_UI[meta.id] : undefined;
  const mode = checkMode(exercise.type);
  const restoredAnswer = restored(saved);
  // The teacher's own try: its answer, its check, and the viewer key it started from.
  const [draft, setDraft] = useState<{ answer: unknown; result: CheckResult | null; key: string } | null>(null);
  const [checking, setChecking] = useState(false);
  // Bumped when the teacher goes back to the student's answer: the viewer starts over.
  const [resets, setResets] = useState(0);
  const viewerKey = `${JSON.stringify(restoredAnswer.answer)}#${resets}`;
  const answer = draft ? draft.answer : restoredAnswer.answer;
  const result = draft ? draft.result : restoredAnswer.result;
  const studentResult = restoredAnswer.result;
  const verdicts = studentResult ? Object.values(studentResult.parts) : [];
  const right = verdicts.filter((v) => v === true).length - (studentResult?.revealedParts?.length ?? 0);
  const content = exercise.content as Record<string, unknown>;
  const canTry = isAutoChecked(exercise.type);
  // The student's wrong tries per part: marks to the left of each part (not while the teacher tries it).
  const t2 = useTranslations("player.tries");
  const studentTries = useMemo(
    () =>
      Object.fromEntries(
        describeTries(exercise.type, exercise.content, saved?.answer, { yes: t2("yes"), no: t2("no") }).map((r) => [
          r.part,
          { tries: r.tries, revealed: r.revealed },
        ]),
      ),
    [exercise.type, exercise.content, saved?.answer, t2],
  );

  function onTry(next: unknown) {
    // The viewer keeps its key: it isn't rebuilt while the teacher types.
    setDraft((d) => ({ answer: next, result: null, key: d?.key ?? viewerKey }));
  }
  async function checkTry() {
    if (!draft) return;
    setChecking(true);
    const r = await requestCheck(exercise.id, draft.answer);
    setChecking(false);
    if (!r.ok) return void toast.error(t("checkFailed"));
    setDraft((d) => (d ? { ...d, result: r.result } : d));
  }

  return (
    <li className="group list-none" id={`exercise-${exercise.id}`}>
      <div className={TASK_SHELL}>
        <div className="flex items-start gap-3">
          <TaskNumber number={number} />
          {/* The task's instruction: big and bold, so it stands out from the text of the task. */}
          {exercise.title && <p className="min-w-0 flex-1 pt-1 text-xl leading-snug font-extrabold break-words sm:text-2xl">{exercise.title}</p>}
          {mode && (
            <span className={cn("ml-auto shrink-0 pt-2 text-sm font-semibold tabular-nums", studentResult?.correct ? "text-emerald-700" : "text-muted-foreground")}>
              {!saved
                ? t("noAnswerYet")
                : mode === "manual"
                  ? t("awaitingTeacher")
                  : studentResult
                    ? t("score", { right, total: verdicts.length })
                    : t("notChecked")}
            </span>
          )}
          {menu}
        </div>
        {meta?.group !== "material" && <AttachmentViewer value={content.attachment as Attachment | null | undefined} />}
        {ui && (
          <PartTriesContext.Provider value={draft ? null : studentTries}>
            <ui.Viewer
              // Viewers keep their own copy of the answer: remount when the student's changes.
              key={draft ? draft.key : viewerKey}
              exerciseId={exercise.id}
              content={exercise.content}
              answer={answer}
              result={result}
              hint={hint}
              onAnswer={canTry ? (next) => onTry(next) : undefined}
            />
          </PartTriesContext.Provider>
        )}
        {draft && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-2 text-sm" role="status">
            <span className="flex-1 text-muted-foreground">{t("teacherTry.note")}</span>
            <Button size="sm" onClick={() => void checkTry()} disabled={checking}>
              {checking ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Check aria-hidden="true" />}
              {t("check")}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setDraft(null);
                setResets((n) => n + 1);
              }}
            >
              {t("teacherTry.back")}
            </Button>
          </div>
        )}
        {extra}
      </div>
    </li>
  );
}

function AnswerExercise({
  exercise,
  number,
  persist,
  menu,
  extra,
  hint,
}: {
  exercise: StudentExercise;
  number: string;
  persist?: Persist;
  menu?: React.ReactNode;
  extra?: React.ReactNode;
  hint?: unknown;
}) {
  const t = useTranslations("player");
  const meta = exerciseMeta(exercise.type);
  const ui = meta ? EXERCISE_UI[meta.id] : undefined;
  const mode = checkMode(exercise.type); // "instant", "button" or null (materials)
  const [initial] = useState(() => restored(persist?.saved));
  const [answer, setAnswer] = useState<unknown>(initial.answer);
  const [checkedAnswer, setCheckedAnswer] = useState<unknown>(initial.checkedAnswer);
  const [result, setResult] = useState<CheckResult | null>(initial.result);
  const [pending, setPending] = useState(false);
  // Bumped when the server changed the answer (e.g. put in a right answer after 3 tries): the viewer starts over.
  const [revision, setRevision] = useState(0);
  const inFlight = useRef<AbortController | null>(null);
  // The placement test: no check per task; once its part is checked, the task can't be changed.
  const test = useTestQuestions(exercise.id);
  const testQuestions = persist ? (test?.questions ?? null) : null;
  const locked = Boolean(testQuestions && result && allAnswered(testQuestions, checkedAnswer));
  const register = test?.register;
  const unregister = test?.unregister;

  /** Class lesson: the check goes through the save queue, after earlier saves of this exercise. */
  async function runSavedCheck(next: unknown, p: Persist): Promise<CheckResult | null> {
    setPending(true);
    let response: Awaited<ReturnType<typeof requestSaveAnswer>> | null = null;
    p.queue.schedule(exercise.id, async () => {
      response = await requestSaveAnswer({ classId: p.classId, homeworkId: p.homeworkId, exerciseId: exercise.id, answer: next, check: true });
      return true; // a failed check is not retried silently; the answer is saved with the next change
    });
    await p.queue.flush(exercise.id);
    setPending(false);
    const r = response as Awaited<ReturnType<typeof requestSaveAnswer>> | null;
    if (!r?.ok || !r.result) {
      toast.error(t("checkFailed"));
      return null;
    }
    if (withoutTries(r.answer) !== withoutTries(next)) setRevision((n) => n + 1);
    setAnswer(r.answer);
    setResult(r.result);
    setCheckedAnswer(r.answer);
    return r.result;
  }

  function scheduleSave(next: unknown, p: Persist) {
    p.queue.schedule(exercise.id, async () => {
      const r = await requestSaveAnswer({ classId: p.classId, homeworkId: p.homeworkId, exerciseId: exercise.id, answer: next });
      return r.ok;
    });
  }

  async function runCheck(next: unknown): Promise<CheckResult | null> {
    if (persist) return runSavedCheck(next, persist);
    inFlight.current?.abort(); // only the newest check counts
    const controller = new AbortController();
    inFlight.current = controller;
    setPending(true);
    const response = await requestCheck(exercise.id, next, controller.signal);
    if (controller.signal.aborted) return null;
    setPending(false);
    if (!response.ok) {
      toast.error(t("checkFailed"));
      return null;
    }
    // Some types update the answer after a check (typed gaps remember wrong tries).
    const updated = ui?.afterCheck ? ui.afterCheck(next, response.result) : next;
    if (updated !== next) setAnswer(updated);
    setResult(response.result);
    setCheckedAnswer(updated);
    return response.result;
  }

  function onAnswer(next: unknown, { check }: { check: boolean }) {
    setAnswer(next);
    if (persist && !(mode === "instant" && check)) scheduleSave(next, persist);
    // A changed part loses its old green/red until it is checked again.
    setResult((r) => (r ? withoutVerdicts(r, changedParts(checkedAnswer, next)) : r));
    if (mode === "instant" && check) return runCheck(next);
  }

  const content = exercise.content as Record<string, unknown>;
  const verdicts = result ? Object.values(result.parts) : [];
  const total = verdicts.length;
  const right = verdicts.filter((v) => v === true).length - (result?.revealedParts?.length ?? 0);
  const answeredSinceCheck = changedParts(checkedAnswer, answer).length > 0;
  const showCheckButton = mode === "button" && !testQuestions && !(result?.correct && !answeredSinceCheck);

  // The test: the part's footer counts the answers and checks every task of the part at once.
  useEffect(() => {
    if (!testQuestions || !register) return;
    register(exercise.id, { answer, locked, right: Math.max(right, 0), check: () => runCheck(answer) });
    // runCheck uses the answer given here; the rest doesn't change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answer, locked, right, testQuestions, register, exercise.id]);
  useEffect(() => () => unregister?.(exercise.id), [unregister, exercise.id]);

  return (
    <li className="group list-none" id={`exercise-${exercise.id}`}>
      <div className={TASK_SHELL}>
        <div className="flex items-start gap-3">
          <TaskNumber number={number} />
          {/* The task's instruction: big and bold, so it stands out from the text of the task. */}
          {exercise.title && <p className="min-w-0 flex-1 pt-1 text-xl leading-snug font-extrabold break-words sm:text-2xl">{exercise.title}</p>}
          {(pending || (result && total > 0)) && (
            <span
              className={cn(
                "ml-auto flex shrink-0 items-center gap-1 pt-2 text-sm font-semibold tabular-nums",
                result?.correct && !pending ? "text-emerald-700" : "text-muted-foreground",
              )}
              role="status"
            >
              {pending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  {t("checking")}
                </>
              ) : (
                <>
                  {result?.correct && <CircleCheck className="size-4" aria-hidden="true" />}
                  {t("score", { right, total })}
                </>
              )}
            </span>
          )}
          {mode === "manual" && persist && hasManualAnswer(answer) && (
            <span className="ml-auto shrink-0 text-sm text-muted-foreground" role="status">
              {t("awaitingTeacher")}
            </span>
          )}
          {menu}
        </div>
        {meta?.group !== "material" && <AttachmentViewer value={content.attachment as Attachment | null | undefined} />}
        {ui && (
          <ui.Viewer
            key={revision}
            exerciseId={exercise.id}
            content={exercise.content}
            answer={answer}
            onAnswer={mode && !locked ? onAnswer : undefined}
            result={result}
            hint={hint}
          />
        )}
        {(result?.revealedParts?.length ?? 0) > 0 && (
          <p className="text-sm text-muted-foreground" role="status">
            {t("tries.shownAfter", { count: result!.revealedParts!.length })}
          </p>
        )}
        {showCheckButton && (
          <div className="flex justify-end">
            <Button
              size="lg"
              className="h-11 rounded-xl px-5"
              onClick={() => void runCheck(answer)}
              disabled={pending || !hasAnyAnswer(answer) || (result !== null && !answeredSinceCheck)}
            >
              {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Check aria-hidden="true" />}
              {t("check")}
            </Button>
          </div>
        )}
        {extra}
      </div>
    </li>
  );
}

/**
 * One task on the lesson's sheet: no frame of its own — tasks are divided by
 * lines (see the list), a big number and a big instruction start each one.
 */
const TASK_SHELL =
  "relative flex flex-col gap-4 py-7 transition-shadow group-data-[flash=true]:rounded-2xl group-data-[flash=true]:ring-4 group-data-[flash=true]:ring-primary/40";

function TaskNumber({ number }: { number: string }) {
  return (
    <span className="grid h-9 min-w-11 shrink-0 place-items-center rounded-xl bg-primary/10 px-2 text-[15px] font-black text-primary tabular-nums sm:h-10 sm:min-w-12 sm:text-base">
      {number}
    </span>
  );
}

/** An answer without the server's notes about tries (to see whether the server changed the answer itself). */
function withoutTries(answer: unknown): string {
  if (!answer || typeof answer !== "object") return JSON.stringify(answer);
  const rest = { ...(answer as Record<string, unknown>) };
  delete rest.tries;
  delete rest.revealed;
  delete rest.attempts;
  return JSON.stringify(rest);
}

/**
 * The lesson's tools in the strip at the top. Tablets: in a row. Phones: one
 * "Tools" button that opens a small list; picking a tool closes it (except a
 * tool that opens its own little window next to it, like the timer). The tools
 * stay mounted, so a panel a tool opened stays open.
 */
function ToolsMenu({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      // Inside the list, or in a window a tool opened from it: stays open.
      if (box.current?.contains(target) || target?.closest("[data-radix-popper-content-wrapper]")) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative shrink-0">
      <Button
        type="button"
        variant={open ? "default" : "outline"}
        size="sm"
        className="h-9 rounded-full md:hidden"
        data-tour="tools-menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
      >
        <LayoutGrid aria-hidden="true" />
        {label}
      </Button>
      <div
        role="group"
        aria-label={label}
        data-tour="lesson-tools"
        onClickCapture={(e) => {
          const button = (e.target as Element).closest("button");
          // A tool with its own window (the timer) keeps the list open under it,
          // and so do the listening's buttons (several taps in a row).
          if (button && !button.hasAttribute("aria-haspopup") && !button.closest("[data-keep-open]")) setTimeout(() => setOpen(false), 0);
        }}
        className={cn(
          "flex items-center gap-1",
          // Phones: a small list under the button, each tool with its name.
          "max-md:absolute max-md:top-full max-md:left-0 max-md:z-30 max-md:mt-2 max-md:w-60 max-md:flex-col max-md:items-stretch max-md:gap-0.5 max-md:rounded-2xl max-md:border max-md:bg-popover max-md:p-1.5 max-md:shadow-xl",
          "max-md:[&_button]:h-auto max-md:[&_button]:min-h-10 max-md:[&_button]:w-full max-md:[&_button]:justify-start max-md:[&_button]:gap-3 max-md:[&_button]:border-0 max-md:[&_button]:px-3 max-md:[&_button]:py-2 max-md:[&_button]:text-left max-md:[&_button]:whitespace-normal max-md:[&_.tool-label]:inline",
          !open && "max-md:hidden",
        )}
      >
        {children}
      </div>
    </div>
  );
}
