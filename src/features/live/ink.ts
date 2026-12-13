// The teacher's drawing over exercises in a class lesson: strokes of a pen or a
// marker. Points are shares of the exercise card (0…1 across, 0…1 down), so the
// drawing stays on the same place of the card on every screen size.

export type InkTool = "pen" | "marker";
export type Stroke = { id: string; tool: InkTool; color: string; width: number; points: number[] };

export const INK_COLORS = ["#e11d48", "#2563eb", "#16a34a", "#111827", "#f59e0b"] as const;
export const INK_WIDTHS = [2, 4, 8] as const;
/** The marker is wider than the pen of the same size, and see-through. */
export const MARKER_FACTOR = 4;
export const MAX_STROKES = 300;
export const MAX_POINTS = 1500;

const round = (n: number) => Math.round(n * 10000) / 10000;

/** Strokes read from the database or the network: anything odd is dropped. */
export function cleanStrokes(value: unknown): Stroke[] {
  if (!Array.isArray(value)) return [];
  const out: Stroke[] = [];
  for (const s of value.slice(0, MAX_STROKES)) {
    if (!s || typeof s !== "object") continue;
    const { id, tool, color, width, points } = s as Record<string, unknown>;
    if (typeof id !== "string" || (tool !== "pen" && tool !== "marker")) continue;
    if (typeof color !== "string" || !(INK_COLORS as readonly string[]).includes(color)) continue;
    if (typeof width !== "number" || !(INK_WIDTHS as readonly number[]).includes(width)) continue;
    if (!Array.isArray(points) || points.length < 2 || points.length % 2 !== 0) continue;
    if (!points.every((p) => typeof p === "number" && Number.isFinite(p) && p >= -0.1 && p <= 1.1)) continue;
    out.push({ id: id.slice(0, 40), tool, color, width, points: (points as number[]).slice(0, MAX_POINTS * 2).map(round) });
  }
  return out;
}

/** Adds a point unless it is next to the last one (in pixels of the card). */
export function addPoint(points: number[], x: number, y: number, size: { width: number; height: number }): number[] {
  const n = points.length;
  if (n >= MAX_POINTS * 2) return points;
  if (n >= 2) {
    const dx = (x - points[n - 2]!) * size.width;
    const dy = (y - points[n - 1]!) * size.height;
    if (dx * dx + dy * dy < 4) return points;
  }
  return [...points, round(x), round(y)];
}

/** Strokes the eraser at (x, y) touches: any point or segment within `radius` pixels. */
export function strokesHit(strokes: Stroke[], x: number, y: number, size: { width: number; height: number }, radius = 10): Set<string> {
  const hit = new Set<string>();
  const px = x * size.width;
  const py = y * size.height;
  for (const s of strokes) {
    const reach = radius + (s.tool === "marker" ? s.width * MARKER_FACTOR : s.width) / 2;
    for (let i = 0; i < s.points.length; i += 2) {
      const ax = s.points[i]! * size.width;
      const ay = s.points[i + 1]! * size.height;
      const bx = (s.points[i + 2] ?? s.points[i]!) * size.width;
      const by = (s.points[i + 3] ?? s.points[i + 1]!) * size.height;
      if (distanceToSegment(px, py, ax, ay, bx, by) <= reach) {
        hit.add(s.id);
        break;
      }
    }
  }
  return hit;
}

function distanceToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** An SVG path through the points (shares of the card) on a 1×1 canvas. */
export function strokePath(points: number[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0]} ${points[1]}`;
  // A single dot still shows: a tiny line to itself.
  if (points.length === 2) return `${d}L${points[0]! + 0.0001} ${points[1]}`;
  for (let i = 2; i < points.length; i += 2) d += `L${points[i]} ${points[i + 1]}`;
  return d;
}
