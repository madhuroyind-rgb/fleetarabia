import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  CarFront,
  CalendarDays,
  ClipboardList,
  FileSignature,
  FileText,
  GraduationCap,
  IdCard,
  Inbox,
  LayoutGrid,
  Layers,
  ReceiptText,
  Route,
  Smartphone,
  UserCheck,
} from "lucide-react";

// Priority 2 (final-page-implementation-spec.md §2.8): capability language only, no availability
// or go-live claim. Everything here is class A code in docs/seo/product-fact-validation.md.
// LIMOUSINE (owner, 2026-12-16): a limousine job runs through the same inquiry, quotation, booking,
// dispatch, trip and invoice. There is no separate limousine screen, so do not describe one.
// NOT claimed: airport transfers, flight tracking, a passenger or parent
// app, staff transport as a feature, route optimisation, live trip tracking or GPS, student
// tracking or RFID attendance.
const PATH = "/solutions/chauffeur-transport";
const TITLE = "Chauffeur & Limousine Management Software | FleetArabia";
const DESCRIPTION =
  "Chauffeur and limousine jobs from inquiry to invoice: quotations, bookings, dispatch, trips and driver attendance, billed per trip, hour, day or kilometer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function ChauffeurTransportPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Chauffeur & Limousine"
        title="Chauffeur and limousine services,"
        highlight="from inquiry to billed trip"
        description="The Transport module takes a job from the first inquiry to the invoice: quotation, booking, dispatch to a driver and vehicle, the trip itself, and billing per trip, hour, day, kilometer or passenger. A single limousine ride and a monthly contract with a driver use the same steps."
        secondaryCta={{ label: "See the Cloud ERP", href: "/platform" }}
        proofPoints={["Inquiry to Invoice", "Dispatch Board", "Trips in the Driver App"]}
        visual={{
          kind: "flow",
          caption: "One transport job",
          steps: [
            { label: "Inquiry", icon: Inbox },
            { label: "Quotation", icon: FileSignature },
            { label: "Booking", icon: CalendarDays },
            { label: "Dispatch", icon: LayoutGrid },
            { label: "Trip", icon: Route },
            { label: "Invoice", icon: ReceiptText },
          ],
          footer: "A quotation can become a trip or a contract",
        }}
        sections={[
          {
            eyebrow: "From Inquiry to Trip",
            title: "Inquiries, quotations and bookings",
            text: "A transport job starts as an inquiry, which can be created from an email. The quotation that answers it can be converted into a single trip or into a contract for repeated work.",
            items: [
              { icon: Inbox, title: "Inquiries", text: "Record transport inquiries, including by reading them from an email." },
              { icon: FileSignature, title: "Quotations", text: "Quote the job, then convert the quotation into a trip or a contract." },
              { icon: CalendarDays, title: "Bookings", text: "Book trips against a contract or a one-off job." },
              { icon: LayoutGrid, title: "Dispatch board", text: "See the day's trips and assign drivers from the dispatch board." },
            ],
          },
          {
            eyebrow: "Vehicles and Drivers",
            title: "The right vehicle and driver for every trip",
            text: "Vehicles are assigned with a check for clashes, and drivers see and update their trips in the Android app.",
            variant: "dark",
            items: [
              { icon: CarFront, title: "Vehicle assignment", text: "Assign vehicles to trips, with a check that the vehicle is not already booked at that time." },
              { icon: IdCard, title: "Driver master", text: "Keep the transport drivers and their details.", href: "/solutions/fleet-management#drivers", linkLabel: "Driver records →" },
              { icon: UserCheck, title: "Driver attendance", text: "Record driver attendance for each day." },
              { icon: Smartphone, title: "Trips in the driver app", text: "Drivers see their trips in the Android app and move each trip to its next step." },
            ],
          },
          {
            eyebrow: "Contracts and Billing",
            title: "Billed the way the contract says",
            text: "Transport contracts carry their billing basis. Preview what will be invoiced, generate the invoice, and record the payment against it.",
            columns: 2,
            items: [
              { icon: FileText, title: "Billing bases", text: "Per trip, hour, day, kilometer or passenger, or a monthly or fixed amount." },
              { icon: ReceiptText, title: "Invoices and payments", text: "Preview and generate contract invoices, and record payments against them.", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing →" },
            ],
          },
          {
            eyebrow: "Who Uses It",
            variant: "dark",
            title: "The people behind a transport job",
            text: "Each role works on the same job, from inquiry to invoice.",
            items: [
              { icon: Inbox, title: "Transport coordinators", text: "Record inquiries, send quotations and take bookings." },
              { icon: LayoutGrid, title: "Dispatchers", text: "Assign drivers and vehicles to trips from the dispatch board." },
              { icon: Smartphone, title: "Drivers", text: "See their trips in the Android app and move each trip to its next step." },
              { icon: ReceiptText, title: "Billing staff", text: "Preview and generate contract invoices and record payments." },
            ],
          },
          {
            eyebrow: "What Changes Day to Day",
            title: "Jobs that do not fall between teams",
            text: "Each of these follows directly from how the Transport module is built.",
            items: [
              { icon: FileSignature, title: "The quotation becomes the work", text: "An accepted quotation is converted into the trip or the contract." },
              { icon: CarFront, title: "No vehicle booked twice", text: "Vehicle assignment checks for a clash before it is saved." },
              { icon: Smartphone, title: "The driver knows the job", text: "The trip is in the driver's app, so nobody reads it out on the phone." },
              { icon: FileText, title: "Contracts bill as agreed", text: "Each contract is invoiced on its own billing basis." },
            ],
          },
          {
            eyebrow: "School Transport",
            title: "School runs planned around the school year",
            text: "School transport has its own records: the students, the school terms and holidays, and the route schedules that trips are generated from.",
            variant: "dark",
            items: [
              { icon: GraduationCap, title: "Students", text: "Each student with their pickup and drop-off points." },
              { icon: CalendarDays, title: "Terms and holidays", text: "School terms and holidays, so trips are not generated on days off." },
              { icon: Route, title: "Route schedules", text: "Route schedules with pickup times, from the route master." },
              { icon: ClipboardList, title: "Generated trips", text: "Generate the trips from the schedules, with a vehicle clash check." },
            ],
          },
          {
            eyebrow: "Related",
            title: "Where transport connects",
            text: "Transport shares its vehicles, drivers and finance with the rest of FleetArabia.",
            items: [
              { icon: IdCard, title: "Drivers", text: "Driver records, documents and expiry dates.", href: "/solutions/fleet-management#drivers", linkLabel: "Fleet Management →" },
              { icon: ReceiptText, title: "Billing & Invoicing", text: "Invoices, UAE VAT and statements.", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing →" },
              { icon: Layers, title: "The cloud ERP", text: "Transport, contracts and finance in one system.", href: "/platform", linkLabel: "Cloud ERP →" },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "Chauffeur and limousine: common questions",
            text: "Short answers about what the Transport module does.",
            variant: "dark",
            columns: 2,
            items: [
              { title: "Is it suitable for a limousine company?", text: "Yes. Limousine and chauffeur jobs are quoted, booked, dispatched to a driver and billed in the same Transport module." },
              { title: "Can we run a monthly contract with a driver?", text: "Yes. A contract can be billed by the month or as a fixed amount, with its trips recorded under it." },
              { title: "Can a quotation become a contract?", text: "Yes. A quotation can be converted into a single trip or into a contract for repeated work." },
              { title: "How are school runs scheduled around terms and holidays?", text: "Trips are generated from route schedules, skipping the holidays set for the school term." },
              { title: "How do drivers see their trips?", text: "In the Android app, where they also move each trip to its next step." },
              { title: "Which billing bases are supported?", text: "Per trip, hour, day, kilometer or passenger, or a monthly or fixed amount." },
            ],
          },
        ]}
        finalCtaTitle="See a transport job from inquiry to invoice"
        finalCtaText="Tell us how chauffeur or limousine work is booked and billed today, and we'll walk you through the Transport module."
      />
    </>
  );
}
