"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { createPortal } from "react-dom";
import { isHolidaySeason, useDecor } from "./decor-store";

const COLORS = ["#ff5c86", "#ffd23f", "#4cc9f0", "#7bd389", "#b388ff"];
const BULBS = 48;
const FLAKES = 46;

/**
 * New Year decorations along the bottom of the top bar (1 Dec – 15 Jan):
 * a garland — a click on any bulb switches it on or off — and a little fir
 * tree: a click lights its star and lets it snow over the screen for a moment.
 * Hidden from the account menu.
 */
export function NewYearDecor() {
  const t = useTranslations("newYear");
  const { hidden, lightsOn, toggleLights } = useDecor();
  const [snow, setSnow] = useState(0);

  if (hidden || !isHolidaySeason()) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-full z-10 h-5 select-none">
      {/* The wire with the bulbs hanging from it. */}
      <div className="ny-wire absolute inset-x-0 top-0 flex h-4 overflow-hidden max-sm:[&>span:nth-child(odd)]:hidden" onClick={toggleLights}>
        {Array.from({ length: BULBS }, (_, i) => (
          <span key={i} className="flex w-12 shrink-0 justify-center pt-[5px]">
            <span
              className={lightsOn ? "ny-bulb ny-bulb-on" : "ny-bulb"}
              style={{ "--c": COLORS[i % COLORS.length], animationDelay: `${(i % 7) * 0.35}s` } as React.CSSProperties}
            />
          </span>
        ))}
      </div>
      <button type="button" className="sr-only" onClick={toggleLights}>
        {lightsOn ? t("lightsOff") : t("lightsOn")}
      </button>

      {/* The tree: a click makes it snow. */}
      <button
        type="button"
        onClick={() => setSnow((n) => n + 1)}
        aria-label={t("snow")}
        title={t("snow")}
        className="ny-tree pointer-events-auto absolute top-2 right-4 max-sm:right-2"
        data-lit={snow > 0 || undefined}
        key={`tree-${snow}`}
      >
        <svg viewBox="0 0 32 40" className="h-9 w-7" aria-hidden="true">
          <path className="ny-star" d="M16 0.5l2 4.3 4.6.5-3.4 3.1 1 4.6L16 10.7l-4.2 2.3 1-4.6-3.4-3.1 4.6-.5z" />
          <path d="M16 9 L6 21 H11 L4 30 H10 L3 37 H29 L22 30 H28 L21 21 H26 Z" fill="#2f9e6a" />
          <rect x="14" y="36" width="4" height="4" rx="1" fill="#8a5a3c" />
          <circle cx="12" cy="24" r="1.6" fill="#ff5c86" />
          <circle cx="19" cy="20" r="1.4" fill="#ffd23f" />
          <circle cx="20" cy="31" r="1.6" fill="#4cc9f0" />
          <circle cx="11" cy="33" r="1.4" fill="#b388ff" />
        </svg>
      </button>
      {snow > 0 && createPortal(<Snowfall key={snow} />, document.body)}
    </div>
  );
}

/** Snowflakes falling over the whole screen for a few seconds (they don't catch clicks). */
function Snowfall() {
  const [flakes] = useState(() =>
    Array.from({ length: FLAKES }, () => ({
      left: Math.random() * 100,
      size: 8 + Math.random() * 12,
      delay: Math.random() * 1.6,
      duration: 3.2 + Math.random() * 2.4,
      drift: (Math.random() - 0.5) * 120,
    })),
  );
  return (
    <div className="ny-snow pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="ny-flake"
          style={
            {
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
