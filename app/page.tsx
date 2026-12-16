import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Handshake, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { pageOpenGraph } from "@/lib/seo";
import { slugify } from "@/lib/slug";
import { MODULE_ICONS } from "@/lib/modules";
import dubaiRoad from "./_photos/dubai-road.jpg";
import dubaiAerial from "./_photos/dubai-aerial.jpg";
import carKeys from "./_photos/car-keys.jpg";
import workshop from "./_photos/workshop.jpg";
import officeDesk from "./_photos/office-desk.jpg";

// Photos are CC0 (free for business use, no credit needed). Sources: docs/photos.md.
// Title from docs/seo/final-page-implementation-spec.md §7; description and canonical come from the root layout.
export const metadata: Metadata = {
  title: "Car Rental, Leasing & Fleet Management Software | FleetArabia",
  openGraph: pageOpenGraph("/"),
};

type Module = { name: string; href: string };

// The six modules most visitors come for, with room to explain them. The first three have a photo.
const mainModules: (Module & { title: string; text: string; link: string; photo?: StaticImageData; alt?: string })[] = [
  {
    name: "Car Rental Management",
    title: "Car rental",
    text: "Reservation, agreement, handover, return and invoice, for daily and monthly rentals.",
    href: "/solutions/car-rental-software",
    link: "Car Rental Software",
    photo: carKeys,
    alt: "A hand holding a car key",
  },
  {
    name: "Workshop Management",
    title: "Workshop",
    text: "Service bookings, estimates, job cards and quality checks, until the car is back on the road.",
    href: "/solutions/workshop-management",
    link: "Workshop Management",
    photo: workshop,
    alt: "A technician in gloves working under a car",
  },
  {
    name: "Finance & Accounting",
    title: "Finance",
    text: "Ledger, payables, receivables, bank, fixed assets and the UAE VAT return.",
    href: "/solutions/finance-accounting",
    link: "Finance & Accounting",
    photo: officeDesk,
    alt: "A person writing in a notebook next to a laptop",
  },
  {
    name: "Leasing Management",
    title: "Leasing",
    text: "From the quotation your customer accepts online to the monthly lease invoice.",
    href: "/solutions/fleet-leasing",
    link: "Fleet Leasing",
  },
  {
    name: "Chauffeur & Limousine",
    title: "Chauffeur and limousine",
    text: "Bookings, dispatch board and trips, billed per trip, hour, day or kilometer.",
    href: "/solutions/chauffeur-transport",
    link: "Chauffeur & Limousine",
  },
  {
    name: "Car Sales",
    title: "Car sales",
    text: "Sell cars from your fleet with valuation and price approval, or run a dealership.",
    href: "/solutions/car-sales",
    link: "Car Sales",
  },
];

const moreModules: Module[] = [
  { name: "Billing & Revenue Management", href: "/solutions/billing-finance" },
  { name: "Vehicle Damage & Claims (VDR)", href: "/solutions/vehicle-inspection" },
  { name: "CRM & Sales", href: "/solutions/crm-sales" },
  { name: "Procurement & Inventory", href: "/solutions/procurement-inventory" },
  { name: "HR & Payroll", href: "/solutions/hr-payroll" },
  { name: "Employee & Manager Self-Service", href: "/solutions/employee-self-service" },
  { name: "Fixed Assets", href: "/solutions/finance-accounting#fixed-assets" },
  { name: "Driver Management", href: "/solutions/fleet-management#drivers" },
  { name: "Fuel Management", href: "/solutions/fleet-management#fuel" },
  { name: "Business Intelligence & Analytics", href: `/solutions#${slugify("Business Intelligence & Analytics")}` },
];

// Not modules: the doors for customers and field staff. There is no iPhone app yet.
const portals = [
  { label: "B2B Customer Portal", icon: Handshake, href: "/solutions/portals-mobile-apps" },
  { label: "B2C Online Booking", icon: Globe, href: "/solutions/portals-mobile-apps#online-booking" },
  { label: "Android App", icon: Smartphone, href: "/solutions/portals-mobile-apps#mobile-app" },
];

const workflow = ["Booking", "Agreement", "Vehicle handover", "Billing", "Finance and VAT", "Reports"];

const outsideData = [
  { title: "Salik and parking", text: "Each crossing and parking charge goes to the agreement that had the car." },
  { title: "Traffic fines", text: "The system finds who had the car, so you can charge the right customer." },
  { title: "Fuel cards", text: "ENOC and ADNOC statements, reviewed by vehicle, card and station." },
  { title: "UAE VAT", text: "Decided for each line, so a fine and a rental are treated differently on one invoice." },
];

