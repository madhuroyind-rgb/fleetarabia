import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORGANIZATION_ID, SOFTWARE_ID, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import { MODULE_ICONS } from "@/lib/modules";
import { SITE_URL } from "@/lib/site";
import EnterprisePage from "@/components/EnterprisePage";
import {
  BadgeDollarSign,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CarFront,
  CarTaxiFront,
  ChartColumn,
  ClipboardCheck,
  Cloud,
  Handshake,
  KeyRound,
  Layers,
  Lock,
  Package,
  Plug,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Truck,
  UserCheck,
  Workflow,
  Wrench,
} from "lucide-react";

// The Cloud ERP hub (docs/seo/final-page-implementation-spec.md §2.1). FleetArabia IS the ERP:
// its own ledger, VAT, payables and procurement (docs/seo/product-fact-validation.md, class A).
// NOT claimed: connecting to another ERP, HR/payroll as a module, iOS, certifications,
// AI, live tracking, card payments, SENDING e-invoices (they are only prepared), or any country but the UAE.
const PATH = "/platform";
const TITLE = "Cloud ERP for Rental, Leasing & Fleet Businesses | FleetArabia";
const DESCRIPTION =
  "Operations and finance on one data model: rental, leasing, transport and workshop, with ledger, UAE VAT, approvals, roles and audit trail in one cloud ERP.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

// Only what the site itself states. No offers, ratings or operating systems:
// there is no published price, no reviews, and the site names no platforms.
const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: "FleetArabia",
  applicationCategory: "BusinessApplication",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  featureList: Object.keys(MODULE_ICONS),
  publisher: { "@id": ORGANIZATION_ID },
};

