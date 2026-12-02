import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The LinguaRoom mark: a friendly face sticking its tongue out ("lingua" is
 * Latin for "tongue" — and for "language"). The same drawing is the browser
 * tab icon (src/app/icon.svg).
 */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8 shrink-0", className)} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#465ec4" />
          <stop offset="1" stopColor="#9769dc" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8fab" />
          <stop offset="1" stopColor="#ff5c86" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}b)`} />
      <ellipse cx="22" cy="22" rx="5" ry="6" fill="#fff" />
      <ellipse cx="42" cy="22" rx="5" ry="6" fill="#fff" />
      <circle cx="23.2" cy="23.3" r="2.6" fill="#1f2335" />
      <circle cx="43.2" cy="23.3" r="2.6" fill="#1f2335" />
      <path d="M17 34h30c0 8.3-6.7 13-15 13s-15-4.7-15-13Z" fill="#fff" />
      <path d="M26 39h12v9.5a6 6 0 0 1-12 0Z" fill={`url(#${id}t)`} />
      <path d="M32 41v6.5" stroke="#e2466f" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
