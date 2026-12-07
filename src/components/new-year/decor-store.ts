"use client";

import { useSyncExternalStore } from "react";

// The New Year decorations' settings, kept in this browser: shown or hidden,
// lights on or off, how many gifts are in the sleigh.

const KEYS = { hidden: "linguaroom.ny.hidden", lights: "linguaroom.ny.lightsOff", gifts: "linguaroom.ny.gifts" } as const;
const listeners = new Set<() => void>();

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // not kept: works until the page is closed
  }
  memory[key] = value;
  listeners.forEach((fn) => fn());
}
const memory: Record<string, string> = {};
const get = (key: string) => memory[key] ?? read(key);

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** The decorations are up from 1 December to 15 January. */
export function isHolidaySeason(now: Date = new Date()): boolean {
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 15);
}

export function useDecor() {
  const hidden = useSyncExternalStore(subscribe, () => get(KEYS.hidden) === "1", () => true);
  const lightsOn = useSyncExternalStore(subscribe, () => get(KEYS.lights) !== "1", () => true);
  const gifts = useSyncExternalStore(subscribe, () => Number(get(KEYS.gifts) ?? 0) || 0, () => 0);
  return {
    hidden,
    lightsOn,
    gifts,
    setHidden: (v: boolean) => write(KEYS.hidden, v ? "1" : "0"),
    toggleLights: () => write(KEYS.lights, lightsOn ? "1" : "0"),
    addGift: () => write(KEYS.gifts, String(gifts + 1)),
  };
}
