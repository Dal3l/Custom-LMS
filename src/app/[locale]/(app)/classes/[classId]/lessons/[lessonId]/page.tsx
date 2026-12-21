import { Check, ChevronLeft, CircleDashed, ClipboardList, Plus, Radio } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { HeaderPortal } from "@/components/app-shell/header-portal";
import { CallButton } from "@/components/classes/call-button";
import { ClassLessonControls } from "@/components/classes/class-lesson-controls";
import { StudentClassLesson, TeacherClassLesson } from "@/components/classes/class-lesson-view";
import { LessonPicker } from "@/components/classes/lesson-picker";
import { MakeCurrentBanner } from "@/components/classes/make-current-banner";
import { MyHomeworkView } from "@/components/homework/my-homework";
import { WordAdderProvider } from "@/components/vocabulary/dictionary-tool";
import { Badge } from "@/components/ui/badge";
import { getClassLessonState, listClassInk, listClassMarks } from "@/features/classes/lesson-queries";
import { isPlacementLesson } from "@/features/placement/map";
import { gradePlacement } from "@/features/placement/grade";
import { placementProgress, type PlacementProgress } from "@/features/placement/report";
import { PlacementGate } from "@/components/placement/placement-gate";
import { getClassPage } from "@/features/classes/queries";
import { idSchema } from "@/features/classes/schemas";
import { getClassLessonAnswers, getMyClassAnswers } from "@/features/lessons/answers";
import { ChatButton } from "@/components/chat/chat-button";
import { HomeworkReview } from "@/components/homework/homework-review";
import { chatUnread } from "@/features/chat/actions";
import { getHomeworkReview, getMyLessonHomeworks, listLessonHomeworks, listTeacherHomeworks } from "@/features/homework/queries";
import { ClassHomeworkList } from "@/components/homework/class-homework-list";
import { Button } from "@/components/ui/button";
import { markHomeworkNotificationsRead } from "@/features/notifications/actions";
import { revealedSolutions, teacherHints } from "@/features/lessons/grade";
import { withNotes } from "@/features/lessons/notes";
import { getStudentLesson } from "@/features/lessons/queries";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { requireProfile } from "@/lib/auth";
import { cn } from "@/lib/utils";

/**
 * A lesson in a class. Students see only lessons opened in the class. The
 * teacher may open any lesson they can use, to look ahead; it opens for the
 * class only when they press "Make it current".
 */
