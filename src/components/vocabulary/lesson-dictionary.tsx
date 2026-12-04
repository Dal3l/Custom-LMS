"use client";

import { ArrowRight, ChevronDown, GraduationCap, Library, Loader2, Plus, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { ClassStudent } from "@/features/classes/queries";
import { STEPS } from "@/features/trainer/session";
import {
  addWord,
  deleteWord,
  lessonTrainerWords,
  listPanelWords,
  type PanelWord,
  type TrainerWord,
} from "@/features/vocabulary/actions";
import { canLookUp, type Lookup } from "@/features/vocabulary/lookup";
import type { WordPlace } from "@/features/vocabulary/schemas";
import { isTranslatable, translationTarget } from "@/features/vocabulary/translate";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LearnSession } from "./learn-session";
import { SpeakButton } from "./speak-button";

/** The language chosen in the translation popup (same key), when the interface is in the lesson's language. */
const TARGET_KEY = "linguaroom.translateTo";
function savedTarget(): string | null {
  try {
    return window.localStorage.getItem(TARGET_KEY);
  } catch {
    return null;
  }
}

type Found = { term: string; variants: string[]; transcription: string; audioUrl: string | null };

/**
 * The lesson's Dictionary: type a word → its translations right away, "+" on
 * one of them (or on your own) puts it into the dictionary. Below: all of the
 * student's words (being learned / learned), and "Learn words" (the student's trainer; the teacher opens
 * it on the students' screens).
 */
export function DictionaryPanel({
  open,
  onOpenChange,
  initialTerm,
  place,
  students,
  viewing,
  onLearn,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** the teacher's side: the student whose dictionary is shown first */
  viewing?: string | null;
  /** a word to look up right away (e.g. chosen elsewhere) */
  initialTerm: string;
  place: WordPlace & { lessonId: string; classId: string };
  /** the teacher's side: the class's students */
  students?: ClassStudent[];
  /** "Learn words"; null hides the button */
  onLearn: (() => void) | null;
}) {
  const t = useTranslations("vocabulary.panel");
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 sm:max-w-sm" data-word-popup>
        <SheetHeader>
          <SheetTitle>{t("title")}</SheetTitle>
          <SheetDescription>{students ? t("hintTeacher") : t("hintStudent")}</SheetDescription>
        </SheetHeader>
        {/* New fields each time it opens. */}
        {open && <PanelBody initialTerm={initialTerm} place={place} students={students} viewing={viewing} onLearn={onLearn} />}
      </SheetContent>
    </Sheet>
  );
}