const roles = [
  { who: "Owners", text: "See fleet status, utilization and revenue today, not at the end of the month." },
  { who: "Operations", text: "Every branch works the same way, from the counter to the workshop." },
  { who: "Finance", text: "Invoices come from the contract. Nobody types the same number twice." },
];

const WRAP = "mx-auto max-w-[77rem]";
const SECTION = "px-5 py-9 sm:px-6 md:py-14";
const H2 = "text-[1.625rem] font-extrabold leading-[1.2] tracking-tight md:text-[2.125rem]";
// The one strong color on the page. Keep it for "Book a Demo" only.
const DEMO_BUTTON =
  "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#ffc233] px-7 py-3.5 text-base font-bold text-slate-950 transition hover:bg-[#ffd166]";
const ARROW = "h-4 w-4 shrink-0 transition group-hover:translate-x-1";

export default function Home() {
  return (
    <main className="bg-white text-slate-950">
      <Hero />
      <Steps />
      <Modules />
      <OutsideData />
      <Roles />
      <Clients />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="bg-[#065f5e] text-white">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="px-5 pb-8 pt-9 sm:px-6 lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-12 xl:pl-[max(1.5rem,calc((100vw-77rem)/2))]">
          <h1 className="max-w-2xl text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.75rem] xl:text-[3.25rem]">
            One cloud ERP for rental, leasing and fleet operations in the UAE
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cyan-50 md:text-lg">
            The counter, the workshop and the accounts work on the same car, the same contract and the same customer. No
            spreadsheets in between.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/contact#demo-form" className={DEMO_BUTTON}>
              Book a Demo
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
            <Link
              href="/solutions"
              className="group inline-flex items-center justify-center gap-2 py-2 text-base font-bold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
            >
              See the modules
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
          </div>
        </div>
        <div className="relative h-56 sm:h-80 lg:h-auto lg:min-h-[30rem]">
          <Image
            src={dubaiRoad}
            alt="Cars on a wide road between the towers of Dubai"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[35%_70%]"
          />
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section aria-label="How a rental moves through FleetArabia" className="border-b border-slate-200 px-5 py-7 sm:px-6 md:py-9">
      <ol className={`grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0 ${WRAP}`}>
        {workflow.map((step, index) => (
          <li key={step} className="relative flex items-center gap-3 lg:block">
            {index < workflow.length - 1 && (
              <span aria-hidden="true" className="absolute left-9 right-0 top-[1.125rem] hidden h-0.5 bg-[#087674]/25 lg:block" />
            )}
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087674] text-sm font-bold tabular-nums text-white">
              {index + 1}
            </span>
            <span className="text-[15px] font-bold leading-snug lg:mt-3 lg:block lg:pr-4 lg:text-base">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Modules() {
  return (
    <section className={`bg-slate-50 ${SECTION}`}>
      <div className={WRAP}>
        <div className="max-w-2xl">
          <h2 className={H2}>Start with one module, or run all sixteen</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
            They share the same data, so you can add the next one when you are ready.
          </p>
        </div>

        <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {mainModules.map((item) => {
            const Icon = MODULE_ICONS[item.name];
            return (
              <li key={item.name} className="flex">
                <Link
                  href={item.href}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#087674] hover:shadow-lg hover:shadow-slate-900/5"
                >
                  {item.photo && (
                    <div className="relative h-32 overflow-hidden md:h-52">
                      <Image
                        src={item.photo}
                        alt={item.alt ?? ""}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                        className={`object-cover ${item.name === "Car Rental Management" ? "object-bottom" : ""}`}
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-4 md:p-6">
                    <h3 className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#087674]" strokeWidth={2.2} />
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 leading-relaxed text-slate-600 md:mt-2">{item.text}</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-bold text-[#087674] md:mt-3">
                      {item.link}
                      <ArrowRight aria-hidden="true" className={ARROW} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-8 text-lg font-bold tracking-tight">And ten more</h3>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:gap-x-8">
          {moreModules.map((item) => {
            const Icon = MODULE_ICONS[item.name];
            return (
              <li key={item.name} className="flex border-b border-slate-200">
                <Link href={item.href} className="group flex w-full items-center gap-2.5 py-2.5 text-sm font-semibold leading-snug sm:gap-3 sm:text-[15px] hover:text-[#087674]">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#087674]" strokeWidth={2} />
                  <span className="flex-1">{item.name}</span>
                  <ArrowRight aria-hidden="true" className={`${ARROW} hidden text-slate-500 sm:block`} />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-7 flex flex-col gap-3 text-[15px] lg:flex-row lg:items-center lg:gap-7">
          <p className="font-bold">For your customers and drivers:</p>
          <ul className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {portals.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 py-1 font-semibold text-[#087674] underline decoration-[#087674]/30 underline-offset-4 hover:decoration-[#087674]"
                >
                  <item.icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2} />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function OutsideData() {
  return (
    <section className={SECTION}>
      <div className={`grid items-center gap-7 lg:grid-cols-2 lg:gap-14 ${WRAP}`}>
        <Reveal>
          <Image
            src={dubaiAerial}
            alt="Dubai from above, with its towers and highway junctions"
            placeholder="blur"
            sizes="(min-width: 1024px) 600px, 100vw"
            className="h-48 w-full rounded-2xl object-cover sm:h-72 lg:h-[26rem]"
          />
        </Reveal>
        <div>
          <h2 className={H2}>Every toll, fine and parking fee finds the right contract</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-5">
            {outsideData.map((item) => (
              <div key={item.title}>
                <dt className="font-bold">{item.title}</dt>
                <dd className="mt-1 leading-relaxed text-slate-600">{item.text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/integrations" className="group mt-6 inline-flex items-center gap-1.5 py-1 font-bold text-[#087674]">
            Explore Integrations
            <ArrowRight aria-hidden="true" className={ARROW} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className={`bg-[#065f5e] text-white ${SECTION}`}>
      <div className={WRAP}>
        <h2 className="max-w-3xl text-[1.75rem] font-extrabold leading-[1.15] tracking-tight md:text-[2.75rem]">
          Built by people who know fleet operations
        </h2>
        <dl className="mt-7 grid gap-5 md:mt-9 md:grid-cols-3 md:gap-10">
          {roles.map((item) => (
            <div key={item.who} className="border-t border-white/25 pt-4">
              <dt className="text-lg font-bold">{item.who}</dt>
              <dd className="mt-1.5 leading-relaxed text-cyan-50">{item.text}</dd>
            </div>
          ))}
        </dl>
        <Link href="/industries" className="group mt-7 inline-flex items-center gap-1.5 py-1 font-bold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
          See the industries we serve
          <ArrowRight aria-hidden="true" className={ARROW} />
        </Link>
      </div>
    </section>
  );
}

// Only businesses the owner has confirmed, and only what is true today: DRIV NXT is being set
// up (owner, 2026-12-16). Change the wording when they go live.
function Clients() {
  return (
    <section className={SECTION}>
      <div className={`grid gap-8 lg:grid-cols-2 lg:gap-14 ${WRAP}`}>
        <div>
          <h2 className={H2}>Who we are working with</h2>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="https://drivnxt.com"
              target="_blank"
              rel="noopener"
              aria-label="DRIV NXT website"
              className="flex h-20 shrink-0 items-center justify-center rounded-xl bg-[#171717] px-7 text-2xl font-black italic tracking-tight text-white"
            >
              DRIV NXT<span aria-hidden="true" className="ml-1.5 text-[#ff6a1f]">{"//"}</span>
            </a>
            <p className="leading-relaxed text-slate-600">
              Car rental and vehicle leasing in Dubai. We are setting up FleetArabia as the system behind its rental and
              leasing operation.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <h2 className={H2}>UAE e-invoicing starts January 1, 2027</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Which rental and lease invoices must be electronic, the dates, the penalties, and a plan to prepare.
          </p>
          <Link
            href="/resources/uae-e-invoicing-car-rental-companies"
            className="group mt-3 inline-flex items-center gap-1.5 py-1 font-bold text-[#087674]"
          >
            Read the E-Invoicing Guide
            <ArrowRight aria-hidden="true" className={ARROW} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className={`bg-[#087674] text-white ${SECTION}`}>
      <div className={`flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between ${WRAP}`}>
        <div className="max-w-2xl">
          <h2 className={H2}>See your own operation in FleetArabia</h2>
          <p className="mt-3 text-base leading-relaxed text-cyan-50 md:text-lg">
            Tell us how you work today. We show you the modules that fit, and we help with data migration, training and
            go-live.
          </p>
        </div>
        <Link href="/contact#demo-form" className={DEMO_BUTTON}>
          Book a Demo
          <ArrowRight aria-hidden="true" className={ARROW} />
        </Link>
      </div>
    </section>
  );
}
