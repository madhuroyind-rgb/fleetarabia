import { NextResponse } from "next/server";
import { CHAT_KEY_RE, cleanMessage, crmChat, liveChatOn } from "@/lib/crm-live-chat";

// The browser's side of the live agent chat (components/ChatLauncher.tsx). Relays to the CRM
// (lib/crm-live-chat.ts) so the CRM's account code stays on this server.
//   GET  /api/live-chat/messages?after=<id>   new messages and whether the agent closed the chat
//   POST /api/live-chat/send      {message}
//   POST /api/live-chat/feedback  {score 0-10, comment}

const NO_STORE = { "Cache-Control": "no-store" };
const MESSAGE_MAX = 2000;
const COMMENT_MAX = 1000;

// Best-effort, per-instance throttle per chat, on top of the CRM's own limits.
const SENDS_PER_WINDOW = 30;
const WINDOW_MS = 10 * 60 * 1000;
const recentSends = new Map<string, number[]>();

function tooMany(key: string) {
  const now = Date.now();
  const hits = (recentSends.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recentSends.set(key, hits);
  if (recentSends.size > 5000) {
    for (const [k, times] of recentSends) if (times.every((t) => now - t >= WINDOW_MS)) recentSends.delete(k);
  }
  return hits.length > SENDS_PER_WINDOW;
}

const reply = (data: Record<string, unknown>, status = 200) => NextResponse.json(data, { status, headers: NO_STORE });

function chatKey(request: Request): string | null {
  const key = request.headers.get("x-chat-key")?.trim() ?? "";
  return CHAT_KEY_RE.test(key) ? key : null;
}

const errorOf = (data: Record<string, unknown>, fallback: string) =>
  typeof data.error === "string" ? data.error : typeof data.detail === "string" ? data.detail : fallback;

export async function GET(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action !== "messages" || !liveChatOn()) return reply({ error: "Not found." }, 404);
  const key = chatKey(request);
  if (!key) return reply({ error: "This chat has ended. Start a new one." }, 410);
  const after = Math.max(0, Math.floor(Number(new URL(request.url).searchParams.get("after")) || 0));

  const { status, data } = await crmChat(`/messages?after=${after}`, { key });
  if (status !== 200) return reply({ error: errorOf(data, "We couldn't load the chat.") }, status);
  const messages = (Array.isArray(data.messages) ? data.messages : []).map(cleanMessage).filter(Boolean);
  return reply({ messages, status: data.status === "CLOSED" ? "CLOSED" : "OPEN" });
}

export async function POST(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if ((action !== "send" && action !== "feedback") || !liveChatOn()) return reply({ error: "Not found." }, 404);
  const key = chatKey(request);
  if (!key) return reply({ error: "This chat has ended. Start a new one." }, 410);
  if (tooMany(key)) return reply({ error: "You're sending messages very quickly. Please wait a moment." }, 429);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid request body." }, 400);
  }

  if (action === "send") {
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) return reply({ error: "Type your message." }, 400);
    if (message.length > MESSAGE_MAX) return reply({ error: `Please keep a message under ${MESSAGE_MAX} characters.` }, 400);
    const { status, data } = await crmChat("/send", { method: "POST", key, body: { message } });
    if (status !== 200 && status !== 201) return reply({ error: errorOf(data, "Your message wasn't sent. Please try again.") }, status);
    return reply({ message: cleanMessage(data.message) });
  }

  const score = Number(body.score);
  if (!Number.isInteger(score) || score < 0 || score > 10) return reply({ error: "Choose a score from 0 to 10." }, 400);
  const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, COMMENT_MAX) : "";
  const { status, data } = await crmChat("/feedback", { method: "POST", key, body: { score, comment } });
  if (status !== 200 && status !== 201) return reply({ error: errorOf(data, "Your feedback wasn't saved. Please try again.") }, status);
  return reply({ ok: true });
}
