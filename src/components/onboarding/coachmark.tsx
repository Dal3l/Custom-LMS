"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// "Got it" is remembered in this browser; the pointer also goes away by itself
// once the step is done (the page stops showing it).
const storageKey = (userId: string, id: string) => `linguaroom.tour:${userId}:${id}`;
function readDismissed(key: string): boolean {
  try {
    // Automated browsers (end-to-end tests) get no tips, unless a test asks for them.
    if (navigator.webdriver && window.localStorage.getItem("linguaroom.tour.test") !== "1") return true;
    return window.localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
const subscribeStorage = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

type Box = { top: number; left: number; width: number; height: number };
const GAP = 12;
const MARGIN = 12;
const BUBBLE_WIDTH = 280;

/** The first of the targets that is on the page and visible (phones hide some). */
function findTarget(targets: string[]): HTMLElement | null {
  for (const name of targets) {
    for (const el of document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`)) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden") return el;
    }
  }
  return null;
}

/**
 * A pointer for a first-time user: a bubble with an arrow next to the button
 * to press ("Press here to create a class"), and a glow around that button.
 * `targets` are `data-tour` names, the first visible one is pointed at. Hidden
 * while a dialog is open (usually the one the button opened).
 */
export function Coachmark({ id, userId, targets, text }: { id: string; userId: string; targets: string[]; text: string }) {
  const t = useTranslations("tour");
  const key = storageKey(userId, id);
  // On the server and before hydration: nothing, so the page never flickers.
  const dismissed = useSyncExternalStore(subscribeStorage, () => readDismissed(key), () => true);
  const [closed, setClosed] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const off = dismissed || closed;

  // Follows the button as the page scrolls, resizes or changes.
  const targetsKey = targets.join(" ");
  useEffect(() => {
    if (off) return;
    let frame = 0;
    let last = "";
    const tick = () => {
      const dialogOpen = document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]');
      const el = dialogOpen ? null : findTarget(targetsKey.split(" "));
      const r = el?.getBoundingClientRect();
      const next = r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null;
      const sig = JSON.stringify(next);
      if (sig !== last) {
        last = sig;
        setBox(next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [off, targetsKey]);

  if (off || !box) return null;

  function dismiss() {
    try {
      window.localStorage.setItem(key, "1");
    } catch {
      // not remembered: gone until the page is reloaded
    }
    setClosed(true);
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(BUBBLE_WIDTH, vw - MARGIN * 2);
  // A button at the left edge (the lesson's tools column): the tip goes to its
  // right, so it covers no other tools. Otherwise under it, or above it.
  const side = box.width < 120 && box.left < vw * 0.25 && box.left + box.width + GAP + width + MARGIN < vw;
  const centerX = box.left + box.width / 2;
  const left = side ? box.left + box.width + GAP : Math.min(Math.max(MARGIN, centerX - width / 2), vw - width - MARGIN);
  const below = vh - (box.top + box.height) > 150 || box.top < 150;
  const arrowX = Math.min(Math.max(16, centerX - left), width - 16);
  // Side: level with the button's middle, kept on the screen.
  const sideTop = Math.min(Math.max(MARGIN, box.top + Math.min(box.height, 80) / 2 - 40), vh - 180);
  const arrowY = Math.min(Math.max(16, box.top + Math.min(box.height, 80) / 2 - sideTop), 150);
  const place = side
    ? { left, top: sideTop }
    : { left, ...(below ? { top: box.top + box.height + GAP } : { bottom: vh - box.top + GAP }) };

  return createPortal(
    <>
      {/* The glow around the button (clicks go through to it). */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[60] rounded-xl ring-4 ring-primary/60 motion-safe:animate-pulse"
        style={{ top: box.top - 4, left: box.left - 4, width: box.width + 8, height: box.height + 8 }}
      />
      <div
        role="status"
        className="fixed z-[60] flex flex-col gap-2 rounded-2xl bg-primary p-3 text-sm text-primary-foreground shadow-xl"
        style={{ width, ...place }}
      >
        <span
          aria-hidden="true"
          className={cn("absolute size-3 rotate-45 bg-primary", side ? "-left-1.5" : below ? "-top-1.5" : "-bottom-1.5")}
          style={side ? { top: arrowY - 6 } : { left: arrowX - 6 }}
        />
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 leading-snug">{text}</p>
          <button
            type="button"
            className="-m-1 shrink-0 rounded-md p-1 opacity-80 hover:opacity-100"
            aria-label={t("close")}
            onClick={dismiss}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <Button type="button" size="sm" variant="secondary" className="h-7 self-end" onClick={dismiss}>
          {t("gotIt")}
        </Button>
      </div>
    </>,
    document.body,
  );
}
