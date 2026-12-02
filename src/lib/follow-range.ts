"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps something (a popup, a small toolbar) next to selected text: calls
 * `onMove` with the text's place on the screen whenever it changes — after
 * scrolling (of the page or of any inner area) or when the page moves around
 * it (e.g. a live lesson adds something above). Runs only while `range` is set.
 */
export function useFollowRange(range: Range | null, onMove: (rect: DOMRect) => void) {
  const callback = useRef(onMove);
  useEffect(() => {
    callback.current = onMove;
  });
  useEffect(() => {
    if (!range) return;
    let frame = 0;
    let last = "";
    const tick = () => {
      const r = range.getBoundingClientRect();
      const key = `${r.top}|${r.left}|${r.bottom}|${r.width}`;
      if (key !== last) {
        last = key;
        callback.current(r);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [range]);
}

/** The text is gone (removed from the page) or completely off the screen. */
export function isLost(r: DOMRect): boolean {
  return (r.width === 0 && r.height === 0) || r.bottom < 0 || r.top > window.innerHeight;
}
