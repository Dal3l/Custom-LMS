"use client";

import { RotateCcw, RotateCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ExerciseViewerProps } from "../../client-types";
import { Caption } from "../../caption-input";
import { mediaUrl, type MediaFile } from "../../media";
import { registerAudio, seekAudio } from "./active-audio";
import { PLAYBACK_RATES, type AudioContent } from "./schema";

/** Browser audio player (play, seek, volume) plus "−5 s / +5 s" and speed buttons. */
export function AudioPlayer({ file }: { file: MediaFile }) {
  const t = useTranslations("exercises.audio");
  const audio = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState<number>(1);
  // Known to the lesson's tools, which can seek it from anywhere on the page.
  useEffect(() => (audio.current ? registerAudio(audio.current) : undefined), []);

  function choose(next: number) {
    setRate(next);
    if (audio.current) audio.current.playbackRate = next;
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-muted/40 p-2 sm:flex-row sm:items-center">
      <audio
        ref={audio}
        controls
        preload="metadata"
        src={mediaUrl(file.path)}
        // Grows sideways only next to the speed buttons; stacked on phones it keeps its height.
        className="h-12 w-full min-w-0 sm:flex-1"
        aria-label={file.name}
        onLoadedMetadata={(e) => (e.currentTarget.playbackRate = rate)}
      />
      <div className="flex shrink-0 items-center justify-between gap-1 sm:justify-end">
      <div className="flex gap-1" role="group" aria-label={t("seek")}>
        <Button type="button" size="sm" variant="ghost" aria-label={t("back5")} title={t("back5")} onClick={() => audio.current && seekAudio(audio.current, -1)}>
          <RotateCcw aria-hidden="true" />5
        </Button>
        <Button type="button" size="sm" variant="ghost" aria-label={t("forward5")} title={t("forward5")} onClick={() => audio.current && seekAudio(audio.current, 1)}>
          5<RotateCw aria-hidden="true" />
        </Button>
      </div>
      <div className="flex gap-1" role="group" aria-label={t("speed")}>
        {PLAYBACK_RATES.map((r) => (
          <Button
            key={r}
            type="button"
            size="sm"
            variant={r === rate ? "default" : "ghost"}
            aria-pressed={r === rate}
            onClick={() => choose(r)}
            className="tabular-nums"
          >
            {r}×
          </Button>
        ))}
      </div>
      </div>
    </div>
  );
}

export function AudioViewer({ content }: ExerciseViewerProps<AudioContent>) {
  if (!content.file) return null;
  return (
    <div className="flex flex-col gap-2">
      <AudioPlayer file={content.file} />
      <Caption text={content.caption} />
    </div>
  );
}
