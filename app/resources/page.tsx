import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";

export const metadata: Metadata = {
  title: "Fleet Management Guides & Checklists | FleetArabia",
  description:
    "Free guides for UAE rental and leasing companies: e-invoicing in 2027, Salik tolls, traffic fines, VAT on invoices, and a vehicle handover checklist.",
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
          { tag: "Guide", title: "UAE E-Invoicing in 2027", href: "/resources/uae-e-invoicing-car-rental-companies" },
          { tag: "Guide", title: "Recovering Salik Tolls", href: "/resources/recover-salik-tolls-from-rental-customers" },
          { tag: "Guide", title: "Traffic Fines on Rental Cars", href: "/resources/traffic-fines-on-rental-cars-uae" },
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
            { tag: "Guide", title: "UAE E-Invoicing for Rental Companies", text: "Who must start on January 1 or July 1, 2027, which rental invoices are included, the penalties, and a plan to prepare.", href: "/resources/uae-e-invoicing-car-rental-companies", linkLabel: "Read the E-Invoicing Guide →" },
            { tag: "Guide", title: "How to Recover Salik Tolls", text: "Match every crossing to the right agreement, handle the 5% VAT, and bill the customer before the deposit goes back.", href: "/resources/recover-salik-tolls-from-rental-customers", linkLabel: "Read the Salik Guide →" },
            { tag: "Guide", title: "Traffic Fines on Rental Cars", text: "Find who was driving, charge the fine and your fee correctly, and deal with black points and objections.", href: "/resources/traffic-fines-on-rental-cars-uae", linkLabel: "Read the Fines Guide →" },
            { tag: "Guide", title: "UAE VAT on Rental and Lease Invoices", text: "What a tax invoice must show, the 14-day rule, and how to treat tolls, fines, deposits and leases.", href: "/resources/uae-vat-car-rental-lease-invoices", linkLabel: "Read the VAT Guide →" },
            { tag: "Checklist", title: "Vehicle Handover Checklist", text: "What to check, which photos to take, and how to describe damage when a car goes out and when it comes back.", href: "/resources/vehicle-handover-inspection-checklist", linkLabel: "Open the Checklist →" },
            { tag: "Guide", title: "Moving Off Spreadsheets", text: "Which file to replace first, how to clean your data, a plan for the first month, and five numbers to measure.", href: "/resources/fleet-digital-transformation-guide", linkLabel: "Read the Guide →" },
            { tag: "Checklist", title: "How to Choose an ERP", text: "Questions for every supplier, seven cases to test in the demo, and what to agree before you sign.", href: "/resources/erp-integration-checklist", linkLabel: "Open the ERP Checklist →" },
          ],
        },
      ]}
      finalCtaTitle="Didn't find what you need?"
      finalCtaText="Have a question these guides don't answer yet? Tell us what you're working on and we'll walk you through it."
    />
    </>
  );
}
