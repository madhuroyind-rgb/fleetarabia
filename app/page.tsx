import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Car,
  CarFront,
  CarTaxiFront,
  Check,
  Cloud,
  Eye,
  Globe,
  Handshake,
  KeyRound,
  Landmark,
  MapPin,
  MessageSquareText,
  Network,
  Plug,
  ReceiptText,
  Settings2,
  ShoppingCart,
  Smartphone,
  Users,
  Workflow as WorkflowIcon,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ConnectedVisual from "@/components/ConnectedVisual";
import { slugify } from "@/lib/slug";
import { MODULE_ICONS } from "@/lib/modules";

// Title from docs/seo/final-page-implementation-spec.md §7; description and canonical come from the root layout.
export const metadata: Metadata = {
  title: "Car Rental, Leasing & Fleet Management Software | FleetArabia",
  openGraph: pageOpenGraph("/"),
};

const outcomes = [
  {
    icon: Settings2,
    title: "Operational Control",
    text: "Standardize rental, leasing, dispatch and workshop workflows across branches.",
  },
  {
    icon: ReceiptText,
    title: "Finance Built In",
    text: "Billing, approvals, customer charges and VAT live in the same system as operations.",
  },
  {
    icon: Eye,
    title: "Management Visibility",
    text: "Give leadership live dashboards of fleet status, utilization, revenue and performance.",
  },
];

const solutions = [
  {
    icon: MODULE_ICONS["Car Rental Management"],
    short: "Car Rental",
    title: "Car Rental Management",
    text: "Reservations, agreements, fleet availability, counter operations, billing and returns.",
  },
  {
    icon: MODULE_ICONS["Leasing Management"],
    short: "Leasing",
    title: "Leasing Management",
    text: "Lease contracts, corporate billing, renewals, installments, long-term agreements and lifecycle control.",
  },
  {
    icon: MODULE_ICONS["Chauffeur & Limousine"],
    short: "Chauffeur",
    title: "Chauffeur & Limousine",
    text: "Transport inquiries, quotations, bookings, dispatch board and trips, billed per trip, hour, day or kilometer.",
  },
  {
    icon: MODULE_ICONS["Car Sales"],
    short: "Car Sales",
    title: "Car Sales",
    text: "Sell fleet cars with valuation, price approval, sales order and invoice, or run a dealership with stock and trade-in.",
  },
  {
    icon: MODULE_ICONS["Workshop Management"],
    short: "Workshop",
    title: "Workshop Management",
    text: "Service bookings, estimates and approvals, job cards, technicians, quality checks and vehicle release.",
  },
  {
    icon: MODULE_ICONS["Business Intelligence & Analytics"],
    short: "Analytics",
    title: "Business Intelligence & Analytics",
    text: "Live dashboards, utilization trends, revenue and fleet performance reporting across branches and business units.",
  },
  {
    icon: MODULE_ICONS["Vehicle Damage & Claims (VDR)"],
    short: "Damage & Claims",
    title: "Vehicle Damage & Claims (VDR)",
    text: "Digital inspection, damage photos, condition reports, customer charges, claims and repair follow-up.",
  },
  {
    icon: MODULE_ICONS["Billing & Revenue Management"],
    short: "Billing",
    title: "Billing & Revenue Management",
    text: "Rental and corporate invoices, customer charges, approvals and UAE VAT, generated in bulk.",
  },
  {
    icon: MODULE_ICONS["Finance & Accounting"],
    short: "Finance",
    title: "Finance & Accounting",
    text: "General ledger, payables, receivables, cash and bank, budgets, VAT return, e-invoice preparation and statements.",
  },
  {
    icon: MODULE_ICONS["Fixed Assets"],
    short: "Fixed Assets",
    title: "Fixed Assets",
    text: "Asset register for vehicles and equipment, monthly depreciation, transfer, revaluation, sale and write-off.",
  },
  {
    icon: MODULE_ICONS["Driver Management"],
    short: "Driver Management",
    title: "Driver Management",
    text: "Driver profiles, license and document tracking, performance monitoring, trip assignment and compliance checks.",
  },
  {
    icon: MODULE_ICONS["Fuel Management"],
    short: "Fuel Management",
    title: "Fuel Management",
    text: "Import ENOC and ADNOC fuel-card statements and review fuel spend by vehicle, card and station.",
  },
  {
    icon: MODULE_ICONS["CRM & Sales"],
    short: "CRM & Sales",
    title: "CRM & Sales",
    text: "Leads, opportunities, quotations with discount approval, sales orders, customer tickets and feedback.",
  },
  {
    icon: MODULE_ICONS["Procurement & Inventory"],
    short: "Procurement",
    title: "Procurement & Inventory",
    text: "Purchase requests, supplier quotations, LPOs, goods receipts, supplier invoices and stock by location.",
  },
  {
    icon: MODULE_ICONS["HR & Payroll"],
    short: "HR & Payroll",
    title: "HR & Payroll",
    text: "Employee records, leave, attendance, recruitment, UAE payroll, gratuity and the WPS salary file.",
  },
  {
    icon: MODULE_ICONS["Employee & Manager Self-Service"],
    short: "Self-Service",
    title: "Employee & Manager Self-Service",
    text: "Employees ask for leave, see payslips and send claims. Managers approve from one list, also on a phone.",
  },
];

