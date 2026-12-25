// Live agent chat with the FleetArabia CRM (owner 2026-12-25), server side only.
//
// After the visitor's details reach the CRM (app/api/chat-lead), the CRM returns a chat key and the
// lead or ticket number. The www server then talks to the CRM's web chat on the visitor's behalf, so the
// secret account code never reaches the browser:
//
//   GET  <base>/status                 {"agents_online": bool, "agent_name": "Sara" | null}
//   POST <base>/send     {message}     {"message": {id, from, name, text, at}}
//   GET  <base>/messages?after=<id>    {"messages": [...], "status": "OPEN" | "CLOSED"}
//   POST <base>/feedback {score, comment}   score 0-10, recorded by the CRM as NPS
//
// <base> is https://<CRM host>/api/public/crm/web-chat/<account code>, taken from FA_CRM_WEBFORM_URL.
// Every call carries the chat key in the X-Chat-Key header. Off unless FA_CRM_LIVE_CHAT=1, so the
// chat keeps working as a form until the CRM side is live.

const TIMEOUT_MS = 8000;

export const CHAT_KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;

export type LiveMessage = { id: number; from: "visitor" | "agent" | "system"; name: string | null; text: string; at: string | null };

export function liveChatBase(): string | null {
  const url = process.env.FA_CRM_WEBFORM_URL ?? "";
  // https only; plain http just for a stand-in CRM on this computer during checks.
  const match = url.match(/^(https:\/\/[^/]+|http:\/\/localhost:\d+)\/api\/public\/crm\/omnichannel\/webform\/([A-Za-z0-9_-]+)$/);
  return match ? `${match[1]}/api/public/crm/web-chat/${match[2]}` : null;
}

export function liveChatOn(): boolean {
  return process.env.FA_CRM_LIVE_CHAT === "1" && liveChatBase() !== null;
}

// One call to the CRM. Never throws: an unreachable CRM is a 502 with a message the visitor can read.
export async function crmChat(
  path: string,
  { method = "GET", key, body }: { method?: "GET" | "POST"; key: string; body?: unknown }
): Promise<{ status: number; data: Record<string, unknown> }> {
  const base = liveChatBase();
  if (!base) return { status: 503, data: { error: "Live chat is not available right now." } };
  try {
    const response = await fetch(`${base}${path}`, {
      method,
      headers: { "Content-Type": "application/json", "X-Chat-Key": key },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    return { status: response.status, data };
  } catch (error) {
    console.error("FleetArabia CRM live chat could not be reached:", error);
    return { status: 502, data: { error: "We couldn't reach our team just now. Please try again." } };
  }
}

const str = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : null);

// Only the fields the chat box shows; anything else the CRM sends stays on the server.
export function cleanMessage(raw: unknown): LiveMessage | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as Record<string, unknown>;
  const id = Number(m.id);
  const from = m.from === "agent" || m.from === "system" ? m.from : m.from === "visitor" ? "visitor" : null;
  const text = str(m.text, 4000);
  if (!Number.isInteger(id) || id <= 0 || !from || !text) return null;
  return { id, from, name: str(m.name, 60), text, at: str(m.at, 40) };
}
