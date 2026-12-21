"use client";

import {
  Check,
  CircleCheck,
  ClipboardPlus,
  ClipboardX,
  CloudOff,
  Eye,
  EyeOff,
  Loader2,
  MoreHorizontal,
  MousePointer2,
  RotateCcw,
  ScanEye,
  Send,
  Undo2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { SlotPortal } from "@/components/app-shell/header-portal";
import { toast } from "sonner";
import { LessonPlayer } from "@/components/lesson-player/lesson-player";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  resetExerciseAnswers,
  setClassLessonFinished,
  setExerciseRevealed,
  setExerciseHidden,
  setNoteShown,
  setSectionFinished,
} from "@/features/classes/lesson-actions";
import type { ClassMark } from "@/features/classes/lesson-queries";
import type { ClassStudent } from "@/features/classes/queries";
import { checkMode, isAutoChecked } from "@/features/exercises/catalog";
import type { SavedAnswer, StudentAnswers } from "@/features/lessons/answers-shared";
import type { Solution } from "@/features/lessons/grade";
import type { StudentSection } from "@/features/lessons/queries";
import { BoardsProvider, type IncomingView } from "@/features/board/boards";
import { lessonBoard } from "@/features/board/items";
import { ClassMarksProvider } from "@/features/live/class-marks";
import { useStudentLive } from "@/features/live/student-live";
import { useTeacherLive } from "@/features/live/teacher-live";
import { useRouter } from "@/i18n/navigation";
import type { TestMode } from "@/components/lesson-player/test-mode";
import { LessonPicker } from "./lesson-picker";
import { HomeworkFooter, HomeworkMark, HomeworkPick, receivedBy, SendHomeworkDialog } from "@/components/homework/send-homework";
import type { SentHomework } from "@/features/homework/queries";
import { GroupOverview } from "./group-overview";
import { BoardDialog, BoardTool, TimerTool, ToolButton } from "./lesson-tools";
import { DictionaryTool, WordAdderProvider } from "@/components/vocabulary/dictionary-tool";
import { IrregularVerbsTool } from "@/components/vocabulary/irregular-verbs";
import { ListeningTool } from "./listening-tool";
import { PlacementReportTool } from "@/components/placement/placement-report";
import { InkProvider, InkTool } from "@/components/lesson-player/ink-layer";
import { Coachmark } from "@/components/onboarding/coachmark";
import { LiveStudentsBar } from "./live-students-bar";

type CommonProps = {
  classId: string;
  lessonId: string;
  courseId: string;
  language: string;
  sections: StudentSection[];
  initialSectionId: string | null;
  doneSections: string[];
  finished: boolean;
  revealed: string[];
  timerEndsAt: string | null;
  solutions: Record<string, Solution>;
  marks: ClassMark[];
  /** the teacher's drawings, by exercise */
  ink: Record<string, unknown>;
  /** exercises the teacher hid from the students */
  hidden: string[];
  userId: string;
  /** opened in the class before (false: the teacher is only looking at it) */
  inClass: boolean;
};

/** Finished sections, kept in sync when the page data is reloaded. */
function useSynced<T>(initial: T) {
  const [value, setValue] = useState(initial);
  const [prev, setPrev] = useState(initial);
  if (initial !== prev) {
    setPrev(initial);
    setValue(initial);
  }
  return [value, setValue] as const;
}

/**
 * A lesson in a class, live, for the teacher: who is online and where, each
 * student's answers as they type, and the tools — "Show to students", pointer,
 * "Show the right answers", "Reset answers", finishing sections and the lesson.
 */