// Modules with their own solution page; the rest keep their card on /solutions.
const SOLUTION_PAGES: Record<string, string> = {
  "Car Rental Management": "/solutions/car-rental-software",
  "Leasing Management": "/solutions/fleet-leasing",
  "Chauffeur & Limousine": "/solutions/chauffeur-transport",
  "Car Sales": "/solutions/car-sales",
  "Workshop Management": "/solutions/workshop-management",
  "Vehicle Damage & Claims (VDR)": "/solutions/vehicle-inspection",
  "Billing & Revenue Management": "/solutions/billing-finance",
  "Finance & Accounting": "/solutions/finance-accounting",
  "Fixed Assets": "/solutions/finance-accounting#fixed-assets",
  "CRM & Sales": "/solutions/crm-sales",
  "Procurement & Inventory": "/solutions/procurement-inventory",
  "HR & Payroll": "/solutions/hr-payroll",
  "Employee & Manager Self-Service": "/solutions/employee-self-service",
  "Driver Management": "/solutions/fleet-management#drivers",
  "Fuel Management": "/solutions/fleet-management#fuel",
};

// Link text names the destination ("Explore Fleet Leasing"), so every card link is descriptive
// on its own; a generic "Learn More" fails the Lighthouse link-text audit.
const DESTINATION_NAMES: Record<string, string> = {
  "/solutions/car-rental-software": "Car Rental Software",
  "/solutions/fleet-leasing": "Fleet Leasing",
  "/solutions/chauffeur-transport": "Chauffeur & Limousine",
  "/solutions/car-sales": "Car Sales",
  "/solutions/workshop-management": "Workshop Management",
  "/solutions/vehicle-inspection": "Vehicle Inspection",
  "/solutions/billing-finance": "Billing & Invoicing",
  "/solutions/finance-accounting": "Finance & Accounting",
  "/solutions/crm-sales": "CRM & Sales",
  "/solutions/procurement-inventory": "Procurement",
  "/solutions/hr-payroll": "HR & Payroll",
  "/solutions/employee-self-service": "Self-Service",
  "/solutions/fleet-management": "Fleet Management",
  "/solutions": "All Solutions",
};

// Cards that land on a section or card rather than a whole page are named after that section.
const SECTION_NAMES: Record<string, string> = {
  "Business Intelligence & Analytics": "Business Intelligence & Analytics",
  "Fixed Assets": "Fixed Assets",
  "Driver Management": "Driver Management",
  "Fuel Management": "Fuel Management",
};

function moduleLink(title: string) {
  const href = SOLUTION_PAGES[title] ?? `/solutions#${slugify(title)}`;
  return { href, label: `Explore ${SECTION_NAMES[title] ?? DESTINATION_NAMES[href.split("#")[0]]}` };
}

// Not modules: the doors for customers and field staff. There is no iPhone app yet.
const portals = [
  { label: "B2B Customer Portal", icon: Handshake, href: "/solutions/portals-mobile-apps" },
  { label: "B2C Online Booking", icon: Globe, href: "/solutions/portals-mobile-apps#online-booking" },
  { label: "Android App", icon: Smartphone, href: "/solutions/portals-mobile-apps#mobile-app" },
];

