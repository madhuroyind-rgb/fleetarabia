import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Briefcase, Building2, Car, CarFront, CarTaxiFront, KeyRound, Wrench } from "lucide-react";

// Audit 2026-12-21: "Government & Public Sector", lease "renewals / maintenance planning",
// "every size / enterprise scalability" and the analytics wording were removed: not in
// docs/seo/product-fact-validation.md section D. Every text below uses D-items only.
export const metadata: Metadata = {
  title: "Mobility Businesses FleetArabia Is Built For | FleetArabia",
  description:
    "One system for car rental, leasing, chauffeur and limousine, car dealers, company fleets, workshops and mobility groups that run several companies.",
  alternates: { canonical: "/industries" },
  openGraph: pageOpenGraph("/industries"),
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/industries")} />
      <EnterprisePage
        eyebrow="Industries"
        title="Seven kinds of mobility business,"
        highlight="one system"
        description="Each of these businesses earns money in its own way: rentals, leases, trips, car sales or workshop jobs. FleetArabia has a module for each, with the same cloud ERP behind all of them. Start with the module that matches your business and add others later."
        primaryCta={{ label: "Book a Demo", href: "/contact#demo-form" }}
        secondaryCta={{ label: "See the modules", href: "/solutions" }}
        proofPoints={["One System", "Start With One Module", "Built for the UAE"]}
        visual={{
          kind: "tiles",
          caption: "Who FleetArabia is for",
          items: [
            { label: "Car Rental", icon: Car },
            { label: "Leasing", icon: KeyRound },
            { label: "Chauffeur & Limousine", icon: CarTaxiFront },
            { label: "Car Dealers", icon: CarFront },
            { label: "Company Fleets", icon: Briefcase },
            { label: "Workshops", icon: Wrench },
            { label: "Mobility Groups", icon: Building2 },
          ],
        }}
        sections={[
          {
            eyebrow: "Industries We Serve",
            title: "What each business runs in FleetArabia",
            text: "The module that fits your business, and where to read more about it.",
            items: [
              { icon: Car, title: "Car rental companies", href: "/solutions/car-rental-software", linkLabel: "Car Rental Software", text: "Reservations, rental agreements, vehicle delivery and return, replacements and extensions, with Salik and traffic fine charges matched to the agreement." },
              { icon: KeyRound, title: "Leasing companies", href: "/solutions/fleet-leasing", linkLabel: "Fleet Leasing", text: "Lease quotations your customer accepts, converted into agreements, with recurring lease billing and replacement vehicles against the lease." },
              { icon: CarTaxiFront, title: "Chauffeur and limousine services", href: "/solutions/chauffeur-transport", linkLabel: "Chauffeur & Limousine", text: "Inquiries and quotations, contracts, trips on a dispatch board, driver attendance, and billing per trip, hour, day or kilometer." },
              { icon: CarFront, title: "Car dealers", href: "/solutions/car-sales", linkLabel: "Car Sales", text: "Stock by chassis number, leads, quotations, bookings, trade-in and delivery, for new and used cars." },
              { icon: Briefcase, title: "Company fleets", href: "/solutions/fleet-management", linkLabel: "Fleet Management", text: "A register of every vehicle, driver records with licence and document expiry dates, workshop jobs and fuel-card statement imports." },
              { icon: Wrench, title: "Workshops", href: "/solutions/workshop-management", linkLabel: "Workshop Management", text: "From service booking and vehicle receipt to estimate and approval, job card, parts and labor, quality check and road test, release and invoice." },
              { icon: Building2, title: "Mobility groups", href: "/platform", linkLabel: "Cloud ERP", text: "Several companies and branches in one system, with role-based access, approval workflows and the finance of each company in the same ERP." },
            ],
          },
          {
            eyebrow: "Why FleetArabia",
            title: "What every one of them gets",
            text: "Whichever module you start with, these come with it.",
            items: [
              { title: "A cloud ERP behind it", text: "Ledger, journals, trial balance, payables, receivables and the UAE VAT return in the same system as your operation." },
              { title: "UAE built in", text: "Salik, traffic fines and parking charges matched to the right contract, and UAE VAT on every invoice line." },
              { title: "Several companies and branches", text: "Each company and branch with its own records, and role-based access to decide who sees what." },
              { title: "Dashboards from the same records", text: "Vehicles, drivers, contracts, workshop jobs and fuel spend on dashboards that read the records your teams work in." },
              { title: "Access control and audit trail", text: "Role-based access, multi-factor sign-in, approvals, and a record of who changed what." },
              { title: "Start with one module", text: "Begin with the area that matters most, then add the next module on the same vehicles, customers and accounts." },
            ],
          },
          {
            eyebrow: "More Than One",
            look: "plain",
            title: "When one company runs several kinds of business",
            text: "Many mobility companies rent, lease and repair at the same time. In FleetArabia these are modules of one system, not separate programs to connect.",
            items: [
              { title: "Rental and leasing", text: "Short rentals and corporate leases sit on the same vehicle register, the same customers and the same ledger, so a customer who rents today and leases next year stays one customer record." },
              { title: "Rental with your own workshop", text: "Workshop jobs are opened on the same vehicle records the rental counter uses, from vehicle receipt and estimate to job card, quality check and release." },
              { title: "Rental and chauffeur service", text: "Trips, drivers and billing per trip, hour, day or kilometer run next to your rental agreements, with one customer list and one set of invoices." },
              { title: "A dealer that also rents", text: "Car sales stock, leads and quotations sit next to the rental fleet, in the same system as your customers and vehicles." },
            ],
          },
          {
            eyebrow: "Where to Start",
            look: "split",
            title: "Where most teams begin",
            text: "A suggestion, not a rule: start where the most work is done by hand today.",
            items: [
              { title: "Rental and leasing companies", text: "Begin with car rental or leasing together with billing, so agreements, Salik, fines and invoices are in one place from the first day." },
              { title: "Company fleets", text: "Begin with fleet management: the vehicle and driver register, document expiry dates, fuel-card imports and accident cases." },
              { title: "Workshops and groups", text: "Begin with the workshop or with finance, then add the other modules on the same vehicles, customers and accounts." },
            ],
          },
          {
            eyebrow: "Questions",
            look: "faq",
            title: "Common questions",
            items: [
              { title: "We only rent cars. Do we need the whole ERP?", text: "No. Start with car rental and billing. Finance, HR and payroll, procurement and the other modules can be added later on the same data." },
              { title: "We run rental and chauffeur trips. One system or two?", text: "One. Rental agreements and transport contracts are modules of the same system, with one customer list, one set of invoices and one ledger." },
              { title: "Our vehicles are only for our own staff. Is it for us?", text: "Yes. Company fleets use fleet management: a register of vehicles and drivers, licence and document expiry dates, workshop jobs, fuel-card statements and accident cases." },
              { title: "Do you work outside the UAE?", text: "FleetArabia is built for the UAE today. For other countries, we set up the country's VAT and rules with you." },
              { title: "Is FleetArabia a rental company?", text: "No. FleetArabia makes the software. It does not rent, lease or sell vehicles." },
              { title: "How do we start?", text: "Book a demo and tell us which kinds of business you run. We show the modules for each, and the quotation covers the modules, branches and users you need." },
            ],
          },
        ]}
        finalCtaTitle="Tell us which kind of business you run"
        finalCtaText="FleetArabia puts vehicles, contracts, drivers, workshop, billing and finance in one system. Tell us how your business runs today."
      />
    </>
  );
}
