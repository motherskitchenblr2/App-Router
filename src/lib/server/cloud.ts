import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { ChatMessage } from "@/lib/ai/types";

/**
 * OPT-IN cloud bridge. Uses the app's injected XAI_API_KEY (present in both
 * preview and the deployed app). It is the app owner's personal key: every
 * call spends their quota, so this is NEVER called automatically — only when
 * the user explicitly picks the cloud model, and capped with max_tokens.
 *
 * The key is the owner's money, so both server functions sit behind
 * `authMiddleware` (same-site + verified user) and `xaiChat` also carries a
 * per-user, per-instance call cap. Tune the two constants if the quota allows.
 */
const CLOUD_MODEL = "grok-4.5";

const RATE_LIMIT_MAX_CALLS = 20;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_MESSAGES = 200;
const MAX_MESSAGE_CHARS = 32_000;

// ponytail: per-instance sliding window. A cold start resets it, so treat this
// as abuse damping, not a billing guarantee — move to Redis/KV if it matters.
const callLog = new Map<string, number[]>();

function takeCallSlot(userId: string): boolean {
  const now = Date.now();
  const recent = (callLog.get(userId) ?? []).filter(
    (at) => now - at < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX_CALLS) return false;
  callLog.set(userId, [...recent, now]);
  return true;
}

function sanitizeMessages(messages: ChatMessage[]): ChatMessage[] | null {
  if (!Array.isArray(messages) || messages.length === 0) return null;
  if (messages.length > MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const m of messages) {
    if (!m || typeof m.content !== "string") return null;
    if (m.content.length > MAX_MESSAGE_CHARS) return null;
    if (m.role !== "user" && m.role !== "assistant" && m.role !== "system") {
      return null;
    }
    out.push({ role: m.role, content: m.content });
  }
  return out;
}

export const xaiStatus = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async () => {
    const configured = Boolean(process.env.XAI_API_KEY);
    return {
      configured,
      model: CLOUD_MODEL,
      warning: "This uses the app owner's paid xAI key — your prompt leaves this device.",
    };
  });

export const xaiChat = createServerFn({ method: "POST" })
  .validator(
    (input: { messages: ChatMessage[]; maxTokens?: number }) => input,
  )
  .middleware([authMiddleware])
  .handler(async ({ context, data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false as const, error: "Cloud AI is not configured on this deployment." };
    }
    if (!takeCallSlot(context.userId)) {
      return {
        ok: false as const,
        error: "Cloud AI rate limit reached — try again later or use a local model.",
      };
    }
    const messages = sanitizeMessages(data.messages);
    if (!messages) {
      return { ok: false as const, error: "Invalid chat request." };
    }
    const maxTokens = Math.min(
      Math.max(Number(data.maxTokens) || 512, 1),
      1024,
    );
    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: CLOUD_MODEL,
          messages,
          max_tokens: maxTokens,
          stream: false,
        }),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        return { ok: false as const, error: `Cloud API error ${res.status}: ${detail.slice(0, 160)}` };
      }
      const body = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = body.choices?.[0]?.message?.content ?? "";
      return {
        ok: true as const,
        text,
        warning: "This response was generated using the app owner's paid xAI key — your conversation left this device.",
      };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Cloud request failed",
      };
    }
  });