// This page IS the product page, so its WebPage names the product as its main entity
// rather than pointing `about` at itself from elsewhere.
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}${PATH}`,
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: "en",
  mainEntity: { "@id": SOFTWARE_ID },
};

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={webPageJsonLd} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="FleetArabia Cloud ERP"
        title="A cloud ERP for rental, leasing,"
        highlight="transport and workshop businesses"
        description="FleetArabia is the ERP itself, not an add-on to another one. Vehicles, contracts, inspections, the workshop, billing and finance run on one data model, with UAE VAT, Salik and AED billing built in. It runs in the cloud or on-premise, in a web browser."
        secondaryCta={{ label: "See the Modules", href: "/solutions" }}
        proofPoints={["Finance Built In", "Built for the UAE", "Cloud or On-Premise"]}
        visual={{
          kind: "stack",
          caption: "One cloud ERP",
          layers: [
            { tag: "Layer 01", label: "People", detail: "Web browser for the office, Android app for the field, portal for customers", icon: Smartphone },
            { tag: "Layer 02", label: "Operations", detail: "Rental, leasing, fleet, inspection, workshop and transport", icon: Workflow },
            { tag: "Layer 03", label: "Back office", detail: "Ledger, VAT, purchasing, HR and payroll", icon: BookOpen },
            { tag: "Layer 04", label: "Control", detail: "Companies, branches, roles, approvals and audit trail", icon: ShieldCheck },
          ],
          footer: "Everything runs on the same data model",
        }}
        sections={[
          {
            eyebrow: "Operations",
            title: "The daily operation, on one set of records",
            text: "Each area has its own screens and its own page. They share vehicles, customers, contracts and finance, so a change made in one place does not have to be typed again in another.",
            items: [
              { icon: CarFront, title: "Car rental", text: "The car rental ERP: reservations, rental agreements, handover and return inspections, Salik and fine charges, invoices.", href: "/solutions/car-rental-software", linkLabel: "Car Rental Software" },
              { icon: KeyRound, title: "Fleet leasing", text: "The leasing ERP: quotations the customer accepts by link, lease agreements and recurring lease billing.", href: "/solutions/fleet-leasing", linkLabel: "Fleet Leasing" },
              { icon: Truck, title: "Fleet management", text: "The vehicle and driver register, transfers between branches, fuel-card statements and accident cases.", href: "/solutions/fleet-management", linkLabel: "Fleet Management" },
              { icon: ClipboardCheck, title: "Vehicle inspection", text: "Handover and return inspections with photos, signatures, fuel level and damage marked on a diagram.", href: "/solutions/vehicle-inspection", linkLabel: "Vehicle Inspection" },
              { icon: Wrench, title: "Workshop management", text: "The workshop ERP: from service booking and receipt to estimate, job card, quality check, release and invoice.", href: "/solutions/workshop-management", linkLabel: "Workshop Management" },
              { icon: ReceiptText, title: "Billing & invoicing", text: "Invoices raised from the contract, UAE VAT on every line, credit notes and customer statements.", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing" },
              { icon: CarTaxiFront, title: "Chauffeur & limousine", text: "The transport ERP: inquiries, quotations, dispatch, trips with a driver, and contract billing.", href: "/solutions/chauffeur-transport", linkLabel: "Chauffeur & Limousine" },
              { icon: BadgeDollarSign, title: "Car sales", text: "Sell the cars that leave your fleet, or run a dealership with stock, quotations and trade-in.", href: "/solutions/car-sales", linkLabel: "Car Sales" },
            ],
          },
          {
            eyebrow: "Back Office",
            title: "Finance, sales, purchasing and people",
            text: "These are not separate systems that the operation feeds. They are part of the same ERP, with the same customers, suppliers, approvals and ledger.",
            items: [
              { icon: BookOpen, title: "Finance & accounting", text: "Ledger, payables, receivables, cash and bank, fixed assets, budgets, the VAT return and statements.", href: "/solutions/finance-accounting", linkLabel: "Finance & Accounting" },
              { icon: Handshake, title: "CRM & sales", text: "Leads, opportunities, quotations, sales orders, customer tickets and feedback.", href: "/solutions/crm-sales", linkLabel: "CRM & Sales" },
              { icon: Package, title: "Procurement & inventory", text: "From the purchase request to the LPO, receipt, supplier invoice and payment, with stock by location.", href: "/solutions/procurement-inventory", linkLabel: "Procurement & Inventory" },
              { icon: BriefcaseBusiness, title: "HR & payroll", text: "Employee records, leave, attendance, recruitment, UAE payroll, gratuity and the WPS salary file.", href: "/solutions/hr-payroll", linkLabel: "HR & Payroll" },
              { icon: UserCheck, title: "Self-service", text: "Employees ask for leave and see payslips. Managers approve from one list.", href: "/solutions/employee-self-service", linkLabel: "Employee & Manager Self-Service" },
              { icon: Layers, title: "All modules", text: "Every module on one page, including dashboards and reports.", href: "/solutions", linkLabel: "All Modules" },
            ],
          },
          {
            eyebrow: "Companies and Control",
            look: "band",
            title: "Several companies, branches and approvals",
            text: "One installation holds several companies and their branches and locations. Access, approvals and the audit trail follow the same rules everywhere.",
            items: [
              { icon: Building2, title: "Companies and branches", text: "Records are kept per company, region, branch and location." },
              { icon: Lock, title: "Roles and sign-in", text: "Role-based access, and multi-factor sign-in." },
              { icon: Workflow, title: "Approval workflows", text: "Operational and financial approvals, set up per workflow." },
              { icon: ShieldCheck, title: "Audit trail", text: "Changes are recorded, so every transaction can be traced." },
            ],
          },
          {
            eyebrow: "In the Field and for Customers",
            title: "Beyond the office browser",
            text: "Staff in the field use the Android app; business customers use the customer portal, and private customers can book online; new customers can be onboarded by scanning their documents.",
            items: [
              { icon: Smartphone, title: "Android app", text: "Vehicle inspections, trips, workshop jobs and approvals for drivers, technicians and operations staff." },
              { icon: Handshake, title: "Customer portal", text: "Business customers see their invoices, statements and contracts and raise requests.", href: "/solutions/portals-mobile-apps", linkLabel: "Portals & Mobile Apps" },
              { icon: ClipboardCheck, title: "Document scanning", text: "Customer ID and license scans fill in the onboarding form; a person confirms the values." },
              { icon: ChartColumn, title: "Dashboards and reports", text: "Dashboards and reports that read the same records the teams work in." },
            ],
          },
          {
            eyebrow: "Outside Data",
            look: "split",
            title: "Imports that land on the right record",
            text: "Salik tolls, traffic fines, parking charges and ENOC or ADNOC fuel-card statements are imported and matched to the right vehicle and contract. A Traccar GPS tracking server can be connected, and the system runs on REST APIs.",
            items: [
              { icon: Plug, title: "Integrations and imports", text: "What comes in, and how it is matched.", href: "/integrations", linkLabel: "Integrations" },
              { icon: Cloud, title: "Cloud or on-premise", text: "We offer both: a cloud subscription hosted by FleetArabia, with no servers to buy or maintain, or an on-premise installation on your own servers. Either way it is used in a web browser.", href: "/deployment", linkLabel: "Deployment" },
            ],
          },
          {
            eyebrow: "Getting Started",
            look: "split",
            title: "Implementation with the team",
            text: "Implementation covers process mapping, configuration, data migration, training and go-live support.",
            items: [
              { icon: Handshake, title: "Implementation services", text: "ERP implementation, data migration, training and support.", href: "/services", linkLabel: "Services" },
              { icon: Layers, title: "Start with one module", text: "Begin with the area that hurts most, then add others on the same data.", href: "/contact#demo-form", linkLabel: "Book a Demo" },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "Cloud ERP: common questions",
            text: "Short answers about FleetArabia as an ERP.",
            items: [
              { title: "Is FleetArabia an ERP or an add-on?", text: "An ERP. Operations and finance, including the ledger, UAE VAT and payables, are in the same system." },
              { title: "Can we start with one module?", text: "Yes. Start with one solution area and add others later; they all share the same records." },
              { title: "Does it handle UAE VAT?", text: "Yes. VAT is decided for every invoice line, and the finance module includes a VAT return screen." },
              { title: "Can several companies share one installation?", text: "Yes. Records are kept per company, region, branch and location within one installation." },
              { title: "How is it hosted?", text: "Both ways: as a cloud subscription hosted by FleetArabia, or on-premise, on your own servers. Either way it is used through a web browser." },
              { title: "Is there a mobile app?", text: "Yes, an Android app for drivers, workshop technicians and operations staff." },
            ],
          },
        ]}
        finalCtaTitle="See the cloud ERP with your own operation"
        finalCtaText="Tell us which of rental, leasing, transport or the workshop matters most, and we'll walk you through it in one system."
      />
    </>
  );
}
