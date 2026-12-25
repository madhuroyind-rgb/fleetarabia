import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL_RE, normalizePhone } from "@/lib/phone";
import { CHAT_KEY_RE, crmChat, liveChatOn } from "@/lib/crm-live-chat";

// The "Talk to FleetArabia" chat (components/ChatLauncher.tsx): what the visitor is looking for
// (area + option + optional details), then name, email and mobile. Sent to sales@ like the contact
// form, and (owner 2026-12-25) made a lead in the FleetArabia CRM, company 6, at the same time.
const MAX_LENGTH = { name: 120, email: 200, phone: 40, area: 80, option: 80, details: 1000, page: 200 };

// Best-effort, per-instance throttle, the same as app/api/contact/route.ts.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recentRequests.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  hits.push(now);
  recentRequests.set(ip, hits);
  if (recentRequests.size > 5000) {
    for (const [key, times] of recentRequests) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) recentRequests.delete(key);
    }
  }
  return hits.length > RATE_LIMIT;
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

// kind: "Support" is an existing customer asking for help; every other area is a sales enquiry.
type Chat = { name: string; email: string; phone: string; area: string; option: string; details: string; page: string; kind: "SALES" | "SUPPORT" };

// One line for the CRM's message field and the email subject, e.g. "SALES: FleetArabia OneCloud ERP / Fuel management".
const topicOf = (chat: Chat) => `${chat.kind}: ${[chat.area, chat.option].filter(Boolean).join(" / ") || "General"}`;

// The FleetArabia CRM's web form address, with its secret account code, set in Hostinger as
// FA_CRM_WEBFORM_URL. Not set: the chat only emails, as before. The CRM makes the lead and
// rings the salesperson. `ok` when the CRM confirmed it has the chat; with the live agent chat on
// (lib/crm-live-chat.ts) the CRM also returns the chat key and the lead or ticket number.
type CrmResult = { ok: boolean; chatKey?: string; ref?: string };

async function sendToCrm(chat: Chat): Promise<CrmResult> {
  const url = process.env.FA_CRM_WEBFORM_URL;
  if (!url) return { ok: false };
  const live = liveChatOn();
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submission_id: randomUUID(),
        name: chat.name,
        email: chat.email,
        mobile: chat.phone,
        message: [topicOf(chat), chat.details].filter(Boolean).join(" — "),
        landing_page: chat.page,
        source: "WEBSITE",
        medium: "chat",
        // Only with the live chat on, so today's lead form is sent exactly as the CRM expects it.
        ...(live ? { kind: chat.kind, area: chat.area, option: chat.option, details: chat.details, live_chat: true } : {}),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean; status?: string; chat_key?: unknown; lead_no?: unknown; ticket_no?: unknown;
    };
    if (response.ok && data.success === true) {
      const chatKey = live && typeof data.chat_key === "string" && CHAT_KEY_RE.test(data.chat_key) ? data.chat_key : undefined;
      const ref = [data.ticket_no, data.lead_no].find((v): v is string => typeof v === "string" && v.length > 0 && v.length < 40);
      return { ok: true, chatKey, ref };
    }
    console.error("FleetArabia CRM did not take the chat:", response.status, data.status ?? "");
  } catch (error) {
    console.error("FleetArabia CRM could not be reached:", error);
  }
  return { ok: false };
}

// Is someone from the team online to take this chat? Asked only once the CRM has made the lead or ticket.
async function agentStatus(chatKey: string): Promise<{ agentsOnline: boolean; agentName: string | null }> {
  const { status, data } = await crmChat("/status", { key: chatKey });
  const name = typeof data.agent_name === "string" && data.agent_name.trim() ? data.agent_name.trim().slice(0, 40) : null;
  return { agentsOnline: status === 200 && data.agents_online === true, agentName: name };
}

// The email to sales@. True when Resend took it.
async function sendEmail(chat: Chat): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  // Fixed on purpose (owner, 2026-12-15): every enquiry goes to sales@.
  const toEmail = "sales@fleetarabia.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; chat enquiries cannot be emailed.");
    return false;
  }
  const { error } = await new Resend(apiKey).emails.send({
    from: `FleetArabia Website <${fromEmail}>`,
    to: [toEmail],
    replyTo: chat.email,
    subject: `Website Chat ${topicOf(chat)} — ${chat.name}`,
    text: [
      `Name: ${chat.name}`,
      `Email: ${chat.email}`,
      `Mobile: ${chat.phone}`,
      `Type: ${chat.kind === "SUPPORT" ? "Support request (existing customer)" : "Sales enquiry"}`,
      `Looking for: ${chat.area || "Not chosen"}`,
      `Option: ${chat.option || "Not chosen"}`,
      `Details: ${chat.details || "None given"}`,
      `Page: ${chat.page || "N/A"}`,
      "",
      "Sent from the Talk to FleetArabia chat on www.fleetarabia.com.",
    ].join("\n"),
  });
  if (error) {
    console.error("Resend send failed:", error);
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "";
  if (ip && isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes, or message us on WhatsApp." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = text(body.name);
  const email = text(body.email);
  const rawPhone = text(body.phone);
  const area = text(body.area);
  const option = text(body.option);
  const details = text(body.details);
  const page = text(body.page);

  // Honeypot field: real users never fill this in, bots often do.
  if (text(body.website)) return NextResponse.json({ ok: true });

  if (!name || !email || !rawPhone) {
    return NextResponse.json({ ok: false, error: "Name, email and mobile number are required." }, { status: 400 });
  }
  if (
    name.length > MAX_LENGTH.name ||
    email.length > MAX_LENGTH.email ||
    rawPhone.length > MAX_LENGTH.phone ||
    area.length > MAX_LENGTH.area ||
    option.length > MAX_LENGTH.option ||
    details.length > MAX_LENGTH.details ||
    page.length > MAX_LENGTH.page
  ) {
    return NextResponse.json({ ok: false, error: "One of your answers is too long. Please shorten it." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  const phone = normalizePhone(rawPhone);
  if (!phone) {
    return NextResponse.json({ ok: false, error: "Enter a valid mobile number with its country code." }, { status: 400 });
  }

  // Both at once: the visitor is told it worked when either the CRM or sales@ has the chat.
  const chat: Chat = { name, email, phone, area, option, details, page, kind: area === "Support" ? "SUPPORT" : "SALES" };
  const [crm, emailed] = await Promise.all([sendToCrm(chat), sendEmail(chat)]);
  if (!crm.ok && !emailed) {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your details. Please try again, or message us on WhatsApp." },
      { status: 502 }
    );
  }
  // Live agent chat: the browser keeps the chat key and talks to the team through /api/live-chat.
  if (crm.chatKey) {
    const agent = await agentStatus(crm.chatKey);
    return NextResponse.json({ ok: true, live: { key: crm.chatKey, ref: crm.ref ?? null, ...agent } });
  }
  return NextResponse.json({ ok: true });
}