function PanelBody({
  initialTerm,
  place,
  students,
  viewing,
  onLearn,
}: {
  initialTerm: string;
  place: WordPlace & { lessonId: string; classId: string };
  students?: ClassStudent[];
  viewing?: string | null;
  onLearn: (() => void) | null;
}) {
  const t = useTranslations("vocabulary.panel");
  const locale = useLocale();
  const forTeacher = students !== undefined;
  const [query, setQuery] = useState(initialTerm);
  const [found, setFound] = useState<Found | null>(null);
  const [looking, setLooking] = useState(false);
  const [own, setOwn] = useState("");
  const [to, setTo] = useState<Set<string>>(() => new Set(students?.map((s) => s.id) ?? []));
  const [words, setWords] = useState<PanelWord[] | null>(null);
  const [tab, setTab] = useState<"learning" | "learned">("learning");
  const [pending, startTransition] = useTransition();
  const studentCount = students?.length ?? 0;
  // The teacher looks at one student's dictionary at a time.
  const [who, setWho] = useState<string | undefined>(() =>
    students?.some((s) => s.id === viewing) ? (viewing ?? undefined) : students?.[0]?.id,
  );

  const reload = useCallback(async () => {
    if (forTeacher && !who) return setWords([]);
    const r = await listPanelWords({ lessonId: place.lessonId, classId: place.classId, studentId: who });
    setWords(r.ok ? r.data : []);
  }, [place.lessonId, place.classId, who, forTeacher]);

  const lookUp = useCallback(
    async (raw: string) => {
      const term = raw.replace(/\s+/g, " ").trim();
      if (!isTranslatable(term)) return;
      setLooking(true);
      setOwn("");
      const target = translationTarget(locale, place.language, place.language === locale ? savedTarget() : null);
      const get = async <T,>(url: string): Promise<T | null> => {
        try {
          const r = await fetch(url);
          return r.ok ? ((await r.json()) as T) : null;
        } catch {
          return null;
        }
      };
      const [tr, lookup] = await Promise.all([
        target !== place.language
          ? get<{ variants: string[] }>(`/api/translate?term=${encodeURIComponent(term)}&from=${place.language}&to=${target}`)
          : Promise.resolve(null),
        canLookUp(place.language) ? get<Lookup>(`/api/dictionary?term=${encodeURIComponent(term)}&lang=${place.language}`) : Promise.resolve(null),
      ]);
      setFound({ term, variants: tr?.variants ?? [], transcription: lookup?.transcription ?? "", audioUrl: lookup?.audioUrl ?? null });
      setLooking(false);
    },
    [locale, place.language],
  );

  useEffect(() => {
    // Loads the lesson's words, and looks up a word passed in when opening.
    void (async () => {
      await reload();
      if (initialTerm) await lookUp(initialTerm);
    })();
  }, [reload, lookUp, initialTerm]);

  function add(translation: string) {
    if (!found) return;
    startTransition(async () => {
      const r = await addWord({
        fields: {
          term: found.term,
          translation: translation.trim(),
          transcription: found.transcription,
          example: "",
          audioUrl: found.audioUrl,
        },
        place,
        studentIds: forTeacher ? [...to] : undefined,
      });
      if (!r.ok) return void toast.error(t("failed"));
      if (r.data.added === 0) toast.info(t("alreadyThere", { term: found.term }));
      else toast.success(forTeacher ? t("addedForStudents", { term: found.term, count: r.data.added }) : t("added", { term: found.term }));
      setFound(null);
      setQuery("");
      setOwn("");
      await reload();
    });
  }

  function remove(word: PanelWord) {
    startTransition(async () => {
      const r = await deleteWord(word.id);
      if (!r.ok) return void toast.error(t("cantRemove"));
      await reload();
    });
  }

  const canLearn = (words ?? []).some((w) => w.translation.trim());
  const shown = (words ?? []).filter((w) => w.learned === (tab === "learned"));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pb-4">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void lookUp(query);
        }}
      >
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (found) setFound(null);
          }}
          placeholder={t("addPlaceholder")}
          aria-label={t("addPlaceholder")}
          maxLength={200}
          lang={place.language}
          autoFocus={!initialTerm}
        />
        <Button type="submit" size="icon" aria-label={t("translate")} disabled={looking || !isTranslatable(query)}>
          {looking ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </Button>
      </form>

      {found && (
        <div className="flex flex-col gap-1 rounded-xl border bg-card p-2 shadow-sm" role="group" aria-label={t("variants", { term: found.term })}>
          <div className="flex items-center gap-1 px-1">
            <span className="min-w-0 truncate font-semibold" lang={place.language}>
              {found.term}
            </span>
            {found.transcription && <span className="shrink-0 text-muted-foreground">{found.transcription}</span>}
            <SpeakButton term={found.term} language={place.language} audioUrl={found.audioUrl} />
          </div>
          {found.variants.length === 0 && <p className="px-1 text-sm text-muted-foreground">{t("noVariants")}</p>}
          {found.variants.map((v) => (
            <button
              key={v}
              type="button"
              disabled={pending || (forTeacher && to.size === 0)}
              onClick={() => add(v)}
              aria-label={t("addVariant", { variant: v })}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-accent disabled:opacity-60"
            >
              <span className="min-w-0 flex-1">{v}</span>
              <Plus className="size-4 shrink-0 text-primary" aria-hidden="true" />
            </button>
          ))}
          <form
            className="flex items-center gap-1 px-1"
            onSubmit={(e) => {
              e.preventDefault();
              if (own.trim()) add(own);
            }}
          >
            <Input
              value={own}
              onChange={(e) => setOwn(e.target.value)}
              placeholder={t("ownVariant")}
              aria-label={t("ownVariant")}
              maxLength={500}
              className="h-9"
              autoFocus={found.variants.length === 0}
            />
            <Button type="submit" variant="ghost" size="icon" aria-label={t("addOwn")} disabled={pending || !own.trim() || (forTeacher && to.size === 0)}>
              <Plus aria-hidden="true" />
            </Button>
          </form>
          {forTeacher && studentCount > 1 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" size="sm" className="mx-1 self-start">
                  {to.size === studentCount ? t("toAll") : t("toSome", { count: to.size })}
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {students!.map((s) => (
                  <DropdownMenuCheckboxItem
                    key={s.id}
                    checked={to.has(s.id)}
                    onSelect={(e) => e.preventDefault()}
                    onCheckedChange={(v) => {
                      const next = new Set(to);
                      if (v) next.add(s.id);
                      else next.delete(s.id);
                      setTo(next);
                    }}
                  >
                    {s.fullName || t("noName")}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {forTeacher && studentCount === 0 && <p className="px-1 text-xs text-muted-foreground">{t("noStudents")}</p>}
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col gap-2">
        {forTeacher && studentCount > 1 && (
          <NativeSelect
            value={who ?? ""}
            onChange={(e) => {
              setWords(null);
              setWho(e.target.value);
            }}
            aria-label={t("whoseWords")}
            className="w-full"
          >
            {students!.map((s) => (
              <NativeSelectOption key={s.id} value={s.id}>
                {t("wordsOf", { name: s.fullName || t("noName") })}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}
        <div role="tablist" aria-label={t("words")} className="flex gap-1 rounded-full bg-muted p-1">
          {(["learning", "learned"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cn(
                "flex-1 rounded-full px-3 py-1 text-sm transition-colors",
                tab === k ? "bg-background font-semibold shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(k, { count: (words ?? []).filter((w) => w.learned === (k === "learned")).length })}
            </button>
          ))}
        </div>
        {words === null ? (
          <Loader2 className="size-4 animate-spin text-muted-foreground" aria-hidden="true" />
        ) : shown.length === 0 ? (
          <p className="text-sm text-muted-foreground">{tab === "learning" ? t("emptyLearning") : t("emptyLearned")}</p>
        ) : (
          <ul className="-mx-1 flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label={t("words")}>
            {shown.map((w) => (
              <li key={w.id} className="flex items-center gap-1 border-b px-1 py-1.5 last:border-b-0">
                <SpeakButton term={w.term} language={w.language} audioUrl={w.audioUrl} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium" lang={w.language}>
                    {w.term}
                  </span>
                  <span className="truncate text-sm text-muted-foreground">{w.translation || "—"}</span>
                </span>
                {w.here && <span className="shrink-0 rounded-full bg-primary/10 px-2 text-xs text-primary">{t("thisLesson")}</span>}
                {w.removable && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="shrink-0 text-muted-foreground"
                    aria-label={t("remove", { term: w.term })}
                    disabled={pending}
                    onClick={() => remove(w)}
                  >
                    <X aria-hidden="true" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex gap-2 border-t pt-3">
        {!forTeacher && (
          <Button asChild variant="outline" className="flex-1">
            <Link href="/vocabulary">
              <Library aria-hidden="true" />
              {t("allWords")}
            </Link>
          </Button>
        )}
        {onLearn && (
          <Button className="flex-1" disabled={!canLearn} onClick={onLearn}>
            <GraduationCap aria-hidden="true" />
            {t("learn")}
          </Button>
        )}
      </div>
      {forTeacher && onLearn && <p className="text-xs text-muted-foreground">{t("learnTeacherHint")}</p>}
    </div>
  );
}

/**
 * "Learn words" for the student in a lesson: the trainer over the whole screen
 * with up to 10 words not learned yet (this lesson's first; when all are
 * learned — a review).
 */
export function LessonTrainer({
  open,
  onClose,
  lessonId,
  classId,
}: {
  open: boolean;
  onClose: () => void;
  lessonId: string;
  classId: string;
}) {
  if (!open) return null;
  return createPortal(<TrainerBody lessonId={lessonId} classId={classId} onClose={onClose} />, document.body);
}

function TrainerBody({ lessonId, classId, onClose }: { lessonId: string; classId: string; onClose: () => void }) {
  const t = useTranslations("vocabulary.panel");
  const [data, setData] = useState<{ kind: "learn" | "review"; words: TrainerWord[]; pool: TrainerWord[] } | null | "failed">(null);

  useEffect(() => {
    let cancelled = false;
    void lessonTrainerWords({ lessonId, classId }).then((r) => !cancelled && setData(r.ok ? r.data : "failed"));
    return () => {
      cancelled = true;
    };
  }, [lessonId, classId]);

  const words = data && data !== "failed" ? data.words : [];

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background p-4 sm:p-8" role="dialog" aria-label={t("learn")}>
      <div className="mb-4 flex justify-end">
        {(data === null || data === "failed" || words.length === 0) && (
          <Button variant="ghost" size="icon" aria-label={t("close")} onClick={onClose}>
            <X aria-hidden="true" />
          </Button>
        )}
      </div>
      {data === null ? (
        <Loader2 className="mx-auto size-6 animate-spin text-muted-foreground" aria-hidden="true" />
      ) : data === "failed" || words.length === 0 ? (
        <p className={cn("mx-auto max-w-sm text-center", data === "failed" ? "text-destructive" : "text-muted-foreground")}>
          {data === "failed" ? t("failed") : t("nothingToLearn")}
        </p>
      ) : (
        <LearnSession kind={data.kind} words={words} steps={STEPS} pool={data.pool} onExit={onClose} />
      )}
    </div>
  );
}
