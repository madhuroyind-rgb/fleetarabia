import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import staffHome from "@/app/_photos/app/staff-home.jpg";
import creditNoteApproval from "@/app/_photos/app/credit-note-approval.jpg";
import newCustomer from "@/app/_photos/app/new-customer.jpg";
import inspectionPhotos from "@/app/_photos/app/inspection-photos.jpg";
import workshopPipeline from "@/app/_photos/app/workshop-pipeline.jpg";
import driverTripSheet from "@/app/_photos/app/driver-trip-sheet.jpg";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  CalendarCheck,
  CalendarSearch,
  CarFront,
  CheckCheck,
  ClipboardCheck,
  CloudUpload,
  FileText,
  Fingerprint,
  Globe,
  Headset,
  Images,
  KeyRound,
  Laptop,
  Lock,
  MailCheck,
  MonitorSmartphone,
  ReceiptText,
  Route,
  Smartphone,
  Tags,
  Users,
  Wrench,
} from "lucide-react";

// Claims checked in the ERP code and on the live sites on 2026-12-16
// (docs/seo/product-fact-validation.md section I).
// APPLE: the app project can be built for iPhone, but no iPhone build exists and nothing is
// published. Do not write that an iPhone app is available until one is.
// BOOKING: no card payment online; the customer pays at pick-up.
const PATH = "/solutions/portals-mobile-apps";
const TITLE = "B2B Portal, Online Booking & Mobile App | FleetArabia";
const DESCRIPTION =
  "A customer portal for business accounts, an online booking site for car rental, and an Android app for drivers and field staff, all connected to one cloud ERP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function PortalsMobileAppsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="Portals & Mobile Apps"
        title="Customer portal, online booking"
        highlight="and mobile app on one ERP"
        description="Business customers use a portal, private customers book online, and drivers and field staff use an app. All of them read and write the same records as your office, so nothing is copied from one system to another."
        secondaryCta={{ label: "See All Modules", href: "/solutions" }}
        proofPoints={["B2B Customer Portal", "B2C Online Booking", "Android App"]}
        visual={{
          kind: "split",
          caption: "Two doors into one ERP",
          options: [
            { title: "Customers", icon: Globe, points: ["Business portal (B2B)", "Online booking (B2C)", "Invoices and contracts", "Requests and tickets"] },
            { title: "Your people", icon: Smartphone, points: ["Inspections", "Trips", "Workshop jobs", "Approvals"] },
          ],
          footer: "FleetArabia Cloud ERP",
        }}
        sections={[
          {
            id: "customer-portal",
            eyebrow: "B2B Customer Portal",
            title: "Business customers help themselves",
            text: "A company with twenty leased cars asks for the same papers every month. In the portal they find them without calling you.",
            items: [
              { icon: ReceiptText, title: "Invoices and statements", text: "Download invoices, receipts and the statement of account as PDF, or export the list." },
              { icon: KeyRound, title: "Contracts and vehicles", text: "See the contracts, their dates and the vehicles on them." },
              { icon: Headset, title: "Requests and tickets", text: "Send a request with a file attached, follow the answer and reply in the same place." },
              { icon: Users, title: "Several users per company", text: "One company can have more than one user, for example one for accounts and one for the fleet." },
              { icon: FileText, title: "Fines and charges", text: "See the traffic fines, parking and other charges on their own contracts." },
              { icon: Lock, title: "Sign-in by code", text: "A one-time code goes to the registered email address. There is no password to forget or share." },
            ],
          },
          {
            id: "online-booking",
            eyebrow: "B2C Online Booking",
            title: "Private customers book a car online",
            text: "The booking site is connected to the ERP. You decide which cars are shown, at which price and in which branch.",
            items: [
              { icon: CalendarSearch, title: "Search by date and place", text: "The customer chooses the emirate, the dates and a car class, for a daily or a monthly rental." },
              { icon: Tags, title: "The full price first", text: "Rate, extras, deposit and 5% VAT are shown before the customer sends the request." },
              { icon: CalendarCheck, title: "Request becomes a reservation", text: "Your team confirms the request, and it becomes a normal reservation at the counter. Nobody types it again." },
              { icon: Images, title: "You manage the cars", text: "Staff publish the car classes with photos, web prices and extras from inside the ERP." },
              { icon: MailCheck, title: "My bookings", text: "The customer signs in with a code sent by email, sees the booking and can cancel it before pick-up." },
              { icon: CarFront, title: "Pay at pick-up", text: "The customer pays at the counter. Paying on the site is not offered today." },
            ],
          },
          {
            id: "mobile-app",
            eyebrow: "Mobile App",
            title: "An Android app for the people on the road",
            text: "The office works in a browser. Drivers, technicians and supervisors need something that fits in a pocket.",
            screens: [
              { src: staffHome, caption: "Staff home", alt: "FleetArabia Android app home screen for staff, with approvals, tasks, vehicle movements and the fleet overview" },
              { src: creditNoteApproval, caption: "Approve a request", alt: "A credit note request in the FleetArabia app, with the amount, reason and documents, and Reject, Send back and Approve buttons" },
              { src: newCustomer, caption: "New customer", alt: "Adding a new customer in the FleetArabia app, with buttons to scan the passport, driving licence and Emirates ID" },
              { src: inspectionPhotos, caption: "Inspection photos", alt: "Vehicle photographs taken during a handover inspection in the FleetArabia app: front, rear, sides and interior" },
              { src: workshopPipeline, caption: "Workshop queue", alt: "The workshop screen in the FleetArabia app, showing how many vehicles are at each stage from receipt to release" },
              { src: driverTripSheet, caption: "Driver trip sheet", alt: "The driver's trip sheet for the day in the FleetArabia app, with trips, distance and driving time" },
            ],
            items: [
              { icon: ClipboardCheck, title: "Vehicle inspections", text: "Handover and return with photos, fuel level, damage marks and the customer's signature.", href: "/solutions/vehicle-inspection", linkLabel: "Vehicle Inspection" },
              { icon: Route, title: "Trips for drivers", text: "The driver sees the trips of the day and records each step.", href: "/solutions/chauffeur-transport", linkLabel: "Chauffeur & Limousine" },
              { icon: Wrench, title: "Workshop jobs", text: "Receive a vehicle, follow the job card, and record quality check and release.", href: "/solutions/workshop-management", linkLabel: "Workshop Management" },
              { icon: CheckCheck, title: "Approvals", text: "Managers approve, reject or send back a request, with the papers in front of them." },
              { icon: CloudUpload, title: "Weak signal", text: "Work that cannot be sent waits in an outbox on the phone and goes when the connection is back." },
              { icon: Fingerprint, title: "Fingerprint sign-in", text: "After the first sign-in with a password, a fingerprint opens the app." },
            ],
          },
          {
            id: "android-apple",
            eyebrow: "Android and Apple",
            look: "split",
            title: "Which phone can do what",
            text: "So that you can plan the phones before you buy them.",
            items: [
              { icon: Smartphone, title: "Android phones and tablets", text: "The FleetArabia app is available for Android today, with inspections, trips, workshop jobs and approvals." },
              { icon: MonitorSmartphone, title: "iPhone and iPad", text: "An Apple version of the app is not available yet. The customer portal, online booking and employee self-service work in the phone's browser." },
            ],
          },
          {
            id: "connection",
            eyebrow: "How It Is Connected",
            look: "band",
            title: "One set of records behind every screen",
            text: "The portal, the booking site and the app are not separate systems with an overnight copy.",
            items: [
              { icon: Laptop, title: "Same data as the office", text: "An invoice posted in the ERP is the one the customer opens in the portal." },
              { icon: Lock, title: "Separate sign-ins", text: "Customers, booking guests and staff each have their own way in. A customer sees only their own account." },
              { icon: Globe, title: "Link from your website", text: "Put a button on your own website that opens the booking page or the customer portal." },
              { icon: CloudUpload, title: "REST APIs", text: "FleetArabia runs on REST APIs, so other connections can be planned as a project.", href: "/integrations", linkLabel: "Integrations" },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "Portals and apps: common questions",
            text: "Short answers before you plan the rollout.",
            items: [
              { title: "What is the difference between B2B and B2C here?", text: "The B2B portal is for companies that already have an account with you. The B2C site is for private customers who book a car themselves." },
              { title: "Is there an iPhone app?", text: "Not yet. iPhone users work in the browser. Tell us if your team uses iPhones, so we can plan for it." },
              { title: "Can customers pay online?", text: "Not today. The booking is paid at pick-up, and invoices are paid in the usual way and then recorded." },
              { title: "Do we need all three?", text: "No. You can start with the app for inspections, and open the portal later." },
            ],
          },
        ]}
        finalCtaTitle="See it from your customer's side"
        finalCtaText="Book a demo and we'll show you the same contract in the office, in the portal and in the app."
      />
    </>
  );
}