const workflow = [
  "Booking",
  "Agreement",
  "Vehicle Handover",
  "Billing",
  "Finance & VAT",
  "Reporting",
];

const integrations = [
  { label: "Salik Toll Files", icon: ReceiptText },
  { label: "Traffic Fines", icon: Landmark },
  { label: "Fuel-Card Statements", icon: MODULE_ICONS["Fuel Management"] },
  { label: "GPS Tracking Server", icon: MapPin },
  { label: "REST APIs", icon: Network },
  { label: "Cloud-Hosted", icon: Cloud },
];

// Owner's order (2026-09-27). Limousine runs in the Transport module (owner, 2026-12-16). Left out until true:
// Loyalty (unmerged branch); "AI Analytics" is shown as Dashboards & Reports (no AI).
const industries = [
  { label: "Car Rental", icon: Car, href: "/solutions/car-rental-software" },
  { label: "Leasing", icon: KeyRound, href: "/solutions/fleet-leasing" },
  { label: "Chauffeur", icon: CarTaxiFront, href: "/solutions/chauffeur-transport" },
  { label: "Limousine", icon: CarTaxiFront, href: "/solutions/chauffeur-transport" },
  { label: "Car Sales", icon: CarFront, href: "/solutions/car-sales" },
  { label: "Finance", icon: Landmark, href: "/solutions/finance-accounting" },
  { label: "Workshop", icon: Wrench, href: "/solutions/workshop-management" },
  { label: "CRM", icon: Users, href: "/solutions/crm-sales" },
  { label: "Customer Feedback", icon: MessageSquareText, href: "/solutions/crm-sales#customer-service" },
  { label: "Procurement", icon: ShoppingCart, href: "/solutions/procurement-inventory" },
  { label: "HR & Payroll", icon: MODULE_ICONS["HR & Payroll"], href: "/solutions/hr-payroll" },
  { label: "Dashboards & Reports", icon: BarChart3, href: "/platform" },
  { label: "Approval Workflows", icon: WorkflowIcon, href: "/platform" },
];

const TEAL_PATTERN =
  "absolute inset-0 bg-[radial-gradient(circle_at_0_0,transparent_23px,rgba(255,255,255,0.08)_24px,transparent_25px),radial-gradient(circle_at_100%_0,transparent_23px,rgba(255,255,255,0.08)_24px,transparent_25px),linear-gradient(135deg,rgba(0,65,70,0.36),rgba(8,118,116,0.96))] bg-[size:130px_130px,130px_130px,cover]";

const SECTION = "px-5 py-10 sm:px-6 md:py-9";
const EYEBROW = "text-xs font-bold uppercase tracking-[0.2em] text-cyan-50";
const H2 = "mt-2.5 text-[1.375rem] font-extrabold leading-[1.25] tracking-tight md:text-3xl md:leading-[1.2]";
const LEAD = "mt-3 text-base leading-relaxed text-cyan-50 md:text-[17px]";

const PRIMARY_BUTTON =
  "group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[#087674] shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-cyan-50";
const SECONDARY_BUTTON =
  "group inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#087674]";
const BUTTON_ARROW = "h-4 w-4 transition group-hover:translate-x-0.5";

const WHITE_CARD =
  "rounded-2xl border border-white/40 bg-white text-slate-950 shadow-xl shadow-black/[0.08] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/15";
const GLASS_CARD =
  "rounded-2xl border border-white/15 bg-white/10 shadow-xl shadow-black/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/15";
const ICON_TILE_ON_WHITE =
  "flex h-12 w-12 items-center justify-center rounded-xl bg-[#087674]/10 text-[#087674] ring-1 ring-[#087674]/10 transition group-hover:bg-[#087674] group-hover:text-white";
const ICON_TILE_ON_GLASS =
  "flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20";

