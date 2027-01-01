import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Handshake, Smartphone } from "lucide-react";
import NewYearGreeting from "@/components/NewYearGreeting";
import Reveal from "@/components/Reveal";
import { pageOpenGraph } from "@/lib/seo";
import StepStrip from "@/components/StepStrip";
import { ARROW, DEMO_BUTTON, H2, HERO_TEXT_LEFT, LINK_ON_TEAL, SECTION, WRAP } from "@/components/ui";
import { slugify } from "@/lib/slug";
import { MODULE_ICONS } from "@/lib/modules";
import fleetOverview from "./_photos/fleet-overview.jpg";
import dubaiAerial from "./_photos/dubai-aerial.jpg";
import bookingPlanner from "./_photos/booking-planner.jpg";
import workshopDesk from "./_photos/workshop-desk.jpg";
import officeDesk from "./_photos/office-desk.jpg";
import appStaffHome from "./_photos/app/staff-home.jpg";
import appInspectionPhotos from "./_photos/app/inspection-photos.jpg";
import appWorkshopQueue from "./_photos/app/workshop-pipeline.jpg";
import appDriverTripSheet from "./_photos/app/driver-trip-sheet.jpg";

// Photos are CC0 (free for business use, no credit needed). Sources: docs/photos.md.
// Title from docs/seo/final-page-implementation-spec.md §7, with "in the UAE" added 2026-12-24 for local searches; description and canonical come from the root layout.
export const metadata: Metadata = {
  title: "Car Rental, Leasing & Fleet Software in the UAE | FleetArabia",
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
    photo: bookingPlanner,
    alt: "FleetArabia booking planner on a laptop and a vehicle inspection on a tablet",
  },
  {
    name: "Workshop Management",
    title: "Workshop",
    text: "Service bookings, estimates, job cards and quality checks, until the car is back on the road.",
    href: "/solutions/workshop-management",
    link: "Workshop Management",
    photo: workshopDesk,
    alt: "A workshop employee using FleetArabia on a laptop, with cars on lifts behind",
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
  { name: "Vehicle Damage & Claims", href: "/solutions/vehicle-inspection" },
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

// Screens of the Android app, from the company presentation (sample data only).
const appScreens = [
  { src: appStaffHome, caption: "Staff home", alt: "FleetArabia Android app home screen for staff, with approvals, tasks, vehicle movements and the fleet overview" },
  { src: appInspectionPhotos, caption: "Inspection photos", alt: "Vehicle photographs taken during a handover inspection in the FleetArabia app" },
  { src: appWorkshopQueue, caption: "Workshop queue", alt: "The workshop screen in the FleetArabia app, showing how many vehicles are at each stage" },
  { src: appDriverTripSheet, caption: "Driver trip sheet", alt: "The driver's trip sheet for the day in the FleetArabia app, with trips, distance and driving time" },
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

export default function Home() {
  return (
    <main className="bg-white text-slate-950">
      <Hero />
      <StepStrip label="How a rental moves through FleetArabia" steps={workflow} />
      <Modules />
      <AppScreens />
      <OutsideData />
      <Roles />
      <Clients />
      <CTA />
      <NewYearGreeting />
    </main>
  );
}

function Hero() {
  return (
    <section className="@container bg-[#065f5e] text-white">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className={`px-5 pb-8 pt-8 sm:px-6 lg:flex lg:flex-col lg:justify-center lg:py-12 lg:pr-12 ${HERO_TEXT_LEFT}`}>
          <h1 className="max-w-4xl text-[1.75rem] font-extrabold leading-[1.15] tracking-tight sm:text-[2.25rem] xl:text-[2.625rem]">
            One mobility platform and cloud ERP for rental, leasing and fleet businesses in the UAE and the GCC
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cyan-50 md:text-lg">
            The counter, the workshop and the accounts work on the same car, the same contract and the same customer. No
            spreadsheets in between.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-cyan-50 md:text-base">
            Built and set up for the UAE today. For other GCC countries, we set up the country&apos;s VAT and rules with you.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/contact#demo-form" className={DEMO_BUTTON}>
              Book a Demo
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
            <Link
              href="/solutions"
              className={LINK_ON_TEAL}
            >
              See the modules
              <ArrowRight aria-hidden="true" className={ARROW} />
            </Link>
          </div>
        </div>
        {/* The whole picture, never cropped: it shows a laptop, a tablet and a phone side by side. */}
        <div className="lg:flex lg:items-center lg:py-10 lg:pr-6">
          <Image
            src={fleetOverview}
            alt="FleetArabia on a laptop, tablet and phone: fleet overview, vehicle inspection and today's jobs"
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 47vw, 100vw"
            className="h-auto w-full lg:max-w-[56rem] lg:rounded-2xl"
          />
        </div>
      </div>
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
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={item.photo}
                        alt={item.alt ?? ""}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-4 md:p-5">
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

        <h3 className="mt-6 text-lg font-bold tracking-tight">And ten more</h3>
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

        <div className="mt-5 flex flex-col gap-3 text-[15px] lg:flex-row lg:items-center lg:gap-7">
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

// Four small phone screens. They scroll sideways on a phone and load only when they come into view.
function AppScreens() {
  return (
    <section className={SECTION}>
      <div className={`grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-12 ${WRAP}`}>
        <div className="max-w-xl">
          <h2 className={H2}>The Android app for drivers and field staff</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
            Inspections, trips, workshop jobs and approvals on a phone, on the same records as the office.
          </p>
          <Link
            href="/solutions/portals-mobile-apps#mobile-app"
            className="group mt-3 inline-flex items-center gap-1.5 py-1 text-[15px] font-bold text-[#087674]"
          >
            Portals & Mobile Apps
            <ArrowRight aria-hidden="true" className={ARROW} />
          </Link>
        </div>
        <div>
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
            {appScreens.map((screen) => (
              <li key={screen.caption} className="w-[42%] shrink-0 snap-start sm:w-[27%] lg:w-auto lg:max-w-[10.5rem] lg:flex-1">
                <figure>
                  <div className="overflow-hidden rounded-[1.1rem] border-4 border-slate-900 bg-slate-900 shadow-md">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 168px, (min-width: 640px) 27vw, 42vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2 text-center text-sm font-semibold leading-snug text-slate-800">{screen.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-sm text-slate-700">Shown with sample data.</p>
        </div>
      </div>
    </section>
  );
}

function OutsideData() {
  return (
    <section className={`bg-slate-50 ${SECTION}`}>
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
        <dl className="mt-6 grid gap-5 md:mt-7 md:grid-cols-3 md:gap-10">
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
          <h2 className={H2}>UAE e-invoicing has started: smaller companies join on July 1, 2027</h2>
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
