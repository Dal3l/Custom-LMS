"use client";

import { isHolidaySeason, useDecor } from "./decor-store";

/**
 * A Santa hat on the logo's face for the holidays (like a search engine's
 * holiday logo). Sits over the logo mark; hidden together with the garland.
 */
export function SantaHat() {
  const { hidden } = useDecor();
  if (hidden || !isHolidaySeason()) return null;
  return (
    <svg viewBox="0 0 40 30" className="ny-hat pointer-events-none absolute -top-3.5 -left-2 w-8" aria-hidden="true">
      <path d="M5 22 C9 8 19 2 30 6 C34 8 36 13 37 18 L33 19 C31 14 27 11 22 12 C16 13 13 18 12 22 Z" fill="#e0314b" />
      <path d="M20 6 C26 3 32 5 34 10" fill="none" stroke="#b81f36" strokeWidth="1.2" opacity=".5" />
      <rect x="2" y="20" width="16" height="7" rx="3.5" fill="#fff" stroke="#e6e8f0" strokeWidth=".8" />
      <circle cx="36" cy="20" r="4" fill="#fff" stroke="#e6e8f0" strokeWidth=".8" />
    </svg>
  );
}
