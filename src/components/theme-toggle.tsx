"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

/** Where the chosen theme is kept (this browser only). Read before the page paints: see THEME_SCRIPT. */
const KEY = "linguaroom.theme";

/**
 * Runs in <head> before the page paints, so the dark theme doesn't flash
 * light: the saved choice, or the device's setting when nothing was chosen.
 */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${KEY}");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const isDark = () => document.documentElement.classList.contains("dark");

/** Whether the dark theme is on, and a switch (the button and the account menu on phones). */
export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return { dark, toggle: toggleTheme };
}

function toggleTheme() {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
      // not saved: works until the page is closed
    }
    listeners.forEach((fn) => fn());
}

/** The sun / moon button: switches between the light and the dark theme. */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { dark, toggle } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      className={className}
      onClick={toggle}
      aria-label={dark ? t("toLight") : t("toDark")}
      title={dark ? t("toLight") : t("toDark")}
    >
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}
