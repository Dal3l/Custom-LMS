"use client";

import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { activeAudio, audioVersion, seekAudio, subscribeAudio, togglePlay } from "@/features/exercises/types/audio/active-audio";
import { ToolButton } from "./lesson-tools";

/**
 * The listening of the open section, from the tools: back 5 s, play / pause,
 * forward 5 s — no need to scroll up to the player while doing the tasks.
 * Shown only when the section has a recording.
 */
export function ListeningTool() {
  const t = useTranslations("exercises.audio");
  useSyncExternalStore(subscribeAudio, audioVersion, () => 0);
  const el = typeof window === "undefined" ? null : activeAudio();
  if (!el) return null;
  const playing = !el.paused;
  return (
    // data-keep-open: on phones the tools list stays open between taps.
    <div className="contents" data-keep-open>
      {/* Set apart from the other tools (not in the phone's list, where each has its name). */}
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-border max-xl:h-6 max-xl:w-px max-md:hidden" />
      <ToolButton label={t("back5")} onClick={() => seekAudio(el, -1)}>
        <RotateCcw aria-hidden="true" />
      </ToolButton>
      <ToolButton label={playing ? t("pause") : t("play")} pressed={playing} onClick={() => togglePlay(el)}>
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </ToolButton>
      <ToolButton label={t("forward5")} onClick={() => seekAudio(el, 1)}>
        <RotateCw aria-hidden="true" />
      </ToolButton>
    </div>
  );
}
