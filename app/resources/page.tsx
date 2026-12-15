import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";

export const metadata: Metadata = {
  title: "Fleet Management Guides & Checklists | FleetArabia",
  description:
    "Free guides for UAE rental and leasing companies: recovering Salik tolls, traffic fines, VAT on invoices, and a vehicle handover checklist.",
  alternates: { canonical: "/resources" },
  openGraph: pageOpenGraph("/resources"),
};

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/resources")} />
    <EnterprisePage
      eyebrow="Resources"
      title="Practical guides for"
      highlight="moving fleet operations off spreadsheets"
      description="Practical guides for rental, leasing, transportation and fleet organizations planning the move from spreadsheets to connected digital operations. If your question isn't covered yet, ask us directly."
      primaryCta={{ label: "Talk to an Expert", href: "/contact#demo-form" }}
      secondaryCta={{ label: "Explore Solutions", href: "/solutions" }}
      proofPoints={["Implementation Guides", "Industry Insights", "No Sign-Up Required"]}
      visual={{
        kind: "docs",
        caption: "New guides",
        docs: [
          { tag: "Guide", title: "Recovering Salik Tolls", href: "/resources/recover-salik-tolls-from-rental-customers" },
          { tag: "Guide", title: "Traffic Fines on Rental Cars", href: "/resources/traffic-fines-on-rental-cars-uae" },
          { tag: "Guide", title: "VAT on Rental and Lease Invoices", href: "/resources/uae-vat-car-rental-lease-invoices" },
        ],
        pending: "All guides and checklists are listed below.",
      }}
      sections={[
        {
          eyebrow: "Featured Resources",
          title: "Practical guides from the FleetArabia team",
          columns: 2,
          text: "Written for the people who run counters, fleets and back offices.",
          items: [
            { tag: "Guide", title: "How to Recover Salik Tolls", text: "Match every crossing to the right agreement, handle the 5% VAT, and bill the customer before the deposit goes back.", href: "/resources/recover-salik-tolls-from-rental-customers", linkLabel: "Read the Salik Guide →" },
            { tag: "Guide", title: "Traffic Fines on Rental Cars", text: "Find who was driving, charge the fine and your fee correctly, and deal with black points and objections.", href: "/resources/traffic-fines-on-rental-cars-uae", linkLabel: "Read the Fines Guide →" },
            { tag: "Guide", title: "UAE VAT on Rental and Lease Invoices", text: "What a tax invoice must show, the 14-day rule, and how to treat tolls, fines, deposits and leases.", href: "/resources/uae-vat-car-rental-lease-invoices", linkLabel: "Read the VAT Guide →" },
            { tag: "Checklist", title: "Vehicle Handover Checklist", text: "What to check, which photos to take, and how to describe damage when a car goes out and when it comes back.", href: "/resources/vehicle-handover-inspection-checklist", linkLabel: "Open the Checklist →" },
            { tag: "Guide", title: "Fleet Digital Transformation Guide", text: "Learn how to modernize rental, leasing, transportation, workshops and fleet operations using connected digital technologies.", href: "/resources/fleet-digital-transformation-guide", linkLabel: "Read Guide →" },
            { tag: "Checklist", title: "ERP Integration Checklist", text: "A practical checklist for bringing fleet operations and finance together: process mapping, master data, what to connect, approvals and month-end testing.", href: "/resources/erp-integration-checklist", linkLabel: "Read Checklist →" },
          ],
        },
      ]}
      finalCtaTitle="Didn't find what you need?"
      finalCtaText="Have a question these guides don't answer yet? Tell us what you're working on and we'll walk you through it."
    />
    </>
  );
}
