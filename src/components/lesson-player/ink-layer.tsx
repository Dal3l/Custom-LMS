"use client";

import type { RealtimeChannel } from "@supabase/supabase-js";
import { Brush, Check, Eraser, Highlighter, PenLine, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ToolButton } from "@/components/classes/lesson-tools";
import { Button } from "@/components/ui/button";
import {
  addPoint,
  cleanStrokes,
  INK_COLORS,
  INK_WIDTHS,
  MARKER_FACTOR,
  MAX_STROKES,
  strokePath,
  strokesHit,
  type InkTool,
  type Stroke,
} from "@/features/live/ink";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type Mode = InkTool | "eraser";

type InkContextValue = {
  strokes: (exerciseId: string) => Stroke[];
  /** the teacher may draw (students only see) */
  canDraw: boolean;
  drawing: boolean;
  setDrawing: (on: boolean) => void;
  mode: Mode;
  setMode: (mode: Mode) => void;
  color: string;
  setColor: (color: string) => void;
  width: number;
  setWidth: (width: number) => void;
  change: (exerciseId: string, next: Stroke[]) => void;
  /** the exercises on screen now ("Erase all" clears them) */
  mounted: React.RefObject<Set<string>>;
};

const InkContext = createContext<InkContextValue | null>(null);
export const useInk = () => useContext(InkContext);

/**
 * Drawings over the exercises of a class lesson. The teacher draws (saved, and
 * sent live to the class); students see the teacher's drawing.
 */
export function InkProvider({
  classId,
  isTeacher,
  initial,
  children,
}: {
  classId: string;
  isTeacher: boolean;
  initial: Record<string, unknown>;
  children: React.ReactNode;
}) {
  const [supabase] = useState(() => createClient());
  const [ink, setInk] = useState(() => new Map(Object.entries(initial).map(([id, s]) => [id, cleanStrokes(s)])));
  const [drawing, setDrawing] = useState(false);
  const [mode, setMode] = useState<Mode>("pen");
  const [color, setColor] = useState<string>(INK_COLORS[0]);
  const [width, setWidth] = useState<number>(INK_WIDTHS[1]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const mounted = useRef(new Set<string>());

  // Students: the teacher's drawing arrives live.
  useEffect(() => {
    if (isTeacher) return;
    let channel: RealtimeChannel | null = null;
    let cancelled = false;
    void (async () => {
      await supabase.realtime.setAuth();
      if (cancelled) return;
      channel = supabase
        .channel(`ink:${classId}:${crypto.randomUUID()}`)
        .on("postgres_changes", { event: "*", schema: "public", table: "class_ink", filter: `class_id=eq.${classId}` }, (change) => {
          const row = (change.eventType === "DELETE" ? change.old : change.new) as { exercise_id?: string; strokes?: unknown };
          if (!row?.exercise_id) return;
          setInk((prev) => new Map(prev).set(row.exercise_id!, change.eventType === "DELETE" ? [] : cleanStrokes(row.strokes)));
        })
        .subscribe();
    })();
    return () => {
      cancelled = true;
      if (channel) void supabase.removeChannel(channel);
    };
  }, [supabase, classId, isTeacher]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => clearTimeout(t));
  }, []);

  const change = useCallback(
    (exerciseId: string, next: Stroke[]) => {
      if (!isTeacher) return;
      setInk((prev) => new Map(prev).set(exerciseId, next));
      const old = timers.current.get(exerciseId);
      if (old) clearTimeout(old);
      // Saved a moment after the last stroke (a few strokes in a row: one save).
      timers.current.set(
        exerciseId,
        setTimeout(function run(attempt = 0) {
          timers.current.delete(exerciseId);
          void (async () => {
            const strokes = next.slice(-MAX_STROKES);
            const { data, error } = await supabase
              .from("class_ink")
              .update({ strokes })
              .eq("class_id", classId)
              .eq("exercise_id", exerciseId)
              .select("exercise_id");
            const failed =
              error ?? (data?.length ? null : (await supabase.from("class_ink").insert({ class_id: classId, exercise_id: exerciseId, strokes })).error);
            if (failed && attempt < 3) timers.current.set(exerciseId, setTimeout(() => run(attempt + 1), 1500 * (attempt + 1)));
          })();
        }, 300),
      );
    },
    [supabase, classId, isTeacher],
  );

  const value = useMemo<InkContextValue>(
    () => ({
      strokes: (id) => ink.get(id) ?? [],
      canDraw: isTeacher,
      drawing: isTeacher && drawing,
      setDrawing,
      mode,
      setMode,
      color,
      setColor,
      width,
      setWidth,
      change,
      mounted,
    }),
    [ink, isTeacher, drawing, mode, color, width, change],
  );

  return (
    <InkContext.Provider value={value}>
      {children}
      {value.drawing && <InkToolbar />}
    </InkContext.Provider>
  );
}

/**
 * The drawing on one exercise card: shown to everyone; while the teacher draws,
 * it catches the pen (and the page under it waits).
 */