export default function Home() {
  return (
    <main className="fleet-teal-page bg-[#087674] text-white">
      <Hero />
      <BuiltFor />
      <ExecutiveOutcomes />
      <Solutions />
      <Workflow />
      <Integrations />
      <WhyFleetArabia />
      <Clients />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#087674]">
      <div className={TEAL_PATTERN} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:54px_54px]" />

      <div className="relative mx-auto grid max-w-7xl items-center px-5 pb-9 pt-8 sm:px-6 md:pb-8 md:pt-8 xl:grid-cols-2 xl:gap-8">
        {/* xl: top-aligned so the pill sits level with the diagram's top label (top-1). */}
        <Reveal className="xl:self-start xl:pt-1">
          <p className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-cyan-300/25 bg-[#043f3e]/40 px-4 py-2 text-xs font-semibold text-cyan-50 shadow-xl shadow-black/10 backdrop-blur sm:rounded-full sm:text-[13px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
            <span>Cloud ERP for UAE rental &amp; leasing</span>
          </p>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-cyan-50">
            For Rental, Leasing &amp; Fleet Operators
          </p>

          <h1 className="max-w-4xl text-[1.75rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
            One cloud ERP for rental, leasing and fleet operations{" "}
            <span className="whitespace-nowrap bg-gradient-to-r from-cyan-200 to-cyan-300 bg-clip-text text-transparent">in the UAE</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cyan-50 md:text-[17px]">
            FleetArabia replaces spreadsheets and disconnected systems with one cloud ERP for rental, leasing, transport and workshop operations, with finance built in and live dashboards for the people running the business.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/contact#demo-form" className={PRIMARY_BUTTON}>
              Book a Demo
              <ArrowRight aria-hidden="true" className={BUTTON_ARROW} />
            </Link>

            <Link href="/solutions" className={SECONDARY_BUTTON}>
              Explore Solutions
              <ArrowRight aria-hidden="true" className={BUTTON_ARROW} />
            </Link>
          </div>

          <div className="mt-7 grid max-w-2xl gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            {['Rental & Leasing Operations', 'Finance Built In', 'Fleet Lifecycle Visibility'].map(
              (item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-300/50 text-cyan-300">
                    <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm text-cyan-50">{item}</span>
                </div>
              )
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <PremiumHeroVisual />
        </Reveal>
      </div>
    </section>
  );
}

// Sixteen chips do not fit legibly on one ring in the hero column (they overlap and
// clip their labels), so the hero shows the core eight and links to the full list.
const HERO_MODULES = ["Car Rental", "Leasing", "Chauffeur", "Workshop", "Finance", "CRM & Sales", "Procurement", "HR & Payroll"];

function PremiumHeroVisual() {
  const productNodes = solutions
    .filter((item) => HERO_MODULES.includes(item.short))
    .map((item) => ({ icon: item.icon, title: item.short }));

  return (
    <div className="hidden min-w-0 justify-center overflow-hidden xl:flex">
      <ConnectedVisual
        nodes={productNodes}
        size={560}
        centerLabel="F"
        centerSub="FleetArabia"
        topLabel="Connected Fleet Operations"
        bottomLabel={`+${solutions.length - productNodes.length} more modules · See the platform →`}
        bottomHref="/platform"
      />
    </div>
  );
}