export default async function ClassLessonPage({
  params,
  searchParams,
}: PageProps<"/[locale]/classes/[classId]/lessons/[lessonId]">) {
  const { locale, classId, lessonId } = (await params) as { locale: Locale; classId: string; lessonId: string };
  setRequestLocale(locale);
  const profile = await requireProfile(locale);
  if (!idSchema.safeParse(classId).success || !idSchema.safeParse(lessonId).success) notFound();
  const [cls, state, lesson, homeworkPart, t, tc, th, savedAnswers] = await Promise.all([
    getClassPage(classId, profile),
    getClassLessonState(classId, lessonId),
    getStudentLesson(lessonId),
    // The lesson's homework part (students: only what was sent to them — RLS).
    getStudentLesson(lessonId, "homework"),
    getTranslations("classLessons"),
    getTranslations("courses"),
    getTranslations("homework"),
    profile.role === "student" ? getMyClassAnswers(classId, lessonId, profile.id) : getClassLessonAnswers(classId, lessonId),
  ]);
  // Students: only lessons opened in this class (RLS too). Teachers: any lesson they can see.
  if (!cls || !lesson || (!state && !cls.isTeacher)) notFound();
  // Notes: the teacher sees them all; students only those shown (texts from the keys).
  const noteOptions = { teacher: cls.isTeacher, toggled: state?.revealed ?? [] };
  const [lessonSections, homeworkSections] = await Promise.all([
    withNotes(lessonId, lesson.sections, noteOptions),
    homeworkPart ? withNotes(lessonId, homeworkPart.sections, noteOptions) : Promise.resolve(null),
  ]);
  // Students don't get the exercises the teacher hid in this lesson (homework keeps them).
  const hidden = state?.hidden ?? [];
  const allLessonSections = lessonSections;
  lesson.sections = cls.isTeacher
    ? lessonSections
    : lessonSections.map((s) => ({ ...s, exercises: s.exercises.filter((e) => !hidden.includes(e.id)) }));
  if (homeworkPart && homeworkSections) homeworkPart.sections = homeworkSections;
  const { section, show, tab, student, send } = await searchParams;
  const live = state?.status === "live";
  const finished = Boolean(state?.finishedAt);
  const revealed = state?.revealed ?? [];
  const exerciseIds = lesson.sections.flatMap((s) => s.exercises.map((e) => e.id));
  // Access to this lesson in the class is confirmed above (RLS + class lesson).
  const homeworkIds = homeworkPart?.sections.flatMap((s) => s.exercises.map((e) => e.id)) ?? [];
  const [solutions, hints, marks, ink, sentHomeworks, myHomeworks] = await Promise.all([
    revealedSolutions(lessonId, revealed),
    // Right answers as hints: ONLY for the class's teacher, never for students.
    cls.isTeacher ? teacherHints(lessonId, [...exerciseIds, ...homeworkIds]) : Promise.resolve({}),
    listClassMarks(classId, exerciseIds),
    listClassInk(classId, exerciseIds),
    cls.isTeacher && state ? listLessonHomeworks(classId, lessonId) : Promise.resolve([]),
    cls.isTeacher ? Promise.resolve([]) : getMyLessonHomeworks(classId, lessonId, profile.id),
  ]);
  const unread = await chatUnread();
  const showHomework = !cls.isTeacher && myHomeworks.length > 0 && tab === "homework";
  // The placement test for a student: parts open one by one; a part with less
  // than half right ends the test (see placementProgress). Locked parts are not sent at all.
  let placement: { progress: PlacementProgress; partTitle: string | null } | null = null;
  // The open parts' graded exercises → their question ids (for the counter under each part).
  let testQuestions: Record<string, string[]> = {};
  let studentSections = allLessonSections;
  if (!cls.isTeacher && isPlacementLesson(allLessonSections.flatMap((s) => s.exercises))) {
    const given = showHomework ? myHomeworks[0]!.saved : (savedAnswers as Record<string, { answer: unknown }>);
    const graded = await gradePlacement(lessonId, new Map(Object.entries(given).map(([id, a]) => [id, a.answer])));
    if (graded) {
      const progress = placementProgress(graded);
      const locked = new Set(graded.map((g) => g.sectionId).filter((id) => !progress.open.includes(id)));
      studentSections = allLessonSections.filter((s) => !locked.has(s.id));
      lesson.sections = lesson.sections.filter((s) => !locked.has(s.id));
      const title = progress.current ? allLessonSections.find((s) => s.id === progress.current!.sectionId)?.title ?? null : null;
      placement = { progress, partTitle: title };
      testQuestions = Object.fromEntries(
        graded.filter((g) => progress.open.includes(g.sectionId)).flatMap((g) => g.exercises.map((e) => [e.id, e.parts])),
      );
    }
  }
  // The teacher: the lesson's homework (one per lesson) and whose answers to show.
  const sentHomework = sentHomeworks[0];
  // The teacher's Homework tab is always there: this lesson's homework (or "add tasks"), and the class's other homework.
  const teacherHomeworkTab = cls.isTeacher && tab === "homework";
  const teacherHomework = teacherHomeworkTab && sentHomework;
  const otherHomework = teacherHomeworkTab ? (await listTeacherHomeworks(classId)).filter((h) => h.lessonId !== lessonId) : [];
  let review = null;
  if (teacherHomework) {
    const chosen = typeof student === "string" && sentHomework.studentIds.includes(student) ? student : null;
    const first = await getHomeworkReview(sentHomework.id, chosen ?? sentHomework.studentIds[0]!);
    // Without a choice: the first one who handed in and waits for a check.
    const waiting = first?.students.find((s) => s.submitted && !s.reviewed);
    review = !chosen && waiting && waiting.id !== first?.studentId ? await getHomeworkReview(sentHomework.id, waiting.id) : first;
    if (review) await markHomeworkNotificationsRead([review.id], review.studentId);
  }
  // Seen now: the notifications about this homework (new, comment, reviewed).
  if (showHomework) await markHomeworkNotificationsRead(myHomeworks.map((h) => h.id), profile.id);
  const common = {
    classId,
    lessonId,
    courseId: lesson.course.id,
    language: lesson.course.language,
    sections: lesson.sections,
    initialSectionId: typeof section === "string" ? section : null,
    doneSections: state?.doneSections ?? [],
    finished,
    revealed,
    timerEndsAt: state?.timerEndsAt ?? null,
    inClass: Boolean(state),
    solutions,
    marks,
    ink,
    hidden,
    userId: profile.id,
  };

  return (
    // data-lesson-focus: the app around it gets quieter (see the in-lesson variant in globals.css).
    <div className="flex w-full flex-col gap-4" data-lesson-focus>
      {/* Title and buttons live in the app's top bar, leaving the page for the lesson. */}
      <HeaderPortal>
        <Link
          href={`/classes/${classId}`}
          className="flex shrink-0 items-center gap-0.5 text-sm text-muted-foreground hover:text-foreground"
          aria-label={t("backToClass", { name: cls.name })}
          title={cls.name}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="sr-only">{cls.name}</span>
        </Link>
        {/* Phones: the title is under the top bar (there's no room for it next to the buttons). */}
        <h1
          className={cn("min-w-0 truncate text-base font-semibold max-sm:hidden sm:text-lg", cls.isTeacher && "lg:max-w-56 lg:shrink-0")}
          title={lesson.lesson.title}
        >
          {lesson.lesson.title}
        </h1>
        {live && (
          <Badge className={cn("shrink-0 max-sm:hidden", cls.isTeacher && "lg:px-1.5")} title={t("live")}>
            <Radio aria-hidden="true" />
            <span className={cls.isTeacher ? "lg:sr-only" : undefined}>{t("live")}</span>
          </Badge>
        )}
        {/* Wide screens: the teacher's students go here (see TeacherClassLesson). */}
        {cls.isTeacher && <div id="lesson-students-slot" className="flex w-0 min-w-0 flex-1 max-lg:hidden" />}
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <ChatButton
            classId={classId}
            className={cls.name}
            me={profile.id}
            isTeacher={cls.isTeacher}
            initialUnread={unread[classId] ?? 0}
            iconOnly={cls.isTeacher}
          />
          {cls.call_url && <CallButton url={cls.call_url} size="sm" compact iconOnly={cls.isTeacher} />}
          {cls.isTeacher && (
            <>
              <LessonPicker
                classId={classId}
                courseId={lesson.course.id}
                label={t("courseLessons")}
                variant="outline"
                size="sm"
                icon="list"
                compact
                iconOnly
              />
              {state && <ClassLessonControls classId={classId} lessonId={lessonId} finished={finished} />}
            </>
          )}
        </div>
      </HeaderPortal>

      <h1 className="text-xl font-semibold break-words sm:hidden">{lesson.lesson.title}</h1>
      {cls.isTeacher && !live && <MakeCurrentBanner classId={classId} lessonId={lessonId} />}
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {live && (
          <Badge className="sm:hidden">
            <Radio aria-hidden="true" />
            {t("live")}
          </Badge>
        )}
        {lesson.lesson.is_test && <Badge variant="secondary">{tc("testBadge")}</Badge>}
        {finished ? (
          <Badge variant="secondary">
            <Check aria-hidden="true" />
            {t("done")}
          </Badge>
        ) : (
          state &&
          !live && (
            <Badge variant="outline">
              <CircleDashed aria-hidden="true" />
              {t("notFinished")}
            </Badge>
          )
        )}
        <span>{lesson.course.title}</span>
      </div>

      {/* Homework from this lesson (sent / received): "Lesson" and "Homework" tabs. */}
      {(cls.isTeacher || myHomeworks.length > 0) && (
        <nav className="flex gap-1 self-start rounded-lg bg-muted p-1" aria-label={th("tabs")}>
          {(["lesson", "homework"] as const).map((key) => {
            const current = (key === "homework") === (showHomework || teacherHomeworkTab);
            return (
              <Link
                key={key}
                href={`/classes/${classId}/lessons/${lessonId}${key === "homework" ? "?tab=homework" : ""}`}
                data-tour={key === "homework" && cls.isTeacher ? "homework-tab" : undefined}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium",
                  current ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {key === "lesson" ? th("lessonTab") : th("homeworkTab")}
                {key === "homework" && !cls.isTeacher && myHomeworks.some((h) => h.status !== "submitted") && (
                  <span className="ml-1.5 inline-block size-2 rounded-full bg-primary align-middle" aria-hidden="true" />
                )}
                {key === "homework" && cls.isTeacher && (sentHomework?.toCheck ?? 0) > 0 && (
                  <span
                    className="ml-1.5 rounded-full bg-violet-600 px-1.5 text-xs text-white tabular-nums"
                    aria-label={th("toCheckCount", { count: sentHomework!.toCheck })}
                  >
                    {sentHomework!.toCheck}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      )}

      {teacherHomeworkTab ? (
        <div className="flex flex-col gap-8">
          {teacherHomework && review ? (
            <HomeworkReview
              review={review}
              withTitle={false}
              stay
              studentHref={(id) => `/classes/${classId}/lessons/${lessonId}?tab=homework&student=${id}`}
            />
          ) : (
            // No homework from this lesson yet: the way to give some.
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-12 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <ClipboardList className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-medium">{th("lessonEmptyTitle")}</h2>
              <p className="max-w-md text-muted-foreground">{th("lessonEmptyText")}</p>
              <Button asChild>
                <Link href={`/classes/${classId}/lessons/${lessonId}?send=1`}>
                  <Plus aria-hidden="true" />
                  {th("addTasks")}
                </Link>
              </Button>
            </div>
          )}
          <section className="flex flex-col gap-3" aria-labelledby="other-homework">
            <h2 id="other-homework" className="text-lg font-semibold">
              {th("otherLessons")}
            </h2>
            {otherHomework.length > 0 ? (
              <ClassHomeworkList items={otherHomework} />
            ) : (
              <p className="text-muted-foreground">{th("otherLessonsEmpty")}</p>
            )}
          </section>
        </div>
      ) : cls.isTeacher ? (
        <TeacherClassLesson
          {...common}
          students={cls.students}
          hints={hints}
          initialAnswers={savedAnswers as Awaited<ReturnType<typeof getClassLessonAnswers>>}
          placement={isPlacementLesson(lesson.sections.flatMap((s) => s.exercises))}
          openSend={send === "1"}
          homework={{
            sections: homeworkPart?.sections ?? [],
            sent: sentHomeworks,
            answersHref: sentHomework ? `/classes/${classId}/lessons/${lessonId}?tab=homework` : null,
            builderHref:
              lesson.course.owner_id === profile.id ? `/courses/${lesson.course.id}/lessons/${lessonId}?part=homework` : null,
          }}
        />
      ) : showHomework ? (
        <>
        {placement && <PlacementGate {...placement} homework />}
        {/* Words selected in the homework get a translation and "+" too. */}
        <WordAdderProvider place={{ language: lesson.course.language, courseId: lesson.course.id, lessonId, classId }}>
          <MyHomeworkView
            classId={classId}
            userId={profile.id}
            language={lesson.course.language}
            // Homework may also hold exercises from the lesson itself.
            sections={[...studentSections, ...(homeworkPart?.sections ?? [])]}
            homeworks={myHomeworks}
            test={placement ? { questions: testQuestions, progress: placement.progress } : undefined}
          />
        </WordAdderProvider>
        </>
      ) : (
        <>
        {placement && <PlacementGate {...placement} homework={false} />}
        <StudentClassLesson
          {...common}
          savedAnswers={savedAnswers as Awaited<ReturnType<typeof getMyClassAnswers>>}
          initialShow={typeof show === "string" ? show : null}
          teacherId={cls.teacherId}
          test={placement ? { questions: testQuestions, progress: placement.progress } : undefined}
        />
        </>
      )}
    </div>
  );
}
