import "server-only";

// Google's Gemini through its OpenAI-style address (the key goes in the
// usual "Authorization: Bearer" header). Free tier: limited requests per day,
// and Google may use what is sent to improve its products — only words and
// lesson sentences are sent, never personal data.
const URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

type Message = { role: "system" | "user"; content: string };

/** True when a Gemini key is set (otherwise the free service is used). */
export const hasGemini = () => Boolean(process.env.GEMINI_API_KEY);

/**
 * Asks Gemini for a JSON answer following `schema`; its text, or null on any
 * problem (no key, the daily limit, an error, too slow).
 */
export async function askGemini(messages: Message[], schema: object, timeoutMs = 12_000): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0,
        messages,
        response_format: { type: "json_schema", json_schema: { name: "answer", schema } },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

// Lesson generation needs a stronger model than short translations. If one is
// busy (503) or out of its daily quota (429), the next one is tried.
const LESSON_MODELS = (process.env.GEMINI_LESSON_MODELS || "gemini-3.8-flash,gemini-3.5-flash,gemini-3.1-flash-lite")
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);

export type GeminiFailure = "no_key" | "busy" | "error";

/**
 * A long JSON answer (a lesson draft). Gives the text, or why it failed:
 * "busy" when every model is overloaded or out of quota.
 */
export async function generateWithGemini(
  messages: Message[],
  schema: object,
  timeoutMs = 55_000,
): Promise<{ ok: true; text: string } | { ok: false; reason: GeminiFailure }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { ok: false, reason: "no_key" };
  const deadline = Date.now() + timeoutMs;
  let reason: GeminiFailure = "error";
  for (const [i, model] of LESSON_MODELS.entries()) {
    const left = deadline - Date.now();
    if (left < 5_000) break;
    // A busy model can hang for a long time: give it at most 25 s, so the next
    // one still has a chance (the last one may use all the time left).
    const attemptMs = i === LESSON_MODELS.length - 1 ? left : Math.min(left, 25_000);
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          temperature: 0.7,
          // Short "thinking": about 3× fewer tokens (cheaper) and much faster,
          // with no visible loss for writing exercises.
          reasoning_effort: "low",
          messages,
          response_format: { type: "json_schema", json_schema: { name: "lesson", schema } },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(attemptMs),
      });
      if (response.status === 429 || response.status === 503 || response.status === 404) {
        reason = "busy";
        continue;
      }
      if (!response.ok) return { ok: false, reason: "error" };
      const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const text = data.choices?.[0]?.message?.content;
      return text ? { ok: true, text } : { ok: false, reason: "error" };
    } catch {
      // Too slow (timed out) or a network error: try the next model.
      reason = "busy";
    }
  }
  return { ok: false, reason };
}
