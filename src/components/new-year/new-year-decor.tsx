"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { isHolidaySeason, useDecor } from "./decor-store";

const COLORS = ["#ff5c86", "#ffd23f", "#4cc9f0", "#7bd389", "#b388ff"];
const BULBS = 48;

/**
 * New Year decorations along the bottom of the top bar (1 Dec – 15 Jan):
 * a garland — a click on any bulb switches it on or off — and Santa's sleigh
 * with a gift to toss into it. Hidden from the account menu.
 */
export function NewYearDecor() {
  const t = useTranslations("newYear");
  const { hidden, lightsOn, toggleLights, gifts, addGift } = useDecor();
  const [flying, setFlying] = useState(false);
  const [bump, setBump] = useState(0);
  const gift = useRef<HTMLButtonElement>(null);
  const sleigh = useRef<HTMLSpanElement>(null);
  const [dx, setDx] = useState(0);

  if (hidden || !isHolidaySeason()) return null;

  function toss() {
    if (flying) return;
    const g = gift.current?.getBoundingClientRect();
    const s = sleigh.current?.getBoundingClientRect();
    setDx(g && s ? s.left + s.width / 2 - (g.left + g.width / 2) : 80);
    setFlying(true);
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-full z-10 h-5 select-none" aria-hidden={false}>
      {/* The wire with the bulbs hanging from it. */}
      <div
        className="ny-wire absolute inset-x-0 top-0 flex h-4 overflow-hidden max-sm:[&>span:nth-child(odd)]:hidden"
        onClick={toggleLights}
      >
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

      {/* Santa's sleigh, and a gift to toss into it. */}
      <div className="pointer-events-auto absolute top-3 right-4 flex items-end gap-16 max-sm:right-2 max-sm:gap-10">
        <button
          ref={gift}
          type="button"
          onClick={toss}
          aria-label={t("toss")}
          title={t("toss")}
          className={flying ? "ny-gift ny-gift-flying" : "ny-gift"}
          style={{ "--dx": `${dx}px` } as React.CSSProperties}
          onAnimationEnd={() => {
            setFlying(false);
            addGift();
            setBump((n) => n + 1);
          }}
        >
          🎁
        </button>
        <span
          ref={sleigh}
          key={bump}
          className={bump ? "ny-sleigh ny-sleigh-bump" : "ny-sleigh"}
          title={t("gifts", { count: gifts })}
          role="img"
          aria-label={t("gifts", { count: gifts })}
        >
          🛷
          {gifts > 0 && <span className="ny-count">{gifts}</span>}
        </span>
      </div>
    </div>
  );
}
