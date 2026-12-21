"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ExerciseViewerProps } from "../../client-types";
import { verdictClass } from "../../result-styles";
import { PartTries } from "../../part-tries";
import { HintTip } from "../../teacher-hint";
import type { GapSelectAnswer, GapSelectContent } from "./schema";

/** Text with a dropdown in each gap; a choice is checked right away. */
export function GapSelectViewer({ content, answer, onAnswer, result, hint }: ExerciseViewerProps<GapSelectContent, GapSelectAnswer>) {
  const t = useTranslations("exercises.gaps");
  const [values, setValues] = useState<Record<string, number>>(answer?.values ?? {});

  return (
    <p className="leading-[2.6] whitespace-pre-wrap">
      {content.parts.map((part, i) => {
        if (part.t === "text") return <span key={i}>{part.text}</span>;
        const n = Number(part.id.slice(1));
        const verdict = result?.parts[part.id];
        const value = values[part.id];
        const right = hint?.values[part.id];
        return (
          <span key={part.id} className="inline-flex items-center gap-1 align-baseline">
          <PartTries part={part.id} />
          <HintTip text={right === undefined ? null : part.options[right]} className="mx-0.5 align-baseline">
          <span className="relative inline-block align-baseline">
            <select
              value={value ?? ""}
              disabled={!onAnswer}
              aria-label={t("gapLabel", { n })}
              aria-invalid={verdict === false || undefined}
              onChange={(e) => {
                const next = { ...values, [part.id]: Number(e.target.value) };
                setValues(next);
                onAnswer?.({ values: next }, { check: true });
              }}
              className={cn(
                "h-10 appearance-none rounded-xl border-2 border-input bg-background py-0 pr-8 pl-3 text-[17px] font-semibold outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:bg-muted/60",
                value === undefined && "text-muted-foreground",
                verdictClass(verdict),
              )}
            >
              <option value="" disabled>
                …
              </option>
              {part.options.map((option, index) => (
                <option key={index} value={index}>
                  {/* The teacher sees the right option marked in the list. */}
                  {right === index ? `✓ ${option}` : option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2 opacity-60" aria-hidden="true" />
          </span>
          </HintTip>
          </span>
        );
      })}
    </p>
  );
}
