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
      title="Free guides for UAE rental,"
      highlight="leasing and fleet businesses"
      description="Plain guides on the rules and daily work that cost rental and leasing companies money when they go wrong: e-invoicing from 2027, VAT on invoices, Salik tolls, traffic fines, vehicle handover, and choosing and moving to an ERP. Free to read, no sign-up."
      primaryCta={{ label: "Talk to an Expert", href: "/contact#demo-form" }}
      secondaryCta={{ label: "Explore Solutions", href: "/solutions" }}
      proofPoints={["Based on Official Texts", "Dated on Every Guide", "No Sign-Up Required"]}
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
          eyebrow: "Tax, Tolls & Fines",
          title: "Tax, tolls and fines",
          text: "The rules every invoice must follow, and the charges that arrive after the car has come back.",
          items: [
            { tag: "Guide", title: "UAE E-Invoicing for Rental Companies", text: "Who must start on January 1 or July 1, 2027, which rental invoices are included, the penalties, and a plan to prepare.", href: "/resources/uae-e-invoicing-car-rental-companies", linkLabel: "Read the E-Invoicing Guide" },
            { tag: "Guide", title: "UAE VAT on Rental and Lease Invoices", text: "What a tax invoice must show, the 14-day rule, and how to treat tolls, fines, deposits and leases.", href: "/resources/uae-vat-car-rental-lease-invoices", linkLabel: "Read the VAT Guide" },
            { tag: "Guide", title: "How to Recover Salik Tolls", text: "Match every crossing to the right agreement, handle the 5% VAT, and bill the customer before the deposit goes back.", href: "/resources/recover-salik-tolls-from-rental-customers", linkLabel: "Read the Salik Guide" },
            { tag: "Guide", title: "Traffic Fines on Rental Cars", text: "Find who was driving, charge the fine and your fee correctly, and deal with black points and objections.", href: "/resources/traffic-fines-on-rental-cars-uae", linkLabel: "Read the Fines Guide" },
          ],
        },
        {
          eyebrow: "Operations & Software",
          title: "Handover, and choosing your software",
          text: "For the counter, and for the day you decide to replace spreadsheets or an old system.",
          items: [
            { tag: "Checklist", title: "Vehicle Handover Checklist", text: "What to check, which photos to take, and how to describe damage when a car goes out and when it comes back.", href: "/resources/vehicle-handover-inspection-checklist", linkLabel: "Open the Checklist" },
            { tag: "Guide", title: "Moving Off Spreadsheets", text: "Which file to replace first, how to clean your data, a plan for the first month, and five numbers to measure.", href: "/resources/fleet-digital-transformation-guide", linkLabel: "Read the Guide" },
            { tag: "Checklist", title: "How to Choose an ERP", text: "Questions for every supplier, seven cases to test in the demo, and what to agree before you sign.", href: "/resources/erp-integration-checklist", linkLabel: "Open the ERP Checklist" },
          ],
        },
        {
          eyebrow: "Which Guide?",
          look: "plain",
          title: "Start from the problem in front of you",
          text: "Six everyday situations, and the guide that answers each one.",
          items: [
            { title: "A customer says a Salik crossing was not theirs", text: "Compare the date and time of the crossing with the hire period, and charge it, with VAT, to the agreement that was open at that moment.", href: "/resources/recover-salik-tolls-from-rental-customers", linkLabel: "Salik guide" },
            { title: "A fine arrived for a car that was on hire", text: "Work out who had the car at that minute, charge the fine and your admin fee correctly, and handle an objection.", href: "/resources/traffic-fines-on-rental-cars-uae", linkLabel: "Fines guide" },
            { title: "Your invoices must become e-invoices", text: "Check whether your start date is January 1 or July 1, 2027, and what to prepare before then.", href: "/resources/uae-e-invoicing-car-rental-companies", linkLabel: "E-invoicing guide" },
            { title: "Not sure whether a deposit or a fine carries VAT", text: "See which charges on a rental or lease invoice carry 5% VAT, and which do not.", href: "/resources/uae-vat-car-rental-lease-invoices", linkLabel: "VAT guide" },
            { title: "A customer disputes damage at return", text: "Photos, fuel level, odometer and signatures taken at check-out settle most arguments before they start.", href: "/resources/vehicle-handover-inspection-checklist", linkLabel: "Handover checklist" },
            { title: "You are comparing ERP suppliers", text: "Ask every supplier the same questions and test the same seven cases in each demo, so the answers can be compared.", href: "/resources/erp-integration-checklist", linkLabel: "ERP checklist" },
          ],
        },
        {
          eyebrow: "How We Write Them",
          look: "plain",
          title: "How these guides are written",
          text: "So you know what you can rely on, and what to check yourself.",
          items: [
            { title: "Based on official texts", text: "The tax, toll and fine guides follow official texts from the Ministry of Finance, the Federal Tax Authority and the traffic authorities, as they stood on the date shown." },
            { title: "Dated", text: "Every guide shows when it was published or rewritten. Rules change, so check the date before you act on it." },
            { title: "Invented figures", text: "Worked examples use made-up amounts and names, never a real customer or a real invoice." },
            { title: "Not legal or tax advice", text: "The guides explain the rules in general. Confirm your own case with your tax adviser or the authority." },
          ],
        },
        {
          eyebrow: "Questions",
          look: "faq",
          title: "Common questions",
          items: [
            { title: "Are the guides free?", text: "Yes. Every guide and checklist is free to read, with no sign-up and no email address needed." },
            { title: "Do we need FleetArabia to use them?", text: "No. The guides describe the rule and the steps. You can follow them in any system, or in a spreadsheet." },
            { title: "How current are they?", text: "Each guide shows the date its rules were checked. If you see a rule that has changed since, tell us and we will check the guide again." },
            { title: "Can you show us how a guide works in FleetArabia?", text: "Yes. Book a demo and we show the same steps in FleetArabia, for example a Salik file matched to agreements or a fine allocated to the driver." },
          ],
        },
      ]}
      finalCtaTitle="Didn't find what you need?"
      finalCtaText="Have a question these guides don't answer yet? Tell us what you're working on and we'll walk you through it."
    />
    </>
  );
}
