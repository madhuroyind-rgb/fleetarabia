import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";

export const metadata: Metadata = {
  title: "Fleet Management Guides & Checklists | FleetArabia",
  description:
    "Free guides and checklists for UAE rental and fleet companies: recovering Salik tolls, vehicle handover inspections, and moving off spreadsheets.",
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
        caption: "Available now",
        docs: [
          { tag: "Guide", title: "Recovering Salik Tolls", href: "/resources/recover-salik-tolls-from-rental-customers" },
          { tag: "Checklist", title: "Vehicle Handover Checklist", href: "/resources/vehicle-handover-inspection-checklist" },
          { tag: "Guide", title: "Fleet Digital Transformation Guide", href: "/resources/fleet-digital-transformation-guide" },
          { tag: "Checklist", title: "ERP Integration Checklist", href: "/resources/erp-integration-checklist" },
        ],
        pending: "More guides are in progress — ask us about any topic in the meantime.",
      }}
      sections={[
        {
          eyebrow: "Featured Resources",
          title: "Practical guides from the FleetArabia team",
          columns: 2,
          text: "Written for the people who run counters, fleets and back offices.",
          items: [
            { tag: "Guide", title: "How to Recover Salik Tolls", text: "Match every crossing to the right agreement, handle the 5% VAT, and bill the customer before the deposit goes back.", href: "/resources/recover-salik-tolls-from-rental-customers", linkLabel: "Read the Salik Guide →" },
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