export function TeacherClassLesson({
  students,
  initialAnswers,
  homework,
  hints,
  ...props
}: CommonProps & {
  /** right answers for the teacher's hints, by exercise (lesson and homework) */
  hints: Record<string, unknown>;
  students: ClassStudent[];
  initialAnswers: StudentAnswers;
  /** the lesson's homework part and what was already sent */
  homework: { sections: StudentSection[]; sent: SentHomework[]; builderHref: string | null; answersHref?: string | null };
  /** the lesson is the placement test: its report is in the tools */
  placement?: boolean;
  /** open the "Send homework" window right away (from the Homework tab's "Add tasks") */
  openSend?: boolean;
}) {
  const { classId, lessonId, courseId, finished, userId, inClass } = props;
  const t = useTranslations("classLessons");
  const tl = useTranslations("live");
  const th = useTranslations("homework");
  const router = useRouter();
  const [done, setDone] = useSynced(props.doneSections);
  const [pending, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const live = useTeacherLive({ classId, lessonId, teacherId: userId, initialAnswers });
  // Whose answers are shown (the teacher always looks at a student's work).
  const [viewing, setViewing] = useState<string | null>(students[0]?.id ?? null);
  const [pointerOn, setPointerOn] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  // Wide screens: the students sit in the top bar, next to the lesson's title.
  const wide = useWideScreen();
  // The lesson's homework: shown as its own group of sections; ticked exercises are sent.
  const homeworkIds = homework.sections.flatMap((s) => s.exercises.map((e) => e.id));
  const homeworkSectionIds = new Set(homework.sections.map((s) => s.id));
  // Exercises of the lesson itself can go to homework too (not notes: the teacher shows those).
  const lessonExerciseIds = props.sections.flatMap((s) => s.exercises.filter((e) => e.type !== "note").map((e) => e.id));
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const togglePick = (exerciseId: string, on: boolean) => {
    const next = new Set(picked);
    if (on) next.add(exerciseId);
    else next.delete(exerciseId);
    setPicked(next);
  };
  // "Add tasks" on the Homework tab opens the lesson with the send window open.
  const [sending, setSending] = useState(Boolean(props.openSend));
  // Where the teacher is: the floating "Send homework" shows outside the homework part (it has its own).
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ sectionId: string; exerciseId: string; nonce: number } | null>(null);

  // Switching students keeps the same place on the page: the exercise at the top
  // of the screen stays where it was, even if the answers above change height.
  const anchor = useRef<{ id: string; top: number } | null>(null);
  function switchTo(studentId: string | null) {
    const cards = [...document.querySelectorAll<HTMLElement>('[id^="exercise-"]')];
    // The first exercise below the part that stays at the top.
    const covered = document.querySelector("[data-sticky-lesson]")?.getBoundingClientRect().bottom ?? 160;
    // Preferably one that starts on screen (a card cut at the top may change
    // height itself, e.g. its list of the student's mistakes).
    const first =
      cards.find((c) => c.getBoundingClientRect().top >= covered && c.getBoundingClientRect().top < window.innerHeight) ??
      cards.find((c) => c.getBoundingClientRect().bottom > covered + 8);
    anchor.current = first ? { id: first.id, top: first.getBoundingClientRect().top } : null;
    setViewing(studentId);
  }
  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    const el = a && document.getElementById(a.id);
    if (a && el) window.scrollBy(0, el.getBoundingClientRect().top - a.top);
  }, [viewing]);

  function toggleSection(sectionId: string, value: boolean) {
    setBusy(sectionId);
    startTransition(async () => {
      const result = await setSectionFinished(classId, lessonId, sectionId, value);
      setBusy(null);
      if (result.ok) setDone(result.data);
      else toast.error(t(`errors.${result.error}`));
    });
  }

  function finishLesson(value: boolean) {
    setBusy("lesson");
    startTransition(async () => {
      const result = await setClassLessonFinished(classId, lessonId, value);
      setBusy(null);
      if (result.ok) {
        toast.success(value ? t("finished") : t("unfinished"));
        router.refresh();
      } else toast.error(t(`errors.${result.error}`));
    });
  }

  async function showToStudents(sectionId: string, exerciseId: string) {
    const ok = await live.show({ sectionId, exerciseId });
    if (ok) toast.success(tl("shown"));
    else toast.error(tl("showFailed"));
  }

  function reveal(exerciseId: string, value: boolean) {
    startTransition(async () => {
      const result = await setExerciseRevealed(classId, lessonId, exerciseId, value);
      if (result.ok) {
        toast.success(value ? tl("answersRevealed") : tl("answersHidden"));
        router.refresh();
      } else toast.error(t(`errors.${result.error}`));
    });
  }

  function showNote(exerciseId: string, value: boolean) {
    startTransition(async () => {
      const result = await setNoteShown(classId, lessonId, exerciseId, value);
      if (result.ok) {
        toast.success(value ? tl("noteShown") : tl("noteHidden"));
        router.refresh();
      } else toast.error(t(`errors.${result.error}`));
    });
  }

  // Hidden from the students: changes here at once, then on the server.
  const [hidden, setHidden] = useSynced(props.hidden);
  function hide(exerciseId: string, value: boolean) {
    setHidden(value ? [...hidden, exerciseId] : hidden.filter((id) => id !== exerciseId));
    startTransition(async () => {
      const result = await setExerciseHidden(classId, lessonId, exerciseId, value);
      if (result.ok) {
        setHidden(result.data);
        toast.success(value ? tl("exerciseHidden") : tl("exerciseShown"));
      } else {
        setHidden(props.hidden);
        toast.error(t(`errors.${result.error}`));
      }
    });
  }

  function reset(exerciseId: string) {
    startTransition(async () => {
      const result = await resetExerciseAnswers(classId, lessonId, exerciseId);
      if (result.ok) {
        live.resetExercise(exerciseId);
        toast.success(tl("answersReset"));
        router.refresh();
      } else toast.error(t(`errors.${result.error}`));
    });
  }

  // The pointer: where the mouse (or finger) is over an exercise, as a share of its card.
  const sendPointer = live.sendPointer;
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('[id^="exercise-"]');
      if (!card) return sendPointer(null);
      const box = card.firstElementChild?.getBoundingClientRect() ?? card.getBoundingClientRect();
      sendPointer({
        exerciseId: card.id.slice("exercise-".length),
        x: (e.clientX - box.left) / box.width,
        y: (e.clientY - box.top) / box.height,
      });
    },
    [sendPointer],
  );
  useEffect(() => {
    if (!pointerOn) sendPointer(null);
  }, [pointerOn, sendPointer]);

  const spinner = <Loader2 className="animate-spin" aria-hidden="true" />;

  const studentsBar = (inHeader: boolean) => (
    <div className="flex min-w-0 items-center gap-2">
      <LiveStudentsBar
        students={students}
        sections={props.sections}
        lessonId={lessonId}
        online={live.online}
        status={live.status}
        answers={live.answers}
        viewing={viewing}
        onView={switchTo}
        inHeader={inHeader}
      />
      {/* A group: who did what, as a table (next to the students, not among the tools). */}
      {students.length > 1 && (
        <GroupOverview
          students={students}
          sections={props.sections}
          answers={live.answers}
          onPick={(studentId, sectionId, exerciseId) => {
            setViewing(studentId);
            setFocus({ sectionId, exerciseId, nonce: Date.now() });
          }}
        />
      )}
    </div>
  );

  function footer(section: StudentSection, isLast: boolean) {
    if (homeworkSectionIds.has(section.id)) {
      return inClass ? <HomeworkFooter picked={picked.size} sent={homework.sent} answersHref={homework.answersHref ?? null} onOpen={() => setSending(true)} /> : null;
    }
    if (!inClass) return null;
    const sectionDone = done.includes(section.id);
    return (
      <>
        {sectionDone ? (
          <Button variant="outline" disabled={pending} onClick={() => toggleSection(section.id, false)}>
            {busy === section.id ? spinner : <Check className="text-emerald-600" aria-hidden="true" />}
            {t("sectionFinished")}
            <span className="sr-only">{t("undo")}</span>
            <Undo2 className="text-muted-foreground" aria-hidden="true" />
          </Button>
        ) : (
          <Button variant="outline" disabled={pending} onClick={() => toggleSection(section.id, true)}>
            {busy === section.id ? spinner : <CircleCheck aria-hidden="true" />}
            {t("finishSection")}
          </Button>
        )}
        {isLast &&
          (finished ? (
            <LessonPicker classId={classId} courseId={courseId} label={t("nextLesson")} />
          ) : (
            <Button disabled={pending} onClick={() => finishLesson(true)}>
              {busy === "lesson" ? spinner : <CircleCheck aria-hidden="true" />}
              {t("finish")}
            </Button>
          ))}
      </>
    );
  }

  return (
    <WordAdderProvider
      place={{ language: props.language, courseId, lessonId, classId }}
      students={students}
      viewing={viewing}
      onTrainForAll={inClass && students.length > 0 ? live.openTrainerForAll : undefined}
    >
    <ClassMarksProvider classId={classId} userId={userId} otherUserId={viewing} isTeacher initial={props.marks}>
    <InkProvider classId={classId} isTeacher={inClass} initial={props.ink}>
    <BoardsProvider classId={classId} userId={userId} isTeacher otherUserId={viewing} bringHere={inClass && students.length > 0 ? live.sendBoardView : undefined}>
      <div className="flex flex-col gap-4">

        <div
          onPointerMove={pointerOn ? onPointerMove : undefined}
          onPointerLeave={pointerOn ? () => sendPointer(null) : undefined}
          className={pointerOn ? "cursor-crosshair" : undefined}
        >
          <LessonPlayer
            language={props.language}
            sections={props.sections}
            initialSectionId={props.initialSectionId}
            completedSectionIds={done}
            sectionFooter={footer}
            extraGroup={{ label: th("partTitle"), sections: homework.sections }}
            review={viewing ? (live.answers[viewing] ?? {}) : undefined}
            solutions={props.solutions}
            // The right answers: always shown to the teacher, quietly, in the exercises.
            hints={hints}
            onSectionChange={setActiveSection}
            focus={focus}
            tools={
              <>
                {students.length > 0 && (
                  <ToolButton label={tl("pointer")} pressed={pointerOn} onClick={() => setPointerOn(!pointerOn)}>
                    <MousePointer2 aria-hidden="true" />
                  </ToolButton>
                )}
                {inClass && (
                  <BoardTool
                    open={boardOpen}
                    onOpen={() => {
                      setBoardOpen(true);
                      live.openBoardForAll();
                    }}
                  />
                )}
                {inClass && <InkTool />}
                {inClass && <TimerTool endsAt={props.timerEndsAt} teacher={{ classId, lessonId }} />}
                <DictionaryTool />
                {props.language === "en" && <IrregularVerbsTool />}
                {props.placement && students.length > 0 && (
                  <PlacementReportTool classId={classId} lessonId={lessonId} students={students} viewing={viewing} />
                )}
              </>
            }
            stickyTop={wide ? undefined : studentsBar(false)}
            exerciseMenu={(exercise, sectionId) => {
              // Tools act on the class, so only in a lesson the class has (not while looking ahead).
              if (!inClass) return null;
              // A note: its eye shows it to the students now, or hides it.
              if (exercise.type === "note") {
                const shown = (exercise.content as { shown?: boolean }).shown === true;
                const label = shown ? tl("hideNote") : tl("showNote");
                return (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="-my-1 shrink-0"
                    aria-label={label}
                    title={label}
                    aria-pressed={shown}
                    disabled={pending}
                    onClick={() => showNote(exercise.id, !shown)}
                  >
                    {shown ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
                  </Button>
                );
              }
              if (homeworkSectionIds.has(sectionId)) {
                return (
                  <HomeworkPick
                    sentTo={receivedBy(homework.sent, exercise.id).size}
                    students={students.length}
                    checked={picked.has(exercise.id)}
                    onChange={(on) => togglePick(exercise.id, on)}
                  />
                );
              }
              // Right answers exist only for automatically checked types; answers to reset for any answerable one.
              const checkable = isAutoChecked(exercise.type);
              const answerable = checkMode(exercise.type) !== null;
              const isRevealed = props.revealed.includes(exercise.id);
              const isPicked = picked.has(exercise.id);
              const isHidden = hidden.includes(exercise.id);
              return (
                <>
                {isHidden && (
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    <EyeOff className="size-3.5" aria-hidden="true" />
                    {tl("hiddenFromStudents")}
                  </span>
                )}
                <HomeworkMark picked={isPicked} sentTo={receivedBy(homework.sent, exercise.id).size} students={students.length} />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" className="-my-1 shrink-0" aria-label={tl("exerciseActions")} disabled={pending}>
                      <MoreHorizontal aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {/* Hidden: the students don't see it in this lesson until it is shown again. */}
                    <DropdownMenuItem onSelect={() => hide(exercise.id, !isHidden)}>
                      {isHidden ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
                      {isHidden ? tl("showExercise") : tl("hideExercise")}
                    </DropdownMenuItem>
                    {/* To homework: also exercises done in class, to do again at home. */}
                    <DropdownMenuItem onSelect={() => togglePick(exercise.id, !isPicked)}>
                      {isPicked ? <ClipboardX aria-hidden="true" /> : <ClipboardPlus aria-hidden="true" />}
                      {isPicked ? th("unpick") : th("pick")}
                    </DropdownMenuItem>
                    {students.length > 0 && (
                      <DropdownMenuItem onSelect={() => void showToStudents(sectionId, exercise.id)}>
                        <ScanEye aria-hidden="true" />
                        {tl("showToStudents")}
                      </DropdownMenuItem>
                    )}
                    {checkable && (
                      <DropdownMenuItem onSelect={() => reveal(exercise.id, !isRevealed)}>
                        {isRevealed ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                        {isRevealed ? tl("hideAnswers") : tl("revealAnswers")}
                      </DropdownMenuItem>
                    )}
                    {answerable && students.length > 0 && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => reset(exercise.id)}>
                          <RotateCcw aria-hidden="true" />
                          {tl("resetAnswers")}
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
                </>
              );
            }}
          />
        </div>
      </div>
      {wide && <SlotPortal id="lesson-students-slot">{studentsBar(true)}</SlotPortal>}
      <BoardDialog lessonId={lessonId} open={boardOpen} onOpenChange={setBoardOpen} />
      {/* First steps: where homework is given (until the first one is sent). */}
      {inClass && students.length > 0 && homework.sent.length === 0 && (
        <Coachmark id="send-homework" userId={userId} targets={["homework-tab"]} text={th("tourSend")} />
      )}
      {/* Lesson exercises picked for homework ("…" → "To homework"): send them from here. */}
      {inClass && picked.size > 0 && !homeworkSectionIds.has(activeSection ?? "") && (
        <div className="fixed right-4 bottom-4 z-20 sm:right-6 sm:bottom-6">
          <Button size="lg" className="shadow-lg" onClick={() => setSending(true)}>
            <Send aria-hidden="true" />
            {th("sendPicked", { count: picked.size })}
          </Button>
        </div>
      )}
      {inClass && (
        <SendHomeworkDialog
          open={sending}
          onOpenChange={setSending}
          classId={classId}
          lessonId={lessonId}
          chosen={[...lessonExerciseIds, ...homeworkIds].filter((id) => picked.has(id))}
          lessonIds={lessonExerciseIds}
          homeworkIds={homeworkIds}
          onPickAll={(ids) => setPicked(new Set(ids))}
          builderHref={homework.builderHref}
          students={students}
          sent={homework.sent}
          onSent={() => {
            setPicked(new Set());
            setSending(false);
          }}
        />
      )}
    </BoardsProvider>
    </InkProvider>
    </ClassMarksProvider>
    </WordAdderProvider>
  );
}

/** The student's side: answers are saved; the screen follows the teacher's "Show", pointer and reset. */
/** A thin notice for the student while the live connection is down. */
function StudentOffline() {
  const t = useTranslations("live");
  return (
    <p className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="status">
      <CloudOff className="size-4 shrink-0" aria-hidden="true" />
      {t("studentOffline")}
    </p>
  );
}

export function StudentClassLesson({
  savedAnswers,
  initialShow,
  teacherId,
  test,
  ...props
}: CommonProps & {
  savedAnswers: Record<string, SavedAnswer>;
  initialShow: string | null;
  teacherId: string;
  /** the placement test: parts checked as a whole, once */
  test?: Omit<TestMode, "onPartChecked">;
}) {
  const { classId, lessonId, userId } = props;
  const studentLive = useStudentLive();
  const router = useRouter();
  // After a part of the test is checked: count again on the server (the next part opens).
  const testMode = useMemo(() => (test ? { ...test, onPartChecked: () => router.refresh() } : undefined), [test, router]);
  const tBoard = useTranslations("board");
  const tTour = useTranslations("tour");
  const [done] = useSynced(props.doneSections);
  const [saved, setSaved] = useState(savedAnswers);
  const [resets, setResets] = useState<Record<string, number>>({});
  const [pointer, setPointer] = useState<{ exerciseId: string; x: number; y: number } | null>(null);
  const pointerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [boardOpen, setBoardOpen] = useState(false);
  const [trainerOpen, setTrainerOpen] = useState(false);
  const [incomingView, setIncomingView] = useState<IncomingView | null>(null);
  const [focus, setFocus] = useState(() =>
    initialShow && props.initialSectionId
      ? { sectionId: props.initialSectionId, exerciseId: initialShow, nonce: 0 }
      : null,
  );

  // Messages from the teacher while this lesson is open.
  useEffect(() => {
    if (!studentLive) return;
    return studentLive.onMessage((m) => {
      if (m.classId !== classId || m.lessonId !== lessonId) return;
      if (m.kind === "show") setFocus({ sectionId: m.sectionId, exerciseId: m.exerciseId, nonce: Date.now() });
      if (m.kind === "board") setBoardOpen(true);
      // "Learn words" from the teacher: the word trainer opens with this lesson's words.
      if (m.kind === "trainer") setTrainerOpen(true);
      if (m.kind === "boardView") {
        // "Bring students here": the lesson board opens if needed, then moves to the teacher's place.
        if (m.board === lessonBoard(lessonId)) setBoardOpen(true);
        setIncomingView({ board: m.board, view: m.view, at: Date.now() });
        toast(tBoard("broughtByTeacher"));
      }
      if (m.kind === "reset") {
        setSaved((prev) => {
          const next = { ...prev };
          delete next[m.exerciseId];
          return next;
        });
        setResets((prev) => ({ ...prev, [m.exerciseId]: (prev[m.exerciseId] ?? 0) + 1 }));
      }
      if (m.kind === "pointer") {
        if (pointerTimer.current) clearTimeout(pointerTimer.current);
        if ("hide" in m) return setPointer(null);
        setPointer({ exerciseId: m.exerciseId, x: m.x, y: m.y });
        // Hide it if the teacher's pointer stops coming (e.g. the connection dropped).
        pointerTimer.current = setTimeout(() => setPointer(null), 4000);
      }
    });
  }, [studentLive, classId, lessonId, tBoard]);

  // Tell the teacher where the student is; clear it when leaving the lesson.
  const setLocation = studentLive?.setLocation;
  const onSectionChange = useCallback(
    (sectionId: string) => setLocation?.({ classId, lessonId, sectionId }),
    [setLocation, classId, lessonId],
  );
  useEffect(() => () => setLocation?.({ classId, lessonId: null, sectionId: null }), [setLocation, classId]);

  return (
    <WordAdderProvider
      place={{ language: props.language, courseId: props.courseId, lessonId, classId }}
      trainer={{ open: trainerOpen, onOpenChange: setTrainerOpen }}
    >
    <ClassMarksProvider classId={classId} userId={userId} otherUserId={teacherId} isTeacher={false} initial={props.marks}>
    <InkProvider classId={classId} isTeacher={false} initial={props.ink}>
    <BoardsProvider classId={classId} userId={userId} isTeacher={false} otherUserId={teacherId} incomingView={incomingView}>
      {studentLive?.status === "offline" && <StudentOffline />}
      <LessonPlayer
        language={props.language}
        sections={props.sections}
        initialSectionId={props.initialSectionId}
        completedSectionIds={done}
        classAnswers={{ classId, userId, saved }}
        focus={focus}
        onSectionChange={onSectionChange}
        solutions={props.solutions}
        pointer={pointer}
        resets={resets}
        test={testMode}
        tools={
          <>
            <BoardTool open={boardOpen} onOpen={() => setBoardOpen(true)} />
            <TimerTool endsAt={props.timerEndsAt} />
            <DictionaryTool />
            {props.language === "en" && <IrregularVerbsTool />}
            <ListeningTool />
          </>
        }
      />
      <BoardDialog lessonId={lessonId} open={boardOpen} onOpenChange={setBoardOpen} />
      {/* First visit: where the lesson's tools are. */}
      <Coachmark id="lesson-tools" userId={userId} targets={["lesson-tools", "tools-menu"]} text={tTour("lessonTools")} />
    </BoardsProvider>
    </InkProvider>
    </ClassMarksProvider>
    </WordAdderProvider>
  );
}

const WIDE = "(min-width: 1024px)";
function subscribeWide(onChange: () => void) {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
/** Screens where the top bar has room for the students (Tailwind's lg). */
function useWideScreen() {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
}
