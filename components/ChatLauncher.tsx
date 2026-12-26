"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { EMAIL_RE, normalizePhone } from "@/lib/phone";
import { nextAskIn } from "@/lib/live-chat-pace";

// "Talk to FleetArabia" (owner 2026-12-25): greets the visitor by the time of day, asks what they are
// looking for (area, then option), lets them add a line, then asks name, email and mobile, and sends it
// all to sales@ through app/api/chat-lead. WhatsApp and email stay one tap away. The live conversation
// with a CRM agent comes once the FA CRM accepts chats from this site.

const WHATSAPP_NUMBER = "971585868864";
const whatsappHref = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// "Support" is an existing customer asking for help (a ticket once the CRM link is on); the rest are sales.
const AREAS = [
  { value: "FleetArabia OneCloud ERP", label: "FleetArabia OneCloud ERP" },
  { value: "Custom development", label: "Custom development" },
  { value: "Infrastructure", label: "Infrastructure: Oracle OCI & network" },
  { value: "Support", label: "Support for my FleetArabia system" },
];

const OPTIONS: Record<string, string[]> = {
  "FleetArabia OneCloud ERP": [
    "Car rental", "Leasing", "Workshop", "Driver management", "Fuel management", "Digital inspection",
    "Chauffeur & limousine", "Finance & accounting", "HR & payroll", "CRM & sales", "Procurement & inventory",
    "All modules",
  ],
  "Custom development": ["Website development", "Android app", "iOS app", "Integration with other systems", "Something else"],
  Infrastructure: ["Oracle Cloud (OCI)", "Network", "Other infrastructure"],
  Support: ["Login or access", "A screen or report", "Billing or invoices", "Something else"],
};

type Field = "area" | "option" | "details" | "name" | "email" | "phone";
type Step = Field | "sending" | "done" | "error";
type Answers = Partial<Record<Field, string>>;

const ORDER: Field[] = ["area", "option", "details", "name", "email", "phone"];
const STORAGE_KEY = "fa-chat-lead";
const LIVE_KEY = "fa-chat-live";

// Live agent chat (app/api/live-chat, lib/crm-live-chat.ts): only when the CRM returns a chat key.
type Live = { key: string; ref: string | null; agentsOnline: boolean; agentName: string | null };
type LiveMessage = { id: number; from: "visitor" | "agent" | "system"; name: string | null; text: string };
type InputSpec = { label: string; type: string; autoComplete: string; inputMode?: "email" | "tel"; placeholder: string; maxLength: number };
const LIVE_INPUT: InputSpec = { label: "Your message", type: "text", autoComplete: "off", placeholder: "Type your message", maxLength: 2000 };
const COMMENT_INPUT: InputSpec = { label: "Your comment", type: "text", autoComplete: "off", placeholder: "Type a comment", maxLength: 1000 };

const firstName = (name = "") => name.split(/\s+/)[0] || name;

// The visitor's own clock, read when the chat first opens.
function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

function question(field: Field, answers: Answers, hello: string) {
  switch (field) {
    case "area":
      return `${hello}! Welcome to FleetArabia. How can I assist you today? Tell me what you're looking for.`;
    case "option":
      if (answers.area === "Custom development") return "Great. What would you like us to build?";
      if (answers.area === "Infrastructure") return "Which infrastructure work do you need?";
      if (answers.area === "Support") return "Sorry to hear you need help. What is it about?";
      return "Great choice. Which part of FleetArabia OneCloud ERP interests you?";
    case "details":
      return answers.area === "Support"
        ? "Please describe the problem in a few words."
        : "Anything you'd like to add, such as your fleet size or what you need? You can skip this.";
    case "name":
      return "Thank you. So the right person can reach you, what's your name?";
    case "email":
      return `Nice to meet you, ${firstName(answers.name)}. What's your email address?`;
    case "phone":
      return "And your mobile number? We'll call or WhatsApp you on it.";
  }
}

// How an answer shows in the visitor's bubble.
function shown(field: Field, value: string) {
  if (field === "area") return AREAS.find((a) => a.value === value)?.label ?? value;
  if (field === "details" && !value) return "Nothing to add";
  return value;
}

