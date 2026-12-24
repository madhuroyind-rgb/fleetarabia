import type { Metadata } from "next";
import { FileSignature, Fuel, Landmark, ReceiptText, Satellite, SquareParking } from "lucide-react";
import EnterprisePage from "@/components/EnterprisePage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Salik, Traffic Fines & Fuel Data Integrations | FleetArabia",
  description:
    "Bring Salik tolls, traffic fines, parking charges and fuel-card statements into FleetArabia and match them to the right vehicle and contract.",
  alternates: { canonical: "/integrations" },
  openGraph: pageOpenGraph("/integrations"),
};

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/integrations")} />
      <EnterprisePage
        eyebrow="Integrations & Data Imports"
        title="Bring Salik, TARS, fines, parking and fuel data into your fleet ERP"
        description="Import Salik tolls, traffic fines, parking charges and fuel-card statements and match each one to the right vehicle and contract. FleetArabia can also connect to a Traccar GPS tracking server, and runs on REST APIs."
        primaryCta={{ label: "Talk to an Integration Expert", href: "/contact#demo-form" }}
        secondaryCta={{ label: "Explore the Platform", href: "/platform" }}
        proofPoints={["REST APIs", "File & Data Imports", "Matched to the Right Contract"]}
        visual={{
          kind: "bridge",
          caption: "Outside data, matched to the right record",
          left: { title: "FleetArabia", items: ["Rental & Leasing", "Fleet & Workshop", "Billing", "Drivers"] },
          center: "Imports & APIs",
          right: [
            { label: "Salik Tolls", icon: ReceiptText },
            { label: "TARS (RTA)", icon: FileSignature },
            { label: "Traffic Fines", icon: Landmark },
            { label: "Parking Charges", icon: SquareParking },
            { label: "Fuel-Card Statements", icon: Fuel },
            { label: "GPS Tracking Server", icon: Satellite },
          ],
        }}
        sections={[
        {
          eyebrow: "What Connects",
          title: "Outside data, in the same system",
          text: "Toll, fine, parking and fuel data are imported and matched to the right vehicle and contract.",
          items: [
          {
            title: "Finance Built In",
            href: "/solutions/billing-finance",
            linkLabel: "Billing & Invoicing",
            text: "Contracts, invoices, receipts and VAT are recorded in the same system as your operations.",
          },
          {
            title: "Tolls, Fines & Parking",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import Salik, traffic-fine and parking files and match every charge to the right vehicle, contract and customer.",
          },
          {
            title: "Fuel-Card Statements",
            href: "/solutions/fleet-management#fuel",
            linkLabel: "Fuel in Fleet Management",
            text: "Import ENOC and ADNOC fuel-card statements, with a check that stops the same file being imported twice.",
          },
          {
            id: "gps",
            title: "GPS Tracking Server",
            text: "FleetArabia connects to a Traccar GPS tracking server, configured during implementation.",
          },
          {
            title: "Customer Portal & CRM",
            text: "Business customers see invoices, statements and contracts and raise requests in the customer portal; leads and tickets are handled in FleetArabia's CRM.",
          },
          {
            title: "APIs",
            text: "The system runs on REST APIs. Integrations such as a traffic-fine data feed are set up during implementation.",
          },
          {
            title: "Dashboards & Reports",
            text: "Dashboards, reports and bulk downloads of operational and financial data.",
          },
          {
            title: "Cloud or On-Premise",
            text: "FleetArabia runs as a cloud subscription or on your own servers, and is used through a web browser.",
          },
          ],
        },
        {
          eyebrow: "Built for the UAE",
          look: "cards",
          title: "UAE operations built in",
          text: "Salik tolls, UAE traffic fines, parking charges, UAE VAT and AED billing are part of the product.",
          items: [
          {
            id: "salik",
            title: "Salik Toll Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import Salik toll files. Each crossing is matched to the contract that had the vehicle at that moment, and invoiced.",
            tag: "UAE",
          },
          {
            id: "fines",
            title: "Traffic Fine Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import fines from a file or a data feed, find who had the vehicle at the time, then allocate, verify, dispute and notify by email.",
            tag: "UAE",
          },
          {
            id: "parking",
            title: "Parking Charge Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import parking charge files and match each charge to the vehicle and the contract it was on.",
            tag: "UAE",
          },
          {
            id: "fuel",
            title: "Fuel-Card Statement Import",
            href: "/solutions/fleet-management#fuel",
            linkLabel: "Fuel in Fleet Management",
            text: "Import ENOC and ADNOC fuel-card statements and review fuel spend by vehicle, card and station.",
            tag: "ENOC & ADNOC",
          },
          ],
        },
        {
          eyebrow: "Supported Imports & Connections",
          look: "ticks",
          title: "Imports that land on the right record",
          text: "Tolls, fines, parking and fuel data are matched to the vehicle, contract and customer they belong to; anything that cannot be matched waits in an exception queue.",
          items: [
            { title: "Salik Toll Files" },
            { title: "TARS (RTA)" },
            { title: "Traffic-Fine Files & Data Feed" },
            { title: "Parking Charge Files" },
            { title: "ENOC & ADNOC Fuel Statements" },
            { title: "GPS Tracking Server (Traccar)" },
            { title: "Customer Portal" },
            { title: "Email Notifications" },
            { title: "REST APIs" },
          ],
        },
        {
          eyebrow: "Why FleetArabia",
          look: "ticks",
          title: "Why FleetArabia integration?",
          items: [
            { title: "Multi-Factor Sign-In" },
            { title: "Role-Based Access" },
            { title: "Multi-Company & Multi-Branch" },
            { title: "Exception Queues for Unmatched Charges" },
            { title: "Audit Logs" },
          ],
        },
        ]}
        finalCtaTitle="One system for your fleet and its data"
        finalCtaText="FleetArabia brings operations, finance, vehicles, drivers and customers into one cloud ERP, with outside data imported and matched instead of re-keyed."
      />
    </>
  );
}
