"use client";

import { isHolidaySeason, useDecor } from "./decor-store";

/**
 * A Santa hat on the logo's face for the holidays (like a search engine's
 * holiday logo): a red cap flopping to the side with a pompom, and a white
 * fur brim sitting straight on the head above the eyes. Sized to the logo
 * mark (2rem); hidden together with the garland.
 */
export function SantaHat() {
  const { hidden } = useDecor();
  if (hidden || !isHolidaySeason()) return null;
  return (
    <svg
      viewBox="0 0 60 44"
      className="pointer-events-none absolute -top-[1.2rem] -left-[0.3rem] h-[1.73rem] w-[2.36rem] -rotate-6 drop-shadow-[0_1px_1px_rgb(0_0_0/0.18)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="santa-hat-red" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e8344a" />
          <stop offset="1" stopColor="#b8182d" />
        </linearGradient>
      </defs>
      <path d="M10 33 C11 20 19 8 33 6 C43 4.5 51 9 54 18 C55 21 54.5 24 53 26 C51 21 47 17 42 17 C44 22 46 28 47 33 Z" fill="url(#santa-hat-red)" />
      <path d="M33 6 C40 5.5 46 8 49 13" fill="none" stroke="#ff6b7c" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <circle cx="53" cy="27" r="5.6" fill="#fff" stroke="#dfe3ee" strokeWidth="1" />
      <rect x="4" y="29" width="48" height="12" rx="6" fill="#fff" stroke="#dfe3ee" strokeWidth="1" />
      <path d="M10 33.5 q3 -1.5 6 0 M22 35 q3 -1.5 6 0 M34 33.5 q3 -1.5 6 0" fill="none" stroke="#e8ebf3" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