type TextField = "details" | "name" | "email" | "phone";
const isTextField = (step: Step): step is TextField => step === "details" || step === "name" || step === "email" || step === "phone";

const INPUTS: Record<TextField, { label: string; type: string; autoComplete: string; inputMode?: "email" | "tel"; placeholder: string; maxLength: number }> = {
  details: { label: "Your message", type: "text", autoComplete: "off", placeholder: "Type a short message", maxLength: 1000 },
  name: { label: "Your name", type: "text", autoComplete: "name", placeholder: "Your full name", maxLength: 120 },
  email: { label: "Your email", type: "email", autoComplete: "email", inputMode: "email", placeholder: "name@company.com", maxLength: 200 },
  phone: { label: "Your mobile number", type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "+971 50 123 4567", maxLength: 40 },
};

function validate(field: TextField, value: string): { value?: string; error?: string } {
  const v = value.trim();
  if (field === "details") return v.length >= 2 ? { value: v } : { error: "Please type a few words, or choose Skip." };
  if (field === "name") return v.length >= 2 ? { value: v } : { error: "Please type your name." };
  if (field === "email") return EMAIL_RE.test(v) ? { value: v } : { error: "That email doesn't look right. Please check it." };
  const phone = normalizePhone(v);
  return phone ? { value: phone } : { error: "Please type a mobile number with its country code, for example +971 50 123 4567." };
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="currentColor">
      <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.34.653 4.53 1.786 6.396L4 29l7.822-1.749A11.94 11.94 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.818a9.78 9.78 0 0 1-4.986-1.365l-.358-.213-4.64 1.037 1.06-4.522-.234-.372A9.77 9.77 0 0 1 5.273 15c0-5.928 4.8-10.727 10.728-10.727S26.727 9.072 26.727 15 21.929 24.818 16.001 24.818zm5.94-7.86c-.324-.163-1.918-.946-2.215-1.054-.297-.108-.513-.163-.729.163-.216.325-.837 1.054-1.026 1.271-.189.216-.378.244-.702.081-.324-.163-1.368-.504-2.606-1.607-.963-.859-1.613-1.92-1.802-2.245-.189-.325-.02-.5.143-.663.146-.146.324-.379.486-.568.162-.19.216-.325.324-.542.108-.216.054-.406-.027-.568-.081-.163-.729-1.755-.999-2.404-.263-.632-.53-.546-.729-.556l-.621-.011a1.19 1.19 0 0 0-.864.406c-.297.325-1.134 1.108-1.134 2.702s1.161 3.135 1.323 3.351c.162.216 2.286 3.492 5.539 4.897.774.334 1.377.534 1.847.683.776.247 1.483.212 2.041.129.623-.093 1.918-.784 2.188-1.541.27-.758.27-1.407.189-1.542-.081-.135-.297-.216-.621-.379z" />
    </svg>
  );
}

function Avatar() {
  return (
    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#087674] text-[11px] font-black text-white">
      FA
    </span>
  );
}

function BotBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-end gap-2 motion-safe:animate-[fa-bubble_0.25s_ease-out]">
      <Avatar />
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm ring-1 ring-slate-200">
        {children}
      </div>
    </div>
  );
}

