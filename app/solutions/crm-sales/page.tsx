import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import EnterprisePage from "@/components/EnterprisePage";
import { breadcrumbJsonLd, pageOpenGraph, webPageJsonLd } from "@/lib/seo";
import {
  AlarmClock,
  BadgePercent,
  CalendarDays,
  ChartColumn,
  ClipboardList,
  FileCheck,
  FileText,
  Filter,
  Handshake,
  Headset,
  KeyRound,
  Megaphone,
  MessageSquareText,
  Package,
  Phone,
  ShoppingCart,
  Tags,
  Target,
  TrendingUp,
  Upload,
  UserPlus,
  Users,
} from "lucide-react";

// Claims checked in the ERP code on 2026-12-16 (docs/seo/product-fact-validation.md section I).
// Not claimed: sending campaigns, WhatsApp or social inboxes (no channel is connected), and
// selling vehicles (that is its own page: /solutions/car-sales).
const PATH = "/solutions/crm-sales";
const TITLE = "CRM & Sales Software for Car Rental and Leasing | FleetArabia";
const DESCRIPTION =
  "Leads, opportunities, quotations, sales orders, customer tickets and feedback in the same cloud ERP as your rental agreements, leases and customer invoices.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph(PATH),
};

export default function CrmSalesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PATH, TITLE, DESCRIPTION)} />
      <JsonLd data={breadcrumbJsonLd(PATH)} />
      <EnterprisePage
        eyebrow="CRM & Sales"
        title="CRM and sales software,"
        highlight="from first call to signed contract"
        description="Keep every lead, opportunity, quotation and customer request in one place, next to the contracts and invoices of the same customer. The person who answers the phone sees the whole story."
        secondaryCta={{ label: "See All Modules", href: "/solutions" }}
        proofPoints={["Leads to Contract", "Discount Approval", "Tickets and Feedback"]}
        visual={{
          kind: "flow",
          caption: "From lead to contract",
          steps: [
            { label: "Lead", icon: UserPlus },
            { label: "Qualified", icon: Filter },
            { label: "Opportunity", icon: TrendingUp },
            { label: "Quotation", icon: FileText },
            { label: "Accepted", icon: FileCheck },
            { label: "Contract or sales order", icon: Handshake },
          ],
          footer: "The customer record stays the same from start to finish",
        }}
        sections={[
          {
            id: "leads",
            eyebrow: "Leads and Opportunities",
            title: "Nobody forgets to call back",
            text: "A lead has an owner, a next step and a date. If one of them is missing, you can see it.",
            items: [
              { icon: UserPlus, title: "Leads", text: "Enter leads, or load a list from a file. Give them to a salesperson, and qualify them." },
              { icon: TrendingUp, title: "Opportunities", text: "Follow each deal through your own stages, with its value and expected date." },
              { icon: ChartColumn, title: "Pipeline and forecast", text: "See the open deals by stage, and what they may bring in the coming months." },
              { icon: CalendarDays, title: "Calls, meetings and tasks", text: "Each salesperson has a list for the day and a calendar, with overdue work on top." },
            ],
          },
          {
            id: "sales",
            eyebrow: "Sales",
            title: "Quotations and sales orders",
            text: "Prices come from your price list, and a high discount asks for permission before the customer sees it.",
            variant: "dark",
            items: [
              { icon: Tags, title: "Price lists", text: "Keep prices by item or by vehicle class, so every quotation starts from the same figure." },
              { icon: KeyRound, title: "Rental and lease quotations", text: "Quote a vehicle class by the day, week or month. When it is accepted, link it to the lease or agreement." },
              { icon: ShoppingCart, title: "Sales orders", text: "For goods, an accepted quotation becomes a sales order and is followed until it is ready to invoice." },
              { icon: BadgePercent, title: "Discount approval", text: "Set a limit. Above it, a manager approves or returns the quotation, and nobody approves their own." },
            ],
          },
          {
            id: "customer-service",
            eyebrow: "Customer Service",
            title: "Requests with a number, an owner and a deadline",
            text: "A complaint in somebody's phone is lost when that person is on leave. A ticket is not.",
            items: [
              { icon: Headset, title: "Tickets", text: "Record a request or a complaint, give it to the right person, and follow it until it is closed." },
              { icon: AlarmClock, title: "Response times", text: "Set how fast each type of request needs an answer. A board shows the late ones, and they can be passed to a manager." },
              { icon: MessageSquareText, title: "Feedback", text: "Send a feedback link after a rental or a service, and read the answers by branch." },
              { icon: ClipboardList, title: "Knowledge base", text: "Write the answer to a common question once, so the whole team gives the same one." },
            ],
          },
          {
            id: "customers",
            eyebrow: "Customers and Campaigns",
            title: "One customer, one record",
            text: "Sales, the counter and accounts look at the same customer, not at three lists.",
            variant: "dark",
            items: [
              { icon: Users, title: "Customer 360", text: "Contacts, contracts, invoices, tickets and activities of a customer on one screen." },
              { icon: Filter, title: "Segments", text: "Group leads, customers, or customers who have not rented for some time, by source, stage or owner." },
              { icon: Megaphone, title: "Campaigns", text: "Plan a campaign with its budget, dates and target group, and record the leads and deals it brought." },
              { icon: Upload, title: "Inquiry forms", text: "Design your own forms for inquiries, and keep the older versions." },
            ],
          },
          {
            eyebrow: "Who Uses It",
            title: "Sales, service and managers",
            text: "Each one starts the day on their own list.",
            items: [
              { icon: Phone, title: "Salespeople", text: "Know whom to call today, and what was promised last time." },
              { icon: Headset, title: "Service desk", text: "See the customer's contracts while they are still on the phone." },
              { icon: Target, title: "Sales managers", text: "See the pipeline and the forecast, and find where deals stop." },
              { icon: Package, title: "Back office", text: "Takes over an accepted quotation without typing it again." },
            ],
          },
          {
            eyebrow: "FAQ",
            title: "CRM and sales: common questions",
            text: "Short answers about the CRM in FleetArabia.",
            variant: "dark",
            columns: 2,
            items: [
              { title: "Is the CRM a separate program?", text: "No. It is part of the same ERP, with the same customers, users and permissions." },
              { title: "Can a lead become a lease?", text: "Yes. The lead becomes an opportunity, then a quotation, and the accepted quotation is linked to the lease or agreement." },
              { title: "Does it send campaigns by email or WhatsApp?", text: "Not by itself. Campaigns are planned and measured here. Sending needs a channel to be connected for your company." },
              { title: "Can we use our own stages?", text: "Yes. Stages, lead sources, ticket types and response times are set up for each company." },
            ],
          },
          {
            eyebrow: "Related",
            title: "Where the CRM connects",
            text: "A won deal becomes daily work.",
            columns: 2,
            items: [
              { icon: KeyRound, title: "Fleet leasing", text: "Lease quotations that the customer accepts by link, agreements and billing.", href: "/solutions/fleet-leasing", linkLabel: "Fleet Leasing →" },
              { icon: FileText, title: "Billing and invoicing", text: "Invoices, credit notes and customer statements.", href: "/solutions/billing-finance", linkLabel: "Billing & Invoicing →" },
            ],
          },
        ]}
        finalCtaTitle="See one customer from lead to invoice"
        finalCtaText="Tell us how your sales team works today, and we'll show you the same day in FleetArabia."
      />
    </>
  );
}
