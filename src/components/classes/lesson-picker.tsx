"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  ClipboardCheck,
  FileText,
  ListOrdered,
  Loader2,
  Play,
  Radio,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { CourseCover } from "@/components/courses/course-cover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { languageName } from "@/features/courses/languages";
import { useRouter } from "@/i18n/navigation";
import {
  getPickerOutline,
  listPickerCourses,
  type PickerCourse,
  type PickerOutline,
} from "@/features/classes/lesson-actions";

type Source = "mine" | "library";

/**
 * "Open lesson" / "Course lessons": My courses / Library → course → lesson.
 * Lessons finished in this class have a check mark. The chosen lesson opens for
 * the teacher only (to look ahead); "Make it current" there opens it for the class.
 * With `courseId` it starts on that course.
 */
export function LessonPicker({
  classId,
  courseId,
  label,
  variant = "default",
  size = "default",
  icon = "play",
  compact = false,
  iconOnly = false,
}: {
  classId: string;
  courseId?: string;
  label: string;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  /** only the icon on phones (the top bar) */
  compact?: boolean;
  /** only the icon on screens below 2xl (a busy top bar) */
  iconOnly?: boolean;
  /** "list": the course's lessons ("Lessons of the course"). */
  icon?: "play" | "list";
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} title={label}>
          {icon === "list" ? <ListOrdered aria-hidden="true" /> : <Play aria-hidden="true" />}
          <span className={iconOnly ? "max-2xl:sr-only" : compact ? "max-sm:sr-only" : undefined}>{label}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85svh] flex-col gap-4 sm:max-w-2xl">
        {open && <PickerBody classId={classId} initialCourseId={courseId ?? null} onClose={() => setOpen(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function PickerBody({
  classId,
  initialCourseId,
  onClose,
}: {
  classId: string;
  initialCourseId: string | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const t = useTranslations("classLessons");
  const tc = useTranslations("courses");
  const locale = useLocale();
  const [source, setSource] = useState<Source>("mine");
  const [courseId, setCourseId] = useState<string | null>(initialCourseId);
  const [courses, setCourses] = useState<Partial<Record<Source, PickerCourse[]>>>({});
  const [outline, setOutline] = useState<PickerOutline | null>(null);
  const [opening, startOpening] = useTransition();
  const [openingId, setOpeningId] = useState<string | null>(null);

  // Course lists are loaded once per tab.
  useEffect(() => {
    if (courseId || courses[source]) return;
    let cancelled = false;
    void listPickerCourses(source).then((r) => {
      if (cancelled) return;
      if (r.ok) setCourses((c) => ({ ...c, [source]: r.data }));
      else toast.error(t("loadFailed"));
    });
    return () => {
      cancelled = true;
    };
  }, [source, courseId, courses, t]);

  useEffect(() => {
    if (!courseId) return;
    let cancelled = false;
    void getPickerOutline(classId, courseId).then((r) => {
      if (cancelled) return;
      if (r.ok) setOutline(r.data);
      else {
        toast.error(t("loadFailed"));
        setCourseId(null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [classId, courseId, t]);

  // Opens the lesson for the teacher only; "Make it current" there opens it for the class.
  function open(lessonId: string) {
    setOpeningId(lessonId);
    startOpening(() => {
      router.push(`/classes/${classId}/lessons/${lessonId}`);
      onClose();
    });
  }

  const spinner = (
    <div className="flex justify-center py-10" role="status" aria-label={t("loading")}>
      <Loader2 className="size-6 animate-spin text-muted-foreground" aria-hidden="true" />
    </div>
  );

  if (courseId) {
    // The outline shown belongs to the chosen course; anything else is still loading.
    const current = outline?.course.id === courseId ? outline : null;
    const openModule =
      current?.modules.find((m) => m.lessons.some((l) => l.live))?.id ??
      current?.modules.find((m) => m.lessons.some((l) => l.started && !l.finished))?.id ??
      // A course with one module: nothing to choose, show its lessons.
      (current?.modules.filter((m) => m.lessons.length).length === 1
        ? current.modules.find((m) => m.lessons.length)!.id
        : null);
    return (
      <>
        <DialogHeader>
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit text-muted-foreground"
            onClick={() => setCourseId(null)}
          >
            <ChevronLeft aria-hidden="true" />
            {t("allCourses")}
          </Button>
          <div className="flex items-center gap-3">
            {current && (
              <CourseCover
                path={current.course.coverPath}
                language={current.course.language}
                className="w-24 shrink-0 rounded-lg"
                sizes="6rem"
              />
            )}
            <div className="flex min-w-0 flex-col gap-1 text-left">
              <DialogTitle>{current?.course.title ?? t("pickLesson")}</DialogTitle>
              <DialogDescription>{t("pickLessonHint")}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="-mx-6 min-h-0 flex-1 overflow-y-auto px-6">
          {!current ? (
            spinner
          ) : current.modules.every((m) => m.lessons.length === 0) ? (
            <p className="py-8 text-center text-muted-foreground">{t("noLessonsInCourse")}</p>
          ) : (
            <div className="flex flex-col gap-2 pb-1">
              {current.modules.map((m) =>
                m.lessons.length === 0 ? null : (
                  // Folded like in the library; the module with the lesson going on now
                  // (or one started and not finished) opens by itself.
                  <details key={m.id} open={m.id === openModule} className="group rounded-2xl border p-2">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-1 hover:bg-accent [&::-webkit-details-marker]:hidden">
                      <ChevronRight
                        className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
                        aria-hidden="true"
                      />
                      <h3 className="min-w-0 flex-1 font-semibold break-words">{m.title}</h3>
                      {m.lessons.some((l) => l.finished) && (
                        <span className="flex shrink-0 items-center gap-1 text-sm text-emerald-700">
                          <Check className="size-4" aria-hidden="true" />
                          {m.lessons.filter((l) => l.finished).length}/{m.lessons.length}
                        </span>
                      )}
                      <span className="shrink-0 text-sm text-muted-foreground">{tc("lessonsCount", { count: m.lessons.length })}</span>
                    </summary>
                    <ul className="mt-1 flex flex-col gap-1">
                      {m.lessons.map((l) => (
                        <li key={l.id}>
                          <button
                            type="button"
                            disabled={opening}
                            onClick={() => open(l.id)}
                            className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-accent disabled:opacity-60"
                          >
                            {l.finished ? (
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                                <Check className="size-4" aria-label={t("done")} />
                              </span>
                            ) : l.started ? (
                              <CircleDashed className="size-5 shrink-0 text-amber-600" aria-label={t("notFinished")} />
                            ) : l.isTest ? (
                              <ClipboardCheck className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                            ) : (
                              <FileText className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                            )}
                            <span className="min-w-0 flex-1 break-words">{l.title}</span>
                            {l.live && (
                              <Badge>
                                <Radio aria-hidden="true" />
                                {t("live")}
                              </Badge>
                            )}
                            {opening && openingId === l.id ? (
                              <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </details>
                ),
              )}
            </div>
          )}
        </div>
      </>
    );
  }

  const list = courses[source];
  return (
    <>
      <DialogHeader>
        <DialogTitle>{t("openLesson")}</DialogTitle>
        <DialogDescription>{t("pickCourseHint")}</DialogDescription>
      </DialogHeader>
      <Tabs value={source} onValueChange={(v) => setSource(v as Source)}>
        <TabsList className="w-full">
          <TabsTrigger value="mine">{t("myCourses")}</TabsTrigger>
          <TabsTrigger value="library">{t("library")}</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="-mx-6 min-h-0 flex-1 overflow-y-auto px-6">
        {!list ? (
          spinner
        ) : list.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            {source === "mine" ? t("noMyCourses") : t("noLibraryCourses")}
          </p>
        ) : (
          <ul className="grid gap-3 pb-1 sm:grid-cols-2">
            {list.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setCourseId(c.id)}
                  className="flex h-full w-full flex-col gap-2 rounded-2xl border p-2 text-left transition-colors hover:border-primary/60 hover:bg-accent"
                >
                  <CourseCover path={c.coverPath} language={c.language} sizes="(min-width: 640px) 20rem, 90vw" />
                  <span className="flex flex-col gap-1.5 px-1 pb-1">
                    <span className="line-clamp-2 font-semibold">{c.title}</span>
                    <span className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="secondary">{languageName(c.language, locale)}</Badge>
                      {c.level && <Badge variant="outline">{c.level}</Badge>}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tc("modulesCount", { count: c.moduleCount })} · {tc("lessonsCount", { count: c.lessonCount })}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