function AgentBubble({ name, children }: { name: string | null; children: ReactNode }) {
  return (
    <div className="flex items-end gap-2 motion-safe:animate-[fa-bubble_0.25s_ease-out]">
      <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-700 text-[11px] font-black text-white">
        {(name?.trim()[0] ?? "F").toUpperCase()}
      </span>
      <div className="max-w-[85%]">
        <p className="mb-0.5 pl-1 text-[11px] font-semibold text-slate-700">{name ?? "FleetArabia team"}</p>
        <div className="whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm ring-1 ring-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex items-end gap-2">
      <Avatar />
      <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3.5 shadow-sm ring-1 ring-slate-200" role="status" aria-label="FleetArabia is typing">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400 motion-safe:animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<number | undefined>(undefined);
  const restored = useRef(false);
  const [lift, setLift] = useState<CSSProperties>();

  const [step, setStep] = useState<Step>("area");
  const [hello, setHello] = useState("Hello");
  const [answers, setAnswers] = useState<Answers>({});
  const [draft, setDraft] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [sendError, setSendError] = useState("");
  const [typing, setTyping] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot, left empty by real users

  const [live, setLive] = useState<Live | null>(null);
  const [liveMsgs, setLiveMsgs] = useState<LiveMessage[]>([]);
  const [liveStatus, setLiveStatus] = useState<"OPEN" | "CLOSED">("OPEN");
  const [checking, setChecking] = useState(false); // "Let me check if one of our team is available..."
  const [unread, setUnread] = useState(false);
  const [nps, setNps] = useState<number | null>(null);
  const [npsSent, setNpsSent] = useState(false);
  const lastId = useRef(0);
  const lastActivity = useRef(0); // when something was last said in the live chat (sets the pace)
  const checkTimer = useRef<number | undefined>(undefined);

  // Tablets (640-1023px): the cookie bar (components/AnalyticsConsent.tsx) spans the
  // width beside this button, so an open panel would cover it. Phones are handled by
  // globals.css (the whole launcher is lifted); desktop keeps its own layout.
  useLayoutEffect(() => {
    if (!open) return;
    const tablet = window.matchMedia("(min-width: 640px) and (max-width: 1023.98px)");

    function place() {
      const bar = document.querySelector("[data-consent-bar]");
      const button = buttonRef.current;
      const panel = panelRef.current;
      if (!tablet.matches || !bar || !button || !panel) return setLift(undefined);
      const barBox = bar.getBoundingClientRect();
      const buttonTop = button.getBoundingClientRect().top;
      const gap = 12;
      if (barBox.height === 0 || barBox.right <= panel.getBoundingClientRect().left || barBox.top >= buttonTop - gap) {
        return setLift(undefined);
      }
      const bottom = barBox.top - gap;
      setLift({ marginBottom: buttonTop - bottom, maxHeight: bottom - 20 });
    }

    place();
    window.addEventListener("resize", place);
    // The bar unmounts on Accept/Decline; drop the lift as soon as it goes.
    const observer = new MutationObserver(place);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("resize", place);
      observer.disconnect();
      setLift(undefined);
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Closing unmounts the panel; hand focus back to the toggle instead of losing it.
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(typingTimer.current);
      window.clearTimeout(checkTimer.current);
    },
    []
  );

  // Live agent chat: new messages at the pace in lib/live-chat-pace.ts -- every 3 s while someone is talking,
  // slower when the chat is quiet or the panel is closed (a reply then lights the button). Stops once the
  // agent closes the chat.
  useEffect(() => {
    if (!live || liveStatus === "CLOSED") return;
    let stopped = false;
    let timer: number | undefined;
    lastActivity.current = Date.now(); // the chat starting, or the panel opening, counts as talking
    async function poll() {
      let refused = false;
      if (!document.hidden && live) {
        try {
          const response = await fetch(`/api/live-chat/messages?after=${lastId.current}`, {
            headers: { "X-Chat-Key": live.key },
            cache: "no-store",
          });
          if (stopped) return;
          if (response.status === 410) return setLiveStatus("CLOSED");
          refused = response.status === 429;
          if (response.ok) {
            const data = (await response.json()) as { messages?: LiveMessage[]; status?: string };
            if (stopped) return;
            const fresh = addMessages(data.messages ?? []);
            if (fresh.length) lastActivity.current = Date.now();
            if (!open && fresh.some((m) => m.from === "agent")) setUnread(true);
            if (data.status === "CLOSED") return setLiveStatus("CLOSED");
          }
        } catch {
          // offline for a moment: the next round tries again
        }
      }
      if (!stopped) timer = window.setTimeout(poll, nextAskIn(open, Date.now() - lastActivity.current, refused));
    }
    void poll();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [live, liveStatus, open]);

  // Keep the newest message in view, and put the cursor in the box (not on touch screens,
  // where focusing would throw the keyboard up before the visitor has read the question).
  useEffect(() => {
    if (!open) return;
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
    if (!typing && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [open, step, typing, fieldError, sendError, liveMsgs.length, liveStatus, checking, nps, npsSent]);

  function toggle() {
    // A visitor who already sent their details this visit sees the thank-you, not the questions again.
    if (!open && !restored.current) {
      restored.current = true;
      setHello(greeting());
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null") as Answers | null;
        if (saved?.name) {
          setAnswers(saved);
          setStep("done");
          const savedLive = JSON.parse(sessionStorage.getItem(LIVE_KEY) || "null") as { live?: Live; npsSent?: boolean } | null;
          if (savedLive?.live?.key) {
            setLive(savedLive.live); // the poll reloads the conversation from the start
            setNpsSent(Boolean(savedLive.npsSent));
          }
        }
      } catch {
        // storage blocked: start fresh
      }
    }
    if (!open) setUnread(false);
    setOpen((v) => !v);
  }

  // New messages from the CRM, in order, each once. Returns the ones not seen before.
  function addMessages(incoming: LiveMessage[]) {
    const fresh = incoming.filter((m) => m && m.id > lastId.current);
    if (!fresh.length) return fresh;
    lastId.current = Math.max(lastId.current, ...fresh.map((m) => m.id));
    setLiveMsgs((prev) => {
      const seen = new Set(prev.map((m) => m.id));
      return [...prev, ...fresh.filter((m) => !seen.has(m.id))].sort((a, b) => a.id - b.id);
    });
    return fresh;
  }

  function saveLive(next: { live: Live; npsSent?: boolean }) {
    try {
      sessionStorage.setItem(LIVE_KEY, JSON.stringify(next));
    } catch {
      // storage blocked: the live chat simply won't survive a reload
    }
  }

  async function liveCall(action: "send" | "feedback", body: Record<string, unknown>) {
    if (!live) return null;
    try {
      const response = await fetch(`/api/live-chat/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Chat-Key": live.key },
        body: JSON.stringify(body),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 410) setLiveStatus("CLOSED");
      if (!response.ok) {
        setFieldError(data.error || "That didn't go through. Please try again.");
        return null;
      }
      return data as { message?: LiveMessage };
    } catch {
      setFieldError("Network problem. Please check your connection and try again.");
      return null;
    }
  }

  async function sendLive(text: string) {
    lastActivity.current = Date.now();
    const data = await liveCall("send", { message: text });
    if (!data) return;
    setDraft("");
    if (data.message) addMessages([data.message]);
  }

  async function sendFeedback(score: number, comment: string) {
    if (!live) return;
    const data = await liveCall("feedback", { score, comment });
    if (!data) return;
    setDraft("");
    setNpsSent(true);
    saveLive({ live, npsSent: true });
  }

  function pause() {
    window.clearTimeout(typingTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyping(true);
    typingTimer.current = window.setTimeout(() => setTyping(false), 550);
  }

  async function send(final: Answers) {
    setStep("sending");
    setSendError("");
    try {
      const response = await fetch("/api/chat-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...final, page: window.location.pathname, website }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setSendError(data.error || "Something went wrong. Please try again.");
        setStep("error");
        return;
      }
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(final));
      } catch {
        // storage blocked: the thank-you simply won't survive a reload
      }
      if (data.live?.key) {
        setLive(data.live);
        saveLive({ live: data.live });
        // A short pause on "Let me check if one of our team is available...", then the answer.
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setChecking(true);
          checkTimer.current = window.setTimeout(() => setChecking(false), 1400);
        }
      }
      setStep("done");
    } catch {
      setSendError("Network problem. Please check your connection and try again.");
      setStep("error");
    }
  }

  // Record an answer and move to the first question still open; with none left, send.
  function advance(field: Field, value: string) {
    const next: Answers = { ...answers, [field]: value };
    if (field === "area" && value !== answers.area) delete next.option; // options belong to the area
    setAnswers(next);
    setFieldError("");
    setDraft("");
    const nextField = ORDER.find((f) => next[f] === undefined);
    if (!nextField) return void send(next);
    setStep(nextField);
    pause();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "done" && live) {
      const text = draft.trim();
      if (!text) return;
      if (liveStatus === "OPEN") return void sendLive(text);
      if (nps !== null && !npsSent) return void sendFeedback(nps, text);
      return;
    }
    if (!isTextField(step)) return;
    const result = validate(step, draft);
    if (result.error) return setFieldError(result.error);
    advance(step, result.value ?? "");
  }

  function edit(field: Field) {
    setStep(field);
    setDraft(isTextField(field) ? answers[field] ?? "" : "");
    setFieldError("");
    setTyping(false);
  }

  function restart() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(LIVE_KEY);
    } catch {
      // ignore
    }
    setLive(null);
    setLiveMsgs([]);
    setLiveStatus("OPEN");
    setNps(null);
    setNpsSent(false);
    lastId.current = 0;
    setAnswers({});
    setDraft("");
    setFieldError("");
    setSendError("");
    setStep("area");
  }

  const current = ORDER.indexOf(step as Field);
  const reached = current === -1 ? ORDER.length : current; // questions before this one are answered
  const canEdit = step !== "sending" && step !== "done";
  const liveInput =
    step === "done" && live && !checking
      ? liveStatus === "OPEN"
        ? LIVE_INPUT
        : nps !== null && !npsSent
          ? COMMENT_INPUT
          : null
      : null;
  const inputSpec = isTextField(step) ? INPUTS[step] : liveInput;
  const agent = live?.agentName ?? liveMsgs.findLast((m) => m.from === "agent")?.name ?? null;
  const support = answers.area === "Support";
  const topic = answers.option && answers.option !== "Something else" ? answers.option : answers.area;
  const whatsappText = answers.name
    ? `Hi, I'm ${answers.name}. I just left my details on the FleetArabia website${topic ? ` about ${topic}` : ""}.`
    : "Hi, I'd like to know more about FleetArabia.";
  const chips = step === "area" ? AREAS : step === "option" ? (OPTIONS[answers.area ?? ""] ?? []).map((o) => ({ value: o, label: o })) : [];

  return (
    // flex-col-reverse: the toggle comes first in the DOM, so Tab moves from it straight
    // into the panel, while the panel still sits visually above it. The wrapper is as
    // wide as the panel, so it ignores the pointer; only the button and panel take clicks
    // (otherwise its empty corner beside the button swallows cookie-bar clicks).
    <div ref={rootRef} data-chat-launcher="" className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col-reverse items-end">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={open ? "Close the FleetArabia chat" : "Talk to FleetArabia"}
        aria-expanded={open}
        aria-controls={open ? "chat-launcher-panel" : undefined}
        className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-500/40 ring-1 ring-white/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
      >
        {open ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
            </svg>
            {unread && (
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 ring-2 ring-white">
                <span className="sr-only">New message from our team</span>
              </span>
            )}
          </>
        )}
      </button>

      {open && (
        // Phones: globals.css lifts the launcher to bottom: 9rem while the cookie bar
        // shows, so the panel's height cap shrinks by the same amount there.
        // The panel grows with the conversation up to that cap; then the messages scroll.
        <div
          id="chat-launcher-panel"
          ref={panelRef}
          role="dialog"
          aria-label="Talk to FleetArabia"
          style={lift}
          className="pointer-events-auto mb-3 flex max-h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-12px_rgba(4,17,36,0.45)] ring-1 ring-slate-900/10 motion-safe:transition motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0 max-sm:[body:has([data-consent-bar])_&]:max-h-[calc(100dvh-15rem)]"
        >
          <div className="relative shrink-0 overflow-hidden bg-[linear-gradient(135deg,#087674_0%,#0e7490_55%,#1d4ed8_100%)] px-5 py-4">
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-cyan-300/20 blur-2xl" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-10 h-28 w-28 rounded-full border border-white/15" />
            <div className="relative flex items-center gap-3">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-black text-white ring-1 ring-white/30">
                FA
              </span>
              <div className="min-w-0">
                <p className="text-lg font-black leading-tight tracking-tight text-white">Talk to FleetArabia</p>
                <p className="text-[13px] text-white/90">
                  {live && live.agentsOnline && liveStatus === "OPEN" && !checking
                    ? `You're chatting with ${agent ?? "our team"}`
                    : "Sales and support · We'll get back to you"}
                </p>
              </div>
            </div>
          </div>

          <div ref={logRef} role="log" aria-live="polite" className="min-h-0 flex-auto space-y-3 overflow-y-auto bg-slate-50 px-3.5 py-4">
            {ORDER.slice(0, Math.min(reached + 1, ORDER.length)).map((field, i) => {
              const answer = i < reached ? answers[field] : undefined;
              return (
                <div key={field} className="space-y-3">
                  {i === reached && typing ? <Typing /> : <BotBubble>{question(field, answers, hello)}</BotBubble>}
                  {answer !== undefined && (
                    <div className="flex justify-end">
                      {canEdit ? (
                        <button
                          type="button"
                          onClick={() => edit(field)}
                          aria-label={`${shown(field, answer)}. Change this answer`}
                          className="group max-w-[85%] rounded-2xl rounded-br-md bg-[#087674] px-3.5 py-2.5 text-left text-sm text-white shadow-sm hover:bg-[#065f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-2"
                        >
                          <span className="break-words">{shown(field, answer)}</span>
                          <span className="ml-2 text-xs text-cyan-100 underline-offset-2 group-hover:underline">Change</span>
                        </button>
                      ) : (
                        <p className="max-w-[85%] break-words rounded-2xl rounded-br-md bg-[#087674] px-3.5 py-2.5 text-sm text-white shadow-sm">{shown(field, answer)}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {chips.length > 0 && !typing && (
              <div className="flex flex-wrap gap-2 pl-9">
                {chips.map((chip) => (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => advance(step as Field, chip.value)}
                    className="rounded-full border border-[#087674]/40 bg-white px-3 py-1.5 text-left text-[13px] font-semibold text-[#065f5e] transition hover:border-[#087674] hover:bg-[#087674] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-1 motion-reduce:transition-none"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {step === "details" && !typing && (
              <div className="pl-9">
                <button
                  type="button"
                  onClick={() => advance("details", "")}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[13px] font-semibold text-slate-700 hover:border-[#087674] hover:text-[#065f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-1"
                >
                  Skip
                </button>
              </div>
            )}

            {step === "sending" && <Typing />}

            {step === "done" && !live && (
              <>
                <BotBubble>
                  Thank you, {firstName(answers.name)}.{" "}
                  {answers.area === "Support" ? "Your support request is with our team" : "Your enquiry is with our sales team"}, and we&apos;ll contact you
                  {answers.phone ? (
                    <>
                      {" "}on <span className="font-semibold">{answers.phone}</span>
                    </>
                  ) : null}{" "}
                  or by email.
                </BotBubble>
                <BotBubble>
                  You may also contact us on WhatsApp at{" "}
                  <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#087674] underline underline-offset-2">
                    +971 58 586 8864<span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  or by email at{" "}
                  <a href="mailto:sales@fleetarabia.com" className="font-semibold text-[#087674] underline underline-offset-2">
                    sales@fleetarabia.com
                  </a>
                  .
                </BotBubble>
                <div className="space-y-2 pl-9">
                  <a
                    href={whatsappHref(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-sm font-bold text-slate-950 shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                  >
                    <WhatsAppIcon />
                    Chat on WhatsApp now
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <Link
                    href="/contact#demo-form"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 hover:border-[#087674] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-2"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#087674]" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
                    </svg>
                    Book a demo
                  </Link>
                  <button type="button" onClick={restart} className="px-1 py-1 text-xs font-semibold text-slate-700 underline underline-offset-2 hover:text-[#087674]">
                    Send different details
                  </button>
                </div>
              </>
            )}

            {step === "done" && live && (
              <>
                <BotBubble>
                  Thank you, {firstName(answers.name)}.{" "}
                  {live.ref ? (
                    <>
                      Your {support ? "support request" : "enquiry"} is saved as <span className="font-semibold">{live.ref}</span>.
                    </>
                  ) : (
                    "Your details are saved."
                  )}{" "}
                  Let me check if one of our team is available.
                </BotBubble>
                {checking ? (
                  <Typing />
                ) : live.agentsOnline ? (
                  <BotBubble>
                    Good news, {agent ?? "one of our team"} is online. I&apos;m connecting you now, please stay in this chat.
                  </BotBubble>
                ) : (
                  <>
                    <BotBubble>
                      Our team is not online right now. We&apos;ll contact you
                      {answers.phone ? (
                        <>
                          {" "}on <span className="font-semibold">{answers.phone}</span>
                        </>
                      ) : null}{" "}
                      or by email. You can also leave a message here.
                    </BotBubble>
                    <BotBubble>
                      You may also contact us on WhatsApp at{" "}
                      <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#087674] underline underline-offset-2">
                        +971 58 586 8864<span className="sr-only"> (opens in a new tab)</span>
                      </a>{" "}
                      or by email at{" "}
                      <a href="mailto:sales@fleetarabia.com" className="font-semibold text-[#087674] underline underline-offset-2">
                        sales@fleetarabia.com
                      </a>
                      .
                    </BotBubble>
                    <div className="space-y-2 pl-9">
                      <a
                        href={whatsappHref(whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-sm font-bold text-slate-950 shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                      >
                        <WhatsAppIcon />
                        Chat on WhatsApp now
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                      <Link
                        href="/contact#demo-form"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 hover:border-[#087674] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-2"
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#087674]" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
                        </svg>
                        Book a demo
                      </Link>
                      <button type="button" onClick={restart} className="px-1 py-1 text-xs font-semibold text-slate-700 underline underline-offset-2 hover:text-[#087674]">
                        Send different details
                      </button>
                    </div>
                  </>
                )}

                {!checking &&
                  liveMsgs.map((m) =>
                    m.from === "visitor" ? (
                      <div key={m.id} className="flex justify-end">
                        <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-[#087674] px-3.5 py-2.5 text-sm text-white shadow-sm">{m.text}</p>
                      </div>
                    ) : m.from === "agent" ? (
                      <AgentBubble key={m.id} name={m.name ?? agent}>
                        {m.text}
                      </AgentBubble>
                    ) : (
                      <p key={m.id} className="px-6 text-center text-xs text-slate-600">
                        {m.text}
                      </p>
                    )
                  )}

                {!checking && liveStatus === "CLOSED" && (
                  <>
                    <BotBubble>
                      {agent ?? "Our team"} has ended the chat. Thank you for talking to us, {firstName(answers.name)}.
                    </BotBubble>
                    {npsSent ? (
                      <>
                        <BotBubble>Thank you for your feedback. It helps us serve you better.</BotBubble>
                        <BotBubble>
                          You may also contact us on WhatsApp at{" "}
                          <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#087674] underline underline-offset-2">
                            +971 58 586 8864<span className="sr-only"> (opens in a new tab)</span>
                          </a>{" "}
                          or by email at{" "}
                          <a href="mailto:sales@fleetarabia.com" className="font-semibold text-[#087674] underline underline-offset-2">
                            sales@fleetarabia.com
                          </a>
                          .
                        </BotBubble>
                        <div className="space-y-2 pl-9">
                          <a
                            href={whatsappHref(whatsappText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-sm font-bold text-slate-950 shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                          >
                            <WhatsAppIcon />
                            Chat on WhatsApp now
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                          <Link
                            href="/contact#demo-form"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 hover:border-[#087674] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-2"
                          >
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#087674]" fill="none" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
                            </svg>
                            Book a demo
                          </Link>
                          <button type="button" onClick={restart} className="px-1 py-1 text-xs font-semibold text-slate-700 underline underline-offset-2 hover:text-[#087674]">
                            Send different details
                          </button>
                        </div>
                      </>
                    ) : nps === null ? (
                      <>
                        <BotBubble>How likely are you to recommend FleetArabia to a friend or colleague?</BotBubble>
                        <div className="pl-9">
                          <div className="grid grid-cols-6 gap-1.5" role="group" aria-label="Score from 0, not likely, to 10, very likely">
                            {Array.from({ length: 11 }, (_, n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setNps(n)}
                                className="h-9 rounded-lg border border-[#087674]/40 bg-white text-sm font-bold text-[#065f5e] hover:bg-[#087674] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-1"
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                          <p className="mt-1.5 flex justify-between text-xs text-slate-700">
                            <span>0 = Not likely</span>
                            <span>10 = Very likely</span>
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => setNps(null)}
                            aria-label={`${nps} out of 10. Change this answer`}
                            className="group rounded-2xl rounded-br-md bg-[#087674] px-3.5 py-2.5 text-sm text-white shadow-sm hover:bg-[#065f5e]"
                          >
                            {nps} out of 10
                            <span className="ml-2 text-xs text-cyan-100 group-hover:underline">Change</span>
                          </button>
                        </div>
                        <BotBubble>Thank you. Anything we could do better? You can skip this.</BotBubble>
                        <div className="pl-9">
                          <button
                            type="button"
                            onClick={() => void sendFeedback(nps, "")}
                            className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[13px] font-semibold text-slate-700 hover:border-[#087674] hover:text-[#065f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-1"
                          >
                            Skip
                          </button>
                        </div>
                      </>
                    )}
                  </>
                )}
              </>
            )}

            {step === "error" && (
              <>
                <BotBubble>
                  <span className="font-semibold text-red-700">{sendError}</span>
                </BotBubble>
                <div className="flex flex-wrap gap-2 pl-9">
                  <button
                    type="button"
                    onClick={() => void send(answers)}
                    className="rounded-full bg-[#087674] px-3.5 py-1.5 text-[13px] font-bold text-white hover:bg-[#065f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-1"
                  >
                    Try again
                  </button>
                  <a
                    href={whatsappHref(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-3.5 py-1.5 text-[13px] font-bold text-slate-950 hover:brightness-95"
                  >
                    WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </>
            )}
          </div>

          <div className="shrink-0 border-t border-slate-200 bg-white px-3.5 pb-3 pt-3">
            {inputSpec && (
              <form onSubmit={submit} noValidate className="relative">
                <div className="flex items-center gap-2">
                  <label htmlFor="fa-chat-input" className="sr-only">
                    {inputSpec.label}
                  </label>
                  <input
                    ref={inputRef}
                    id="fa-chat-input"
                    key={step}
                    type={inputSpec.type}
                    inputMode={inputSpec.inputMode}
                    autoComplete={inputSpec.autoComplete}
                    placeholder={inputSpec.placeholder}
                    maxLength={inputSpec.maxLength}
                    value={draft}
                    disabled={typing}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      if (fieldError) setFieldError("");
                    }}
                    aria-invalid={fieldError ? true : undefined}
                    aria-describedby={fieldError ? "fa-chat-error" : undefined}
                    className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-500 focus:border-[#087674] focus:outline-none focus:ring-2 focus:ring-[#087674]/30 disabled:bg-slate-50"
                  />
                  <button
                    type="submit"
                    disabled={typing || !draft.trim()}
                    aria-label="Send"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#087674] text-white transition hover:bg-[#065f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674] focus-visible:ring-offset-2 disabled:bg-slate-300 motion-reduce:transition-none"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </button>
                </div>
                {/* Honeypot: hidden from people and screen readers, filled in by some bots. */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
                {fieldError && (
                  <p id="fa-chat-error" role="alert" className="mt-2 px-1 text-[13px] font-semibold text-red-700">
                    {fieldError}
                  </p>
                )}
              </form>
            )}

            <div className={`flex items-center justify-between gap-2 text-xs text-slate-700 ${inputSpec ? "mt-2.5" : ""}`}>
              <span>
                Used only to reply to you.{" "}
                <Link href="/privacy" onClick={() => setOpen(false)} className="font-bold text-[#087674] underline-offset-2 hover:underline">
                  Privacy
                </Link>
              </span>
              <span className="flex items-center gap-1">
                <a
                  href={whatsappHref(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp (opens in a new tab)"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#128C4B] hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href="mailto:sales@fleetarabia.com"
                  aria-label="Email sales@fleetarabia.com"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#087674] hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087674]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 6.75A2.25 2.25 0 0 1 5.25 4.5h13.5A2.25 2.25 0 0 1 21 6.75v10.5A2.25 2.25 0 0 1 18.75 19.5H5.25A2.25 2.25 0 0 1 3 17.25V6.75Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 7 8 6 8-6" />
                  </svg>
                </a>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
