import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Banknote, Building2, CalendarDays, Cloud, FileText, Flag, Layers, Mail, MonitorPlay, Plug, Server, Settings2, Smartphone, Wrench } from "lucide-react";

// Company information only, from facts already on this site. Not an offer of shares: keep it that way.
const WRITE = `mailto:sales@fleetarabia.com?subject=${encodeURIComponent("Investor inquiry")}`;

export const metadata: Metadata = {
  title: "Investors: The Company Behind FleetArabia Cloud ERP",
  description:
    "For investors: what FleetArabia has built for rental, leasing and workshop businesses, how it earns, what is ready, what is not, and how to talk to us.",
  alternates: { canonical: "/investors" },
  openGraph: pageOpenGraph("/investors"),
};

export default function InvestorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/investors")} />
      <EnterprisePage
        eyebrow="Investors"
        title="One system for businesses that rent, lease and repair vehicles"
        description="FleetArabia Technology LLC is a young software company with a product that is already built: mobility operations and a complete cloud ERP on the same records. This page says what exists, how we earn, and what is still ahead of us."
        primaryCta={{ label: "Write to Us", href: WRITE }}
        secondaryCta={{ label: "About FleetArabia", href: "/company" }}
        proofPoints={["Software Company", "Product Built", "Sharjah, UAE"]}
        visual={{
          kind: "facts",
          caption: "The company today",
          facts: [
            { label: "Company", detail: "FleetArabia Technology LLC, Sharjah Media City", icon: Building2 },
            { label: "Established", detail: "December 29, 2026", icon: CalendarDays },
            { label: "Product", detail: "16 modules on one cloud ERP, and an Android app", icon: Layers },
            { label: "Stage", detail: "Early: a new company with a product already built", icon: Flag },
          ],
        }}
        sections={[
          {
            eyebrow: "The Problem",
            look: "split",
            title: "A fleet business runs on too many programs",
            text: "One for rentals, another for the workshop, a third for the accounts, and spreadsheets in between.",
            items: [
              { title: "The same car is typed in several times", text: "The counter, the workshop and the accounts each keep their own record, and the records do not agree." },
              { title: "Charges arrive after the customer has left", text: "Tolls, traffic fines and parking come later. Somebody has to find out who had the car, and charge the right contract." },
              { title: "General software does not know a rental", text: "Handover, return, replacement car, fuel level and damage are daily work here. Ordinary accounting software has no place for them." },
            ],
          },
          {
            eyebrow: "What We Built",
            title: "The product exists, and you can see it work",
            text: "You do not have to judge a plan. We can show you a rental from the booking to the ledger.",
            items: [
              { icon: Wrench, title: "Mobility operations", text: "Car rental, leasing, chauffeur and limousine, car sales, inspection, workshop and fleet management.", href: "/solutions", linkLabel: "All Modules" },
              { icon: Banknote, title: "A complete cloud ERP", text: "Finance with UAE VAT, fixed assets, billing, CRM, purchasing, inventory, HR and payroll.", href: "/platform", linkLabel: "Cloud ERP" },
              { icon: Smartphone, title: "Portals and an Android app", text: "A portal for business customers, online booking, and an app for drivers and field staff.", href: "/solutions/portals-mobile-apps", linkLabel: "Portals & Mobile Apps" },
              { icon: Plug, title: "UAE rules and charges", text: "Salik, traffic fines, parking and fuel-card statements matched to the right contract.", href: "/integrations", linkLabel: "Integrations" },
            ],
          },
          {
            eyebrow: "How We Earn",
            title: "Software, and the work to set it up",
            text: "The price depends on the modules, the companies and branches, and the number of users.",
            items: [
              { icon: Cloud, title: "Subscription", text: "We host the system and apply the updates. The customer pays for as long as they use it." },
              { icon: Server, title: "On-premise", text: "The system is installed on the customer's own servers." },
              { icon: Settings2, title: "Implementation", text: "A one-time cost for every customer: setup, data migration and training." },
              { icon: Layers, title: "More modules later", text: "A business can start with one module and add the next on the same records." },
            ],
          },
          {
            eyebrow: "Where We Are",
            look: "band",
            title: "What is ready, and what is not",
            text: "An investor should hear this from us first.",
            items: [
              { title: "Ready", text: "The modules on this website. Our pages say what the product does today." },
              { title: "Not ready yet", text: "Sending e-invoices needs a connection to an Accredited Service Provider. There is no iPhone app." },
              { title: "Next markets", text: "Built and set up for the UAE today. Each new country needs its own VAT and rules set up first." },
            ],
          },
          {
            eyebrow: "Why Now",
            look: "split",
            title: "E-invoicing makes old systems a problem",
            text: "The UAE has started electronic invoicing, and it asks for clean, structured data.",
            items: [
              { title: "The dates are official", text: "Companies with revenue of AED 50 million or more start on January 1, 2027. Smaller companies start on July 1, 2027.", href: "/resources/uae-e-invoicing-car-rental-companies", linkLabel: "E-Invoicing Guide" },
              { title: "Spreadsheets cannot do it", text: "An electronic invoice is a structured file, not a PDF. FleetArabia already builds and checks that file." },
            ],
          },
          {
            eyebrow: "Talk to Us",
            title: "Three steps, no long form",
            items: [
              { icon: Mail, title: "1. Write to us", text: "Tell us who you are, and what kind of companies you invest in.", href: WRITE, linkLabel: "Write to Us" },
              { icon: MonitorPlay, title: "2. See the product", text: "A live demo with your own questions, not a recorded film." },
              { icon: FileText, title: "3. Ask for the details", text: "Company papers and figures are shared directly with you, not on a public page." },
            ],
          },
          {
            eyebrow: "Questions",
            look: "faq",
            title: "Investors: common questions",
            items: [
              { title: "Is this an offer to buy shares?", text: "No. This page is information about the company. It is not an offer or an invitation to buy shares or any other security, and it is not investment advice." },
              { title: "Do you publish revenue or forecasts?", text: "No. The company was formed on December 29, 2026, so there are no yearly accounts yet. We do not put estimates on a public page." },
              { title: "Is FleetArabia a car rental company?", text: "No. We make the software. It is built for rental, leasing, transport and workshop companies." },
              { title: "Where is the team?", text: "Our offices are in Sharjah, UAE, and in Pune and Patna, India." },
            ],
          },
        ]}
        finalCtaTitle="See the product before you decide anything"
        finalCtaText="Book a demo and follow one rental from the booking to the invoice and the ledger."
      />
    </>
  );
}
