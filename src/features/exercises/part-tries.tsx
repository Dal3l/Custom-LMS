"use client";

import { createContext, useContext } from "react";
import { useTranslations } from "next-intl";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/** A part's earlier wrong tries, as text (see describe-part.ts). */
export type PartTriesInfo = { tries: string[]; revealed: boolean };

/**
 * Given only in the teacher's view of a student's answer: the student's wrong
 * tries per part. Viewers put a <PartTries> mark to the left of each part.
 */
export const PartTriesContext = createContext<Record<string, PartTriesInfo> | null>(null);

export function useHasPartTries() {
  return useContext(PartTriesContext) !== null;
}

/**
 * A small red mark "✗2" next to a part the student got wrong before; a click
 * shows those answers. Nothing when the student made no mistakes there.
 */
export function PartTries({ part, className }: { part: string; className?: string }) {
  const all = useContext(PartTriesContext);
  const t = useTranslations("player.tries");
  const info = all?.[part];
  if (!info || info.tries.length === 0) return null;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={t("open", { count: info.tries.length })}
          title={t("open", { count: info.tries.length })}
          className={cn(
            "inline-flex h-5 shrink-0 items-center rounded-full bg-red-100 px-1.5 align-middle text-xs leading-none font-bold text-red-700 tabular-nums hover:bg-red-200",
            className,
          )}
        >
          ✗{info.tries.length}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto max-w-72 text-sm leading-normal" align="start">
        <p className="mb-1 text-xs font-medium text-muted-foreground">{t("before")}</p>
        <ol className="flex flex-col gap-0.5">
          {info.tries.map((x, i) => (
            <li key={i} className="text-red-700 line-through decoration-red-400/70">
              {x}
            </li>
          ))}
        </ol>
        {info.revealed && <p className="mt-2 text-xs text-muted-foreground">{t("revealed")}</p>}
      </PopoverContent>
    </Popover>
  );
}
