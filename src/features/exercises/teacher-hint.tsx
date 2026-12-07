"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// The teacher's quiet hints in exercises (see ExerciseViewerProps.hint): only
// the teacher's view gets the right answers, so nothing here reaches students.

/** A light green mark on the right option, item or group. */
export const HINT_MARK = "border-emerald-400 bg-emerald-50";
/** The same, for things that already have their own colours (a chosen option). */
export const HINT_RING = "ring-2 ring-emerald-400 ring-offset-1";

/** Below this line (px from the top) the lesson's sticky headers would cover a hint. */
const HEADERS = 140;
const GAP = 4;

/**
 * Shows `text` in a small green bubble above `children` while it is hovered,
 * focused or tapped — or below them when there's no room above. The bubble is
 * drawn on top of the whole page (not inside the exercise card), so the card's
 * edges can't cut a long hint off, and it follows its anchor when the page scrolls.
 */
export function HintTip({ text, className, children }: { text?: string | null; className?: string; children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const open = Boolean(text) && (hover || focus);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const el = tip.current;
      if (!a || !el) return;
      const h = el.offsetHeight;
      const w = el.offsetWidth;
      const roomAbove = a.top - HEADERS;
      const roomBelow = window.innerHeight - a.bottom;
      const above = roomAbove >= h + GAP || roomAbove > roomBelow;
      // Whole on the screen, even when there's room neither above nor below.
      const top = Math.max(GAP, Math.min(above ? a.top - h - GAP : a.bottom + GAP, window.innerHeight - h - GAP));
      const left = Math.min(Math.max(8, a.left + a.width / 2 - w / 2), window.innerWidth - w - 8);
      el.style.top = `${top}px`;
      el.style.left = `${left}px`;
      el.style.visibility = "visible";
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, text]);

  if (!text) return <>{children}</>;
  return (
    // Focusable, so a tap shows the hint on touch screens (no hover there).
    <span
      ref={anchor}
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocus(false)}
      className={cn("relative inline-flex outline-none", className)}
    >
      {children}
      {open &&
        createPortal(
          <span
            ref={tip}
            role="tooltip"
            style={{ visibility: "hidden" }}
            className="pointer-events-none fixed top-0 left-0 z-50 block w-max max-w-[min(28rem,90vw)] rounded-md bg-emerald-600 px-2 py-0.5 text-sm leading-snug font-medium whitespace-pre-line text-white shadow-md"
          >
            {text}
          </span>,
          document.body,
        )}
    </span>
  );
}

/**
 * Which item the pointer is on (or which one has focus): the closest element
 * with a data-hint attribute. Spread `handlers` on the exercise's outer element.
 */
export function useHintHover() {
  const [active, setActive] = useState<string | null>(null);
  const pick = (e: React.SyntheticEvent) => {
    const el = e.target instanceof Element ? e.target.closest("[data-hint]") : null;
    setActive(el?.getAttribute("data-hint") ?? null);
  };
  return {
    active,
    handlers: {
      onPointerOver: pick,
      onPointerDown: pick,
      // A finger "leaves" right after a tap: the tapped item stays lit until the next tap.
      onPointerLeave: (e: React.PointerEvent) => e.pointerType !== "touch" && setActive(null),
      onFocus: pick,
    },
  };
}
