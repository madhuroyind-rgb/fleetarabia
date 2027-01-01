"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ARROW, DEMO_BUTTON } from "@/components/ui";

const inquiryAreas = [
  "Book a Demo",
  "Car Rental Software",
  "Fleet Leasing",
  "Chauffeur & Limousine",
  "Car Sales",
  "Workshop Management",
  "Finance & Accounting",
  "CRM & Sales",
  "Procurement & Inventory",
  "HR & Payroll",
  "Portals & Mobile Apps",
  "Data Imports & Integration",
  "General Inquiry",
];

const trustPoints = [
  "A demo of the modules that fit you",
  "No obligation to buy",
  "A reply from our team, usually within one working day",
];

// Screen readers already hear "required" from the field itself.
function Required() {
  return <span aria-hidden="true" className="ml-0.5 text-red-700">*</span>;
}

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(inquiryAreas[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, left empty by real users
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, email, phone, area, message, website }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setArea(inquiryAreas[0]);
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <section id="demo-form" className="scroll-mt-[70px] bg-slate-50 px-5 py-8 sm:px-6 md:py-10 lg:scroll-mt-[78px]">
        <div className="mx-auto max-w-3xl text-center">
          <div
            role="status"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#087674] text-2xl text-white">
              ✓
            </div>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">
              Thanks — your request is in
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Our team will contact you soon to schedule your demo. If it&apos;s
              urgent, reach us directly at{" "}
              <a href="mailto:sales@fleetarabia.com" className="font-bold text-[#087674]">
                sales@fleetarabia.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-7 inline-flex rounded-lg border border-[#087674] px-6 py-3 text-[15px] font-bold text-[#087674] transition hover:bg-[#087674] hover:text-white"
            >
              Send another message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="demo-form" className="scroll-mt-[70px] bg-slate-50 px-5 py-8 sm:px-6 md:py-10 lg:scroll-mt-[78px]">
      <div className="relative mx-auto grid max-w-[77rem] gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-[1.625rem] font-extrabold leading-[1.2] tracking-tight md:text-[2.125rem]">
            Book your free demo
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            Tell us about your operation, and we will show you how FleetArabia fits it.
          </p>

          <ul className="mt-5 space-y-2.5">
            {trustPoints.map((item) => (
              <li key={item} className="flex items-center gap-3 font-semibold">
                <Check aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#087674]" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 hidden leading-relaxed text-slate-600 lg:block">
            Prefer to email us directly? Reach us at{" "}
            <a href="mailto:sales@fleetarabia.com" className="font-bold text-[#087674] underline underline-offset-4">
              sales@fleetarabia.com
            </a>
            .
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
        >
          {/* Honeypot: hidden from real users via CSS, bots often fill every field */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
          />

          <p className="mb-4 text-sm text-slate-600">
            Fields marked <Required /> are required.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:gap-4">
            <label className="block text-sm font-bold text-slate-700">
              Full Name
              <Required />
              <input
                required
                type="text"
                maxLength={120}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
              />
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Company Name
              <Required />
              <input
                required
                type="text"
                maxLength={160}
                autoComplete="organization"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
              />
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Email
              <Required />
              <input
                required
                type="email"
                maxLength={200}
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
              />
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Phone <span className="font-normal text-slate-600">(optional)</span>
              <input
                type="tel"
                maxLength={40}
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm font-bold text-slate-700 lg:mt-4">
            Inquiry Area
            <select
              value={area}
              onChange={(event) => setArea(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
            >
              {inquiryAreas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-5 block text-sm font-bold text-slate-700 lg:mt-4">
            Message
            <Required />
            <textarea
              required
              rows={3}
              maxLength={4000}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-[#087674] focus:ring-2 focus:ring-[#087674]/20"
            />
          </label>

          {status === "error" && (
            <div
              role="alert"
              className="mt-5 rounded-md border border-red-200 lg:mt-4 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}

          <div className="lg:mt-6 lg:flex lg:items-center lg:gap-5">
            <button
              type="submit"
              disabled={status === "submitting"}
              className={`mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto lg:mt-0 ${DEMO_BUTTON}`}
            >
              {status === "submitting" ? "Sending…" : "Book a Demo"}
              <ArrowRight aria-hidden="true" className={ARROW} />
            </button>

            <p className="mt-4 text-sm leading-6 text-slate-600 lg:mt-0">
              By submitting this form you agree that we may use these details to respond to
              your request, as described in our{" "}
              <Link href="/privacy" className="font-bold text-[#087674]">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600 lg:hidden">
            Prefer to email us directly? Reach us at{" "}
            <a href="mailto:sales@fleetarabia.com" className="font-bold text-[#087674]">
              sales@fleetarabia.com
            </a>
            .
          </p>
        </form>
      </div>
    </section>
  );
}
