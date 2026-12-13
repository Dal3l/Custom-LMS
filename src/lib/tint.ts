// A soft colour of its own for each class / student, so cards in a list are told
// apart at a glance. Always the same for the same id. Full class names are
// written out so Tailwind keeps them.
const TINTS = [
  { icon: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300", edge: "border-t-violet-400" },
  { icon: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300", edge: "border-t-sky-400" },
  { icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300", edge: "border-t-emerald-400" },
  { icon: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300", edge: "border-t-amber-400" },
  { icon: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300", edge: "border-t-rose-400" },
  { icon: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300", edge: "border-t-teal-400" },
  { icon: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300", edge: "border-t-orange-400" },
  { icon: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-300", edge: "border-t-fuchsia-400" },
  { icon: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300", edge: "border-t-indigo-400" },
  { icon: "bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-300", edge: "border-t-lime-500" },
] as const;

export type Tint = (typeof TINTS)[number];

export function tintFor(id: string): Tint {
  // FNV-1a: ids that differ a little still get different colours.
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 0x01000193) >>> 0;
  return TINTS[h % TINTS.length]!;
}
