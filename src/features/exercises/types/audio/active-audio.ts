/**
 * The listenings on the page, so the lesson's tools can seek the one in use
 * ("−5 s", "play", "+5 s") without scrolling back up to it: the one played
 * last, or else the first on the page.
 */
const SEEK_SECONDS = 5;

const players = new Set<HTMLAudioElement>();
let current: HTMLAudioElement | null = null;
let version = 0;
const listeners = new Set<() => void>();

function emit() {
  version++;
  listeners.forEach((l) => l());
}

export function subscribeAudio(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Changes whenever a player comes, goes, plays or pauses. */
export const audioVersion = () => version;

/** A player on the page; returns the clean-up. */
export function registerAudio(el: HTMLAudioElement): () => void {
  players.add(el);
  const onPlay = () => {
    current = el;
    emit();
  };
  el.addEventListener("play", onPlay);
  el.addEventListener("pause", emit);
  el.addEventListener("ended", emit);
  emit();
  return () => {
    el.removeEventListener("play", onPlay);
    el.removeEventListener("pause", emit);
    el.removeEventListener("ended", emit);
    players.delete(el);
    if (current === el) current = null;
    emit();
  };
}

export function activeAudio(): HTMLAudioElement | null {
  if (current && players.has(current)) return current;
  return (
    [...players].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))[0] ?? null
  );
}

/** Moves by `direction` × 5 seconds, within the recording. */
export function seekAudio(el: HTMLAudioElement, direction: 1 | -1) {
  const end = Number.isFinite(el.duration) ? el.duration : Infinity;
  el.currentTime = Math.min(end, Math.max(0, el.currentTime + direction * SEEK_SECONDS));
}

export function togglePlay(el: HTMLAudioElement) {
  if (el.paused) void el.play().catch(() => {});
  else el.pause();
}
