"use client";

import { Search, TableProperties, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ToolButton } from "@/components/classes/lesson-tools";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IRREGULAR_VERBS, searchVerbs, type IrregularVerb } from "@/features/irregular-verbs/data";
import { SpeakButton } from "./speak-button";

/**
 * The "Irregular verbs" tool in an English lesson: a list at the side of the
 * screen (it doesn't cover the lesson, the lesson can go on with it open).
 */
export function IrregularVerbsTool() {
  const t = useTranslations("irregularVerbs");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    // The panel takes the place of the lesson's sections list on the right (they would show through around it).
    document.documentElement.dataset.sidePanel = "open";
    return () => {
      document.removeEventListener("keydown", onKey);
      delete document.documentElement.dataset.sidePanel;
    };
  }, [open]);

  return (
    <>
      <ToolButton label={t("title")} pressed={open} onClick={() => setOpen((o) => !o)}>
        <TableProperties aria-hidden="true" />
      </ToolButton>
      {open && createPortal(<VerbsPanel onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function VerbsPanel({ onClose }: { onClose: () => void }) {
  const t = useTranslations("irregularVerbs");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const verbs = searchVerbs(query);
  const translation = (v: IrregularVerb) => (locale === "kk" ? v.kk : locale === "ru" ? v.ru : null);

  return (
    <aside
      role="complementary"
      aria-label={t("title")}
      // Words in here are not translated by the lesson's selection popup.
      data-word-popup
      className="fixed inset-x-2 bottom-2 z-40 flex max-h-[60svh] flex-col rounded-2xl border bg-popover shadow-xl sm:inset-x-auto sm:top-16 sm:right-3 sm:bottom-3 sm:max-h-none sm:w-80"
    >
      <div className="flex items-center gap-2 border-b p-3 pb-2">
        <h2 className="flex-1 font-bold">{t("title")}</h2>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={t("close")} onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <div className="relative px-3 pt-2">
        <Search className="pointer-events-none absolute top-1/2 left-6 mt-1 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          aria-label={t("search")}
          className="pl-9"
          autoFocus
        />
      </div>
      <p className="px-3 pt-2 text-xs text-muted-foreground">{t("count", { count: verbs.length, total: IRREGULAR_VERBS.length })}</p>
      <ul className="min-h-0 flex-1 overflow-y-auto px-1.5 py-1" aria-label={t("title")}>
        {verbs.map((v) => (
          <li key={v.v1} className="flex items-start gap-1 rounded-xl px-1.5 py-2 hover:bg-accent/60">
            <div className="grid min-w-0 flex-1 grid-cols-3 gap-x-2" lang="en">
              <span className="font-bold break-words">{v.v1}</span>
              <span className="break-words">{v.v2}</span>
              <span className="break-words">{v.v3}</span>
              {translation(v) && <span className="col-span-3 text-sm text-muted-foreground" lang={locale}>{translation(v)}</span>}
            </div>
            <SpeakButton term={`${v.v1}, ${v.v2.replace("/", ", ")}, ${v.v3.replace("/", ", ")}`} language="en" />
          </li>
        ))}
        {verbs.length === 0 && <li className="p-3 text-sm text-muted-foreground">{t("nothing")}</li>}
      </ul>
    </aside>
  );
}