export function InkLayer({ exerciseId }: { exerciseId: string }) {
  const ink = useInk();
  const box = useRef<SVGSVGElement>(null);
  const [current, setCurrent] = useState<Stroke | null>(null);
  const erasing = useRef(false);

  const mounted = ink?.mounted;
  useEffect(() => {
    if (!mounted) return;
    const set = mounted.current;
    set.add(exerciseId);
    return () => void set.delete(exerciseId);
  }, [mounted, exerciseId]);

  if (!ink) return null;
  const strokes = ink.strokes(exerciseId);
  const active = ink.drawing;
  if (!active && strokes.length === 0) return null;

  const at = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, size: { width: r.width, height: r.height } };
  };
  const erase = (e: React.PointerEvent) => {
    const { x, y, size } = at(e);
    const hit = strokesHit(ink.strokes(exerciseId), x, y, size);
    if (hit.size) ink.change(exerciseId, ink.strokes(exerciseId).filter((s) => !hit.has(s.id)));
  };

  const shown = current ? [...strokes, current] : strokes;
  return (
    <svg
      ref={box}
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-ink-layer={exerciseId}
      className={cn(
        "absolute inset-0 z-10 size-full overflow-visible rounded-2xl",
        active ? "cursor-crosshair touch-none ring-2 ring-primary/30" : "pointer-events-none",
      )}
      onPointerDown={
        active
          ? (e) => {
              if (e.button !== 0) return;
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              if (ink.mode === "eraser") {
                erasing.current = true;
                erase(e);
                return;
              }
              const { x, y, size } = at(e);
              setCurrent({
                id: crypto.randomUUID().slice(0, 12),
                tool: ink.mode,
                color: ink.color,
                width: ink.width,
                points: addPoint([], x, y, size),
              });
            }
          : undefined
      }
      onPointerMove={
        active
          ? (e) => {
              if (erasing.current) return erase(e);
              if (!current) return;
              const { x, y, size } = at(e);
              const points = addPoint(current.points, x, y, size);
              if (points !== current.points) setCurrent({ ...current, points });
            }
          : undefined
      }
      onPointerUp={
        active
          ? () => {
              erasing.current = false;
              if (current) ink.change(exerciseId, [...ink.strokes(exerciseId), current].slice(-MAX_STROKES));
              setCurrent(null);
            }
          : undefined
      }
      onPointerCancel={() => {
        erasing.current = false;
        setCurrent(null);
      }}
    >
      {shown.map((s) => (
        <path
          key={s.id}
          d={strokePath(s.points)}
          fill="none"
          stroke={s.color}
          strokeWidth={s.tool === "marker" ? s.width * MARKER_FACTOR : s.width}
          strokeOpacity={s.tool === "marker" ? 0.35 : 1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** "Draw" in the lesson's tools (the teacher). */
export function InkTool() {
  const t = useTranslations("ink");
  const ink = useInk();
  if (!ink?.canDraw) return null;
  return (
    <ToolButton label={t("draw")} pressed={ink.drawing} onClick={() => ink.setDrawing(!ink.drawing)}>
      <Brush aria-hidden="true" />
    </ToolButton>
  );
}

/** While drawing: pen / marker / eraser, colour, thickness, "Erase all", "Done". */
function InkToolbar() {
  const t = useTranslations("ink");
  const ink = useInk()!;
  const modes: { id: Mode; icon: typeof PenLine }[] = [
    { id: "pen", icon: PenLine },
    { id: "marker", icon: Highlighter },
    { id: "eraser", icon: Eraser },
  ];
  return createPortal(
    <div
      role="toolbar"
      aria-label={t("toolbar")}
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-2xl border bg-popover p-1.5 shadow-xl"
    >
      {modes.map(({ id, icon: Icon }) => (
        <Button
          key={id}
          type="button"
          size="icon"
          variant={ink.mode === id ? "default" : "ghost"}
          aria-label={t(id)}
          title={t(id)}
          aria-pressed={ink.mode === id}
          onClick={() => ink.setMode(id)}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
      <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />
      <div className="flex items-center gap-1" role="group" aria-label={t("color")}>
        {INK_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={t(`colors.${c.slice(1)}` as "colors.e11d48")}
            title={t(`colors.${c.slice(1)}` as "colors.e11d48")}
            aria-pressed={ink.color === c}
            onClick={() => {
              ink.setColor(c);
              if (ink.mode === "eraser") ink.setMode("pen");
            }}
            className={cn("size-7 rounded-full border-2 border-background ring-offset-1", ink.color === c ? "ring-2 ring-primary" : "ring-1 ring-border")}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />
      <div className="flex items-center gap-1" role="group" aria-label={t("width")}>
        {INK_WIDTHS.map((w, i) => (
          <Button
            key={w}
            type="button"
            size="icon"
            variant={ink.width === w ? "secondary" : "ghost"}
            aria-label={t(`widths.${i}` as "widths.0")}
            title={t(`widths.${i}` as "widths.0")}
            aria-pressed={ink.width === w}
            onClick={() => ink.setWidth(w)}
          >
            <span className="rounded-full bg-foreground" style={{ width: w + 3, height: w + 3 }} aria-hidden="true" />
          </Button>
        ))}
      </div>
      <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label={t("clear")}
        title={t("clear")}
        onClick={() => ink.mounted.current.forEach((id) => ink.strokes(id).length && ink.change(id, []))}
      >
        <Trash2 aria-hidden="true" />
      </Button>
      <Button type="button" size="sm" onClick={() => ink.setDrawing(false)}>
        <Check aria-hidden="true" />
        {t("done")}
      </Button>
    </div>,
    document.body,
  );
}
