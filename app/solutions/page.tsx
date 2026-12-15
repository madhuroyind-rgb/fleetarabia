import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { MODULE_ICONS } from "@/lib/modules";
import { Globe, Handshake, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Fleet, Rental & Leasing Software Modules | FleetArabia",
  description:
    "Rental, leasing, workshop, finance, CRM, procurement, HR and payroll modules on one cloud ERP. Start with one module, or run them together on the same data.",
  alternates: { canonical: "/solutions" },
  openGraph: pageOpenGraph("/solutions"),
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/solutions")} />
    <EnterprisePage
      eyebrow="Solution Portfolio"
      title="Sixteen modules."
      highlight="Start with one, or run them all."
      description="Rental, leasing and the workshop on one side. Finance, sales, purchasing, HR and payroll on the other. All modules use the same customers, vehicles, suppliers and ledger, for one branch or for several companies."
      primaryCta={{ label: "Book a Demo", href: "/contact#demo-form" }}
      secondaryCta={{ label: "Explore Platform", href: "/platform" }}
      proofPoints={["Unified Platform", "Finance Built In", "Multi-Company"]}
      visual={{
        kind: "groups",
        caption: "Sixteen modules, one platform",
        groups: [
          {
            title: "Rental & Transport",
            items: [
              { label: "Car Rental", icon: MODULE_ICONS["Car Rental Management"] },
              { label: "Leasing", icon: MODULE_ICONS["Leasing Management"] },
              { label: "Chauffeur", icon: MODULE_ICONS["Chauffeur & Transport"] },
              { label: "Bus Transport", icon: MODULE_ICONS["Bus Transportation"] },
            ],
          },
          {
            title: "Fleet & Workshop",
            items: [
              { label: "Workshop", icon: MODULE_ICONS["Workshop Management"] },
              { label: "Damage & Claims", icon: MODULE_ICONS["Vehicle Damage & Claims (VDR)"] },
              { label: "Fuel", icon: MODULE_ICONS["Fuel Management"] },
              { label: "Drivers", icon: MODULE_ICONS["Driver Management"] },
            ],
          },
          {
            title: "Finance",
            items: [
              { label: "Accounting", icon: MODULE_ICONS["Finance & Accounting"] },
              { label: "Billing", icon: MODULE_ICONS["Billing & Revenue Management"] },
              { label: "Fixed Assets", icon: MODULE_ICONS["Fixed Assets"] },
              { label: "Analytics", icon: MODULE_ICONS["Business Intelligence & Analytics"] },
            ],
          },
          {
            title: "Sales, Purchasing & People",
            items: [
              { label: "CRM & Sales", icon: MODULE_ICONS["CRM & Sales"] },
              { label: "Procurement", icon: MODULE_ICONS["Procurement & Inventory"] },
              { label: "HR & Payroll", icon: MODULE_ICONS["HR & Payroll"] },
              { label: "Self-Service", icon: MODULE_ICONS["Employee & Manager Self-Service"] },
            ],
          },
        ],
      }}
      finalCtaTitle="Not sure which modules you need? Ask us."
      sections={[
        {
          eyebrow: "Rental and Transport",
          anchors: true,
          title: "The business your customers see",
          text: "From the first booking to the last invoice of a contract.",
          items: [
            { icon: MODULE_ICONS["Car Rental Management"], title: "Car Rental Management", href: "/solutions/car-rental-software", linkLabel: "Car Rental Software →", text: "Manage reservations, quotations, agreements, vehicle allocation, pricing, invoicing, extensions, returns, replacements, toll and traffic fine charges, and customer billing." },
            { icon: MODULE_ICONS["Leasing Management"], title: "Leasing Management", href: "/solutions/fleet-leasing", linkLabel: "Fleet Leasing →", text: "Corporate leasing from quotation and customer acceptance to lease agreements, recurring billing with excess mileage, replacement vehicles, workshop visits and return inspection." },
            { icon: MODULE_ICONS["Chauffeur & Transport"], title: "Chauffeur & Transport", href: "/solutions/chauffeur-transport", linkLabel: "Chauffeur & Transport →", text: "Take transport inquiries, send quotations, book and dispatch trips to drivers, and bill per trip, hour, day or kilometer." },
            { icon: MODULE_ICONS["Bus Transportation"], title: "Bus Transportation", href: "/solutions/chauffeur-transport", linkLabel: "Chauffeur & Transport →", text: "Plan routes and school-run schedules, generate trips, assign drivers and vehicles, record driver attendance and bill transport contracts." },
          ],
        },
        {
          eyebrow: "Fleet and Workshop",
          anchors: true,
          title: "Vehicles, drivers and repairs",
          text: "Where each vehicle is, who drives it, what it costs and when it comes back from the workshop.",
          variant: "dark",
          items: [
            { icon: MODULE_ICONS["Workshop Management"], title: "Workshop Management", href: "/solutions/workshop-management", linkLabel: "Workshop Management →", text: "Run the workshop from service booking and vehicle receipt to inspection, estimate and approval, job card, parts and labor, quality check and road test, release and invoice." },
            { icon: MODULE_ICONS["Vehicle Damage & Claims (VDR)"], title: "Vehicle Damage & Claims (VDR)", href: "/solutions/vehicle-inspection", linkLabel: "Vehicle Inspection →", text: "Record handover and return inspections with photos, signatures and damage marked on a diagram, then follow damage through accident cases, repair, insurance claims and settlement." },
            { icon: MODULE_ICONS["Fuel Management"], title: "Fuel Management", href: "/solutions/fleet-management#fuel", linkLabel: "Fuel in Fleet Management →", text: "Import ENOC and ADNOC fuel-card statements and review fuel spend by vehicle, card and station." },
            { icon: MODULE_ICONS["Driver Management"], title: "Driver Management", href: "/solutions/fleet-management#drivers", linkLabel: "Drivers in Fleet Management →", text: "Driver profiles, licenses and documents with expiry tracking, assignments, incidents, attendance and compliance checks." },
          ],
        },
        {
          eyebrow: "Finance",
          anchors: true,
          title: "Accounts and figures",
          text: "Every module posts to the same ledger, so the accounts and the operation agree.",
          items: [
            { icon: MODULE_ICONS["Finance & Accounting"], title: "Finance & Accounting", href: "/solutions/finance-accounting", linkLabel: "Finance & Accounting →", text: "General ledger, payables, receivables, cash and bank, budgets, year-end, the UAE VAT return, e-invoice preparation and financial statements." },
            { icon: MODULE_ICONS["Billing & Revenue Management"], title: "Billing & Revenue Management", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing →", text: "Generate rental, lease, toll and transport invoices in bulk, apply UAE VAT, issue credit notes and customer statements, and record receipts." },
            { icon: MODULE_ICONS["Fixed Assets"], title: "Fixed Assets", href: "/solutions/finance-accounting#fixed-assets", linkLabel: "Fixed Assets →", text: "A register of vehicles and equipment with monthly depreciation, transfer, revaluation, and sale or write-off with the gain or loss posted." },
            { icon: MODULE_ICONS["Business Intelligence & Analytics"], title: "Business Intelligence & Analytics", text: "Transform operational data into actionable insights with live dashboards, executive KPIs, fleet utilization reports and revenue analysis across branches and companies." },
          ],
        },
        {
          eyebrow: "Sales, Purchasing and People",
          anchors: true,
          title: "The departments behind the fleet",
          text: "Sales, buyers, storekeepers and HR work in the same system as the counter and the workshop.",
          variant: "dark",
          items: [
            { icon: MODULE_ICONS["CRM & Sales"], title: "CRM & Sales", href: "/solutions/crm-sales", linkLabel: "CRM & Sales →", text: "Leads, opportunities, quotations with discount approval, sales orders, customer tickets, feedback and one customer record for everybody." },
            { icon: MODULE_ICONS["Procurement & Inventory"], title: "Procurement & Inventory", href: "/solutions/procurement-inventory", linkLabel: "Procurement & Inventory →", text: "Purchase requests, supplier quotations, LPOs, goods receipts, supplier invoices and payments, vehicle purchase, and stock by location." },
            { icon: MODULE_ICONS["HR & Payroll"], title: "HR & Payroll", href: "/solutions/hr-payroll", linkLabel: "HR & Payroll →", text: "Employee records, recruitment, leave, attendance, overtime, UAE payroll, gratuity, the WPS salary file, training and performance." },
            { icon: MODULE_ICONS["Employee & Manager Self-Service"], title: "Employee & Manager Self-Service", href: "/solutions/employee-self-service", linkLabel: "Self-Service →", text: "Employees ask for leave, open payslips and send claims. Managers see their team and approve from one list." },
          ],
        },
        {
          eyebrow: "Portals and Mobile App",
          title: "For customers and people on the road",
          text: "Three more ways into the same records, outside the office.",
          items: [
            { icon: Handshake, title: "B2B customer portal", text: "Business customers see their invoices, statements, contracts and fines, and send requests.", href: "/solutions/portals-mobile-apps", linkLabel: "Customer Portal →" },
            { icon: Globe, title: "B2C online booking", text: "Private customers look for a car by date and place, and send a booking request that your counter confirms.", href: "/solutions/portals-mobile-apps#online-booking", linkLabel: "Online Booking →" },
            { icon: Smartphone, title: "Android app", text: "Inspections, trips, workshop jobs and approvals for drivers, technicians and managers.", href: "/solutions/portals-mobile-apps#mobile-app", linkLabel: "Mobile App →" },
          ],
        },
        {
          eyebrow: "Why Choose FleetArabia",
          title: "One platform instead of many tools",
          text: "What you get when every module runs on the same platform.",
          variant: "dark",
          compact: true,
          items: [
            { title: "One Platform for All Mobility Operations" },
            { title: "Role-Based Security & Audit Trails" },
            { title: "Dashboards & Reporting" },
            { title: "Data Imports & APIs" },
            { title: "Android App for Field Staff" },
            { title: "Multi-Company, Multi-Branch" },
            { title: "Real-Time Executive Dashboards" },
            { title: "Cloud-Hosted" },
          ],
        },
      ]}
    />
    </>
  );
}
