import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createRateLimit } from "@/lib/rate-limit";

// The "Schedule your demo" form on /contact (components/ContactForm.tsx). Every request goes to sales@ and
// (owner 2026-12-26: "demo request come to leads") becomes a lead in the FleetArabia CRM at the same time,
// through the same CRM web form address the chat uses (FA_CRM_WEBFORM_URL, set in Hostinger). The CRM
// makes the lead and rings the salesperson; the chat (medium "chat") becomes a ticket instead.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Matches the maxLength values on the form; anything longer is not a real submission.
const MAX_LENGTH = { name: 120, company: 160, email: 200, phone: 40, area: 80, message: 4000 };

const isRateLimited = createRateLimit({ perVisitor: 5, total: 100 });

type DemoRequest = { name: string; company: string; email: string; phone: string; area: string; message: string };

// One line for the CRM, e.g. "SALES: Demo request / Fleet Management — Company: Acme LLC — We run 80 cars".
const crmMessage = (demo: DemoRequest) =>
  [`SALES: Demo request / ${demo.area || "General"}`, `Company: ${demo.company}`, demo.message].join(" — ");

// True when the CRM confirmed it has the request. Not set up: false, and the email still goes.
async function sendToCrm(demo: DemoRequest): Promise<boolean> {
  const url = process.env.FA_CRM_WEBFORM_URL;
  if (!url) return false;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submission_id: randomUUID(),
        name: demo.name,
        email: demo.email,
        mobile: demo.phone,
        message: crmMessage(demo),
        landing_page: "/contact",
        source: "WEBSITE",
        medium: "demo form",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const data = (await response.json().catch(() => ({}))) as { success?: boolean; status?: string };
    if (response.ok && data.success === true) return true;
    console.error("FleetArabia CRM did not take the demo request:", response.status, data.status ?? "");
  } catch (error) {
    console.error("FleetArabia CRM could not be reached:", error);
  }
  return false;
}

// The email to sales@. True when Resend took it.
async function sendEmail(demo: DemoRequest): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  // Fixed on purpose (owner, 2026-12-15): every enquiry goes to sales@. A host setting
  // still pointing at the removed info@ mailbox silently lost enquiries.
  const toEmail = "sales@fleetarabia.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; contact form cannot send email.");
    return false;
  }

  const { error } = await new Resend(apiKey).emails.send({
    from: `FleetArabia Website <${fromEmail}>`,
    to: [toEmail],
    replyTo: demo.email,
    subject: `Website Inquiry: ${demo.area || "General"} — ${demo.name}`,
    text: [
      `Name: ${demo.name}`,
      `Company: ${demo.company}`,
      `Email: ${demo.email}`,
      `Phone: ${demo.phone || "N/A"}`,
      `Inquiry Area: ${demo.area || "N/A"}`,
      "",
      "Message:",
      demo.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend send failed:", error);
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes or email us directly." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const area = typeof body.area === "string" ? body.area.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";

  // Honeypot field: real users never fill this in, bots often do.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !company || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, company, email and message are required." },
      { status: 400 }
    );
  }

  if (
    name.length > MAX_LENGTH.name ||
    company.length > MAX_LENGTH.company ||
    email.length > MAX_LENGTH.email ||
    phone.length > MAX_LENGTH.phone ||
    area.length > MAX_LENGTH.area ||
    message.length > MAX_LENGTH.message
  ) {
    return NextResponse.json(
      { ok: false, error: "One of the fields is too long. Please shorten it and try again." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }

  // Both at once: the visitor is told it worked when either the CRM or sales@ has the request.
  const demo: DemoRequest = { name, company, email, phone, area, message };
  const [crm, emailed] = await Promise.all([sendToCrm(demo), sendEmail(demo)]);
  if (!crm && !emailed) {
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please try again or email us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
