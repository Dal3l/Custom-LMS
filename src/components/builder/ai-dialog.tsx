"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/navigation";
import {
  aiQuota,
  generateExercises,
  type AiInput,
  type AiResult,
} from "@/features/ai/actions";
import {
  DEFAULT_TYPES,
  LEVELS,
  type AiBlockType,
  type Level,
} from "@/features/ai/options";

const TYPES: AiBlockType[] = [
  "words",
  "text",
  "gaps",
  "choose",
  "drag",
  "quiz",
  "true_false",
  "match",
  "order",
  "sort",
  "write",
];

/**
 * Mount it only while open (`{open && <AiDialog … />}`).
 * "Create with AI": a topic and/or a text → new section(s) of exercises in
 * this lesson. The page reloads afterwards to show them.
 */
export function AiDialog({
  open,
  onOpenChange,
  lessonId,
  part,
  defaultLevel,
  onDone,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lessonId: string;
  part: "lesson" | "homework";
  defaultLevel: string;
  /** Called after new sections were added (the builder reloads). */
  onDone: () => void;
}) {
  const t = useTranslations("ai");
  const [topic, setTopic] = useState("");
  const [source, setSource] = useState("");
  const [level, setLevel] = useState<Level>(
    (LEVELS as readonly string[]).includes(defaultLevel)
      ? (defaultLevel as Level)
      : "A2",
  );
  const [where, setWhere] = useState<AiInput["part"]>(part);
  const [types, setTypes] = useState<AiBlockType[]>(DEFAULT_TYPES);
  const [count, setCount] = useState(6);
  const [instructions, setInstructions] =
    useState<AiInput["instructions"]>("target");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<
    Exclude<AiResult, { ok: true }>["error"] | null
  >(null);
  const [wishes, setWishes] = useState("");
  // The plan's daily limit (0: no AI assistant on this plan) and what's left today.
  const [quota, setQuota] = useState<{ limit: number; left: number } | null>(null);
  const left = quota?.left ?? null;
  const setLeft = (n: number) => setQuota((q) => (q ? { ...q, left: n } : q));

  // The window is mounted when opened, so its fields start fresh each time.
  useEffect(() => {
    void aiQuota().then(setQuota);
  }, []);

  const toggle = (type: AiBlockType, on: boolean) =>
    setTypes((list) => (on ? [...list, type] : list.filter((x) => x !== type)));

  const canSubmit =
    !busy && (topic.trim() || source.trim()) && types.length > 0 && left !== 0;

  async function submit() {
    if (!canSubmit) return;
    setBusy(true);
    setError(null);
    const result = await generateExercises({
      lessonId,
      topic,
      source,
      level,
      part: where,
      types,
      count,
      instructions,
      wishes,
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      if (result.error === "limit") setLeft(0);
      return;
    }
    setLeft(result.left);
    onDone();
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" aria-hidden="true" />
            {t("title")}
          </DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        {quota?.limit === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-xl bg-muted p-4">
            <p className="text-sm">{t("planOnly")}</p>
            <Button asChild size="sm">
              <Link href="/billing">{t("seePlans")}</Link>
            </Button>
          </div>
        ) : (
        <>
        <form
          id="ai-form"
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="ai-topic">{t("topic")}</Label>
            <Input
              id="ai-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={t("topicPlaceholder")}
              maxLength={300}
              disabled={busy}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="ai-source">{t("source")}</Label>
            <Textarea
              id="ai-source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder={t("sourcePlaceholder")}
              maxLength={8000}
              rows={4}
              disabled={busy}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="ai-wishes">{t("wishes")}</Label>
            <Textarea
              id="ai-wishes"
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              placeholder={t("wishesPlaceholder")}
              maxLength={1000}
              rows={2}
              disabled={busy}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="ai-level">{t("level")}</Label>
              <NativeSelect
                id="ai-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as Level)}
                disabled={busy}
              >
                {LEVELS.map((l) => (
                  <NativeSelectOption key={l} value={l}>
                    {l}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="ai-count">{t("count")}</Label>
              <NativeSelect
                id="ai-count"
                value={String(count)}
                onChange={(e) => setCount(Number(e.target.value))}
                disabled={busy}
              >
                {[3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                  <NativeSelectOption key={n} value={String(n)}>
                    {n}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="ai-where">{t("where")}</Label>
              <NativeSelect
                id="ai-where"
                value={where}
                onChange={(e) => setWhere(e.target.value as AiInput["part"])}
                disabled={busy}
              >
                <NativeSelectOption value="lesson">
                  {t("whereLesson")}
                </NativeSelectOption>
                <NativeSelectOption value="homework">
                  {t("whereHomework")}
                </NativeSelectOption>
                <NativeSelectOption value="both">
                  {t("whereBoth")}
                </NativeSelectOption>
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="ai-instructions">{t("instructions")}</Label>
              <NativeSelect
                id="ai-instructions"
                value={instructions}
                onChange={(e) =>
                  setInstructions(e.target.value as AiInput["instructions"])
                }
                disabled={busy}
              >
                <NativeSelectOption value="target">
                  {t("instructionsTarget")}
                </NativeSelectOption>
                <NativeSelectOption value="ru">
                  {t("instructionsRu")}
                </NativeSelectOption>
                <NativeSelectOption value="en">
                  {t("instructionsEn")}
                </NativeSelectOption>
                <NativeSelectOption value="kk">
                  {t("instructionsKk")}
                </NativeSelectOption>
              </NativeSelect>
            </div>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-medium">{t("types")}</legend>
            <div className="grid grid-cols-2 gap-2">
              {TYPES.map((type) => (
                <label key={type} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={types.includes(type)}
                    onCheckedChange={(on) => toggle(type, on === true)}
                    disabled={busy}
                  />
                  {t(`type.${type}`)}
                </label>
              ))}
            </div>
          </fieldset>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
            >
              {t(`errors.${error}`)}
            </p>
          )}
          {busy && (
            <p className="text-sm text-muted-foreground">{t("working")}</p>
          )}
        </form>

        <DialogFooter className="items-center gap-3 sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {quota === null ? "" : t("left", { left: quota.left, limit: quota.limit })}
          </p>
          <Button type="submit" form="ai-form" disabled={!canSubmit}>
            {busy ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles aria-hidden="true" />
            )}
            {t("create")}
          </Button>
        </DialogFooter>
        </>
        )}
      </DialogContent>
    </Dialog>
  );
}