function BuiltFor() {
  return (
    <section aria-label="Industries" className="border-y border-white/10 bg-[#065f5e] px-5 py-5 sm:px-6">
      <div className="mx-auto flex max-w-[77rem] flex-col items-center gap-5 lg:flex-row lg:gap-8">
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.24em] text-cyan-100">Built for</p>

        <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
          {industries.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:bg-white/15"
              >
                <item.icon aria-hidden="true" className="h-4 w-4 text-cyan-200" strokeWidth={2} />
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-[#087674]"
            >
              All industries <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-7 max-w-3xl text-center md:mb-6">
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className={H2}>{title}</h2>
      {text && <p className={LEAD}>{text}</p>}
    </Reveal>
  );
}

function ExecutiveOutcomes() {
  return (
    <section className={`bg-[#087674] text-white ${SECTION}`}>
      <div className="mx-auto max-w-[77rem]">
        <SectionHeader
          eyebrow="Executive Outcomes"
          title="Made for the people running the business"
          text="Owners who need visibility, operations leaders who need control, and finance teams who need clean numbers at close."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {outcomes.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className={`group h-full p-6 ${WHITE_CARD}`}>
                <div className="flex items-center justify-between">
                  <div className={ICON_TILE_ON_WHITE}>
                    <item.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.9} />
                  </div>
                  <span aria-hidden="true" className="text-sm font-bold tabular-nums text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className={`relative overflow-hidden bg-[#065f5e] text-white ${SECTION}`}>
      <div className="relative mx-auto max-w-[77rem]">
        <SectionHeader
          eyebrow="Our Product Portfolio"
          title="Sixteen modules. One connected platform."
          text="Run every module on its own, or plug in the ones you need and let them share the same data — no double entry, no reconciling spreadsheets at month end."
        />

        <div className="flex flex-wrap justify-center gap-3 md:gap-5">
          {solutions.map((item, index) => (
            <Reveal
              key={item.title}
              delay={Math.min(index * 0.05, 0.3)}
              className="w-full md:w-[calc(50%-10px)] xl:w-[calc(25%-15px)]"
            >
              {/* Phones: icon beside the text and a two-line summary (the full
                  description stays in the page and on /solutions). md and up:
                  the original tall card. */}
              <article className={`group flex h-full gap-4 p-5 md:flex-col md:gap-0 md:p-6 ${WHITE_CARD}`}>
                <div className={`shrink-0 md:mb-4 ${ICON_TILE_ON_WHITE}`}>
                  <item.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-[17px] font-bold leading-snug tracking-tight">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600 md:mt-3 md:line-clamp-none">{item.text}</p>
                  <Link
                    href={moduleLink(item.title).href}
                    className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm font-bold text-[#087674] md:mt-4"
                  >
                    {moduleLink(item.title).label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-3 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 md:mt-5 md:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-[17px] font-bold leading-snug tracking-tight">Portals and mobile app</h3>
              <p className="mt-1.5 text-sm leading-6 text-cyan-50">
                The same records for your customers and for the people on the road.
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-3">
              {portals.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex h-full items-center gap-2.5 rounded-xl border border-white/15 bg-[#043f3e]/40 px-4 py-3 text-sm font-bold transition hover:border-cyan-300/50 hover:bg-[#043f3e]/70"
                  >
                    <item.icon aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-200" strokeWidth={1.9} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className={`bg-[#087674] text-slate-950 ${SECTION}`}>
      <div className="mx-auto max-w-[77rem] rounded-3xl border border-white/40 bg-white p-6 shadow-2xl shadow-black/10 md:p-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087674]">
              Enterprise Workflow
            </p>
            <h2 className="mt-2.5 text-[1.375rem] font-extrabold leading-[1.25] tracking-tight md:text-3xl">
              From booking to finance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Build a connected digital process across front office, operations,
              finance and management reporting.
            </p>
          </div>

          <Link
            href="/platform"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#087674] px-7 py-3.5 text-sm font-bold text-[#087674] transition hover:bg-[#087674] hover:text-white"
          >
            Explore Platform
            <ArrowRight aria-hidden="true" className={BUTTON_ARROW} />
          </Link>
        </Reveal>

        <ol className="relative mt-7 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:mt-8 lg:grid-cols-6">
          {/* The line that joins the step markers on wide screens. */}
          <span
            aria-hidden="true"
            className="absolute left-[8.33%] right-[8.33%] top-6 hidden h-0.5 bg-gradient-to-r from-[#087674]/15 via-[#087674]/50 to-[#087674]/15 lg:block"
          />

          {workflow.map((item, index) => (
            <li key={item} className="relative flex flex-col items-center text-center">
              <Reveal delay={index * 0.06} className="flex flex-col items-center">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#087674] text-sm font-bold tabular-nums text-white shadow-lg shadow-[#087674]/30 ring-4 ring-white">
                  {index + 1}
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                  Step {index + 1}
                </span>
                <span className="mt-1.5 text-base font-bold leading-snug text-slate-950">{item}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className={`relative overflow-hidden bg-[#087674] text-white ${SECTION}`}>
      <div className={TEAL_PATTERN} />

      <div className="relative mx-auto grid max-w-[77rem] items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className={EYEBROW}>Data Imports &amp; Integrations</p>
          <h2 className={H2}>Outside data, matched to the right record</h2>
          <p className={LEAD}>
            Import Salik tolls, traffic fines, parking charges and fuel-card
            statements and match each one to the right vehicle and contract.
            A Traccar GPS tracking server can also be connected.
          </p>

          <Link href="/integrations" className={`mt-6 ${PRIMARY_BUTTON}`}>
            Explore Integrations
            <ArrowRight aria-hidden="true" className={BUTTON_ARROW} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {integrations.map((item, index) => (
            <Reveal key={item.label} delay={Math.min(index * 0.06, 0.3)}>
              <div className={`flex h-full flex-col items-center gap-3 p-5 text-center sm:gap-3 sm:p-6 ${GLASS_CARD}`}>
                <div className={ICON_TILE_ON_GLASS}>
                  <item.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <span className="text-sm font-bold text-white">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyFleetArabia() {
  const reasons = [
    { icon: Globe, title: "UAE Operations Built In", text: "Salik tolls, UAE traffic fines, UAE VAT and AED billing are part of the product, not add-ons." },
    { icon: Plug, title: "Operations and Finance Together", text: "Invoices, charges and VAT are raised from the contract itself, so nothing is re-keyed into a separate finance system." },
    { icon: WorkflowIcon, title: "End-to-End Fleet Lifecycle", text: "One flow from booking through agreement, dispatch, maintenance and reporting, instead of five disconnected tools." },
    { icon: Handshake, title: "Implementation Support", text: "Hands-on help with process mapping, data migration, integration planning, training and rollout — not just a login and a manual." },
  ];

  return (
    <section className={`bg-[#065f5e] text-white ${SECTION}`}>
      <div className="mx-auto max-w-[77rem]">
        <SectionHeader
          eyebrow="Why FleetArabia"
          title="Built by people who know fleet operations"
          text="Domain knowledge of how mobility businesses actually operate, finance in the same system, and hands-on support to get there."
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {reasons.map((item, index) => (
            <Reveal key={item.title} delay={Math.min(index * 0.06, 0.24)}>
              <article className={`h-full p-6 ${GLASS_CARD}`}>
                <div className={`mb-4 ${ICON_TILE_ON_GLASS}`}>
                  <item.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <h3 className="text-[17px] font-bold leading-snug tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-cyan-50">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Only businesses the owner has confirmed, and only what is true today: DRIV NXT is being set
// up (owner, 2026-12-16). Change the wording when they go live.
function Clients() {
  return (
    <section className={`bg-[#087674] text-white ${SECTION}`}>
      <div className="mx-auto max-w-[77rem]">
        <SectionHeader eyebrow="Our Clients" title="Who we are working with" />

        <Reveal>
          <article className={`mx-auto grid max-w-4xl items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] rounded-2xl border border-white/15 bg-[#043f3e]/30 shadow-xl shadow-black/10 md:gap-10`}>
            <a
              href="https://drivnxt.com"
              target="_blank"
              rel="noopener"
              aria-label="DRIV NXT website"
              className="flex h-28 items-center justify-center rounded-xl bg-[#171717] px-9 text-3xl font-black italic tracking-tight text-white ring-1 ring-white/10"
            >
              DRIV NXT<span aria-hidden="true" className="ml-1.5 text-[#ff6a1f]">{"//"}</span>
            </a>
            <div>
              <h3 className="text-[19px] font-bold leading-snug tracking-tight">Car rental and vehicle leasing, Dubai</h3>
              <p className="mt-2 text-base leading-relaxed text-white">
                DRIV NXT offers daily, weekly and monthly rentals, and personal and corporate leasing. We are
                setting up FleetArabia as the system behind its rental and leasing operation.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-[#087674] px-5 pb-10 text-center text-white sm:px-6 md:pb-9`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.22),transparent_45%)]" />

      <Reveal className="relative mx-auto max-w-4xl rounded-3xl border border-white/15 bg-[#043f3e]/30 px-6 py-9 shadow-2xl shadow-black/10 backdrop-blur md:px-12">
        <p className={EYEBROW}>Start the Conversation</p>
        <h2 className={H2}>Ready to modernize your fleet operations?</h2>
        <p className={LEAD}>
          Tell us how your operation runs today, and we&apos;ll show you what it looks like connected end to end.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/contact#demo-form" className={PRIMARY_BUTTON}>
            Book a Demo
            <ArrowRight aria-hidden="true" className={BUTTON_ARROW} />
          </Link>
          <a href="mailto:sales@fleetarabia.com" className={SECONDARY_BUTTON}>
            Contact Sales
          </a>
        </div>
      </Reveal>
    </section>
  );
}
