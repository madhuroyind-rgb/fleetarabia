"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import poster from "@/app/_photos/new-year-2027.jpg";

// New Year greeting (owner 2026-12-31): opens in the center of the home page, once per visit,
// from 31 December 2026 (owner: start now) to the end of 7 January 2027, UAE time. After that it never shows,
// so this file, the photo and the line in app/page.tsx can be deleted.
const START = Date.parse("2026-12-31T00:00:00+04:00");
const END = Date.parse("2027-01-08T00:00:00+04:00");
const STORAGE_KEY = "fa-new-year-2027";

// In-memory copy so it stays closed for the visit when storage is blocked.
let closed = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isDue() {
  const now = Date.now();
  if (closed || now < START || now >= END) return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === null;
  } catch {
    return true;
  }
}

function markClosed() {
  closed = true;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "closed");
  } catch {
    // Ignore: `closed` covers this visit.
  }
  listeners.forEach((listener) => listener());
}

export default function NewYearGreeting() {
  const due = useSyncExternalStore(subscribe, isDue, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!due) return null;

  // Opens only when the picture has loaded, so a visitor never sees an empty box. The browser's own
  // dialog keeps the keyboard inside it and closes on Esc. globals.css hides the cookie bar meanwhile.
  return (
    <dialog
      ref={dialogRef}
      data-greeting=""
      aria-label="New Year greeting"
      onClose={markClosed}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[min(960px,calc(100vw-32px),calc((100dvh-64px)*1.5))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#041124]/75 motion-safe:animate-[fa-bubble_0.3s_ease-out]"
    >
      <Image
        src={poster}
        alt="Happy New Year 2027. Wishing you and your family success, innovation, growth and new opportunities. Thank you for being part of our journey. Warm wishes from Team FleetArabia Technology LLC."
        loading="eager"
        sizes="(min-width: 992px) 960px, 100vw"
        onLoad={() => {
          const dialog = dialogRef.current;
          if (dialog && !dialog.open) dialog.showModal();
        }}
        className="block h-auto w-full rounded-xl shadow-2xl shadow-black/50"
      />
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close the New Year greeting"
        className="absolute -right-2.5 -top-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#041124] shadow-lg shadow-black/40 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </dialog>
  );
}
