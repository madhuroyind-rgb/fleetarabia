import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import {
  ClipboardList,
  Cloud,
  Database,
  Globe,
  GraduationCap,
  History,
  KeyRound,
  Laptop,
  Layers,
  ListChecks,
  Lock,
  ReceiptText,
  RefreshCw,
  Rocket,
  Settings2,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Wifi,
} from "lucide-react";

// Cloud only (docs/seo/content-truth-corrections.md G3). Nothing here says where the servers are,
// how data is backed up, how available the service is or how long a rollout takes: none of those
// has been confirmed by the owner.
export const metadata: Metadata = {
  title: "Cloud or On-Premise ERP: Hosting and Go-Live | FleetArabia",
  description:
    "FleetArabia in the cloud or on your own servers: what each branch needs, who looks after what, how access is controlled, and the steps to go-live.",
  alternates: { canonical: "/deployment" },
  openGraph: pageOpenGraph("/deployment"),
};

export default function DeploymentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/deployment")} />
      <EnterprisePage
        eyebrow="Deployment"
        title="Hosted by us or on your own servers,"
        highlight="used in your browser"
        description="We offer FleetArabia both ways. As a cloud subscription, we host it, look after the servers and apply the updates. On-premise, it is installed on your own servers and your IT team looks after them. Either way, your branches, workshops and offices open it in a web browser. This page explains what you need, who does what, and how you go live."
        primaryCta={{ label: "Talk to Our Experts", href: "/contact#demo-form" }}
        secondaryCta={{ label: "Explore the Platform", href: "/platform" }}
        proofPoints={["Subscription or On-Premise", "Browser Access", "Role-Based Access"]}
        visual={{
          kind: "facts",
          caption: "How it is delivered",
          facts: [
            { label: "Hosting", detail: "By FleetArabia, or on your own servers", icon: Cloud },
            { label: "Access", detail: "Web browser", icon: Globe },
            { label: "Licensing", detail: "Subscription or on-premise", icon: ReceiptText },
            { label: "Updates", detail: "Applied by FleetArabia on a subscription", icon: RefreshCw },
          ],
        }}
        sections={[
          {
            eyebrow: "What You Need",
            title: "What each branch needs to start",
            text: "There is nothing to install in the office. If a counter can open a website, it can use FleetArabia.",
            items: [
              { icon: Laptop, title: "A computer with a browser", text: "Counter, workshop and office staff sign in from an ordinary computer. No program is installed on it." },
              { icon: Wifi, title: "An internet connection", text: "Branches reach the system over the network, so every branch needs a working connection. A mobile hotspot is a sensible spare for a busy counter." },
              { icon: Smartphone, title: "Android phones in the field", text: "Drivers, technicians and operations staff can use the Android app for inspections, trips, workshop jobs and approvals." },
              { icon: KeyRound, title: "A login for each person", text: "Give every user their own account, so you can see who opened an agreement and who approved a credit note." },
            ],
          },
          {
            eyebrow: "Who Does What",
            look: "band",
            title: "With a subscription: our side and your side",
            text: "A hosted subscription takes the technical work away from you. On-premise, your IT team looks after the servers. The decisions about your business stay with you either way.",
            items: [
              { icon: Cloud, title: "We look after the servers", text: "On a subscription, FleetArabia hosts the system, so you do not buy, install or maintain server hardware." },
              { icon: RefreshCw, title: "We apply the updates", text: "New versions are applied for you. Your team opens the browser and works on the current version." },
              { icon: UserCheck, title: "You decide who has access", text: "You choose which people work in which company and branch, and what each role may see, enter and approve." },
              { icon: ClipboardList, title: "You keep the records right", text: "Your team keeps rates, customers and vehicles correct. Good records matter more than any setting." },
            ],
          },
          {
            eyebrow: "Access and Control",
            title: "How access is controlled",
            text: "When a system can be reached from anywhere, sign-in and permissions matter more. These controls are part of the product.",
            items: [
              { icon: Lock, title: "Role-based access", text: "A counter agent, a workshop supervisor and an accountant each see the screens for their own job." },
              { icon: ShieldCheck, title: "Multi-factor sign-in", text: "With a second step at sign-in, a lost or shared password alone is not enough to get in." },
              { icon: ListChecks, title: "Approvals", text: "Operational and financial approvals are set up per workflow, so a sensitive step waits for the right person." },
              { icon: History, title: "Audit trail", text: "Changes are recorded, so a transaction can be traced back to the person who made it." },
            ],
          },
          {
            eyebrow: "Going Live",
            title: "From the first call to go-live",
            text: "The order matters more than the speed. Most trouble after go-live comes from a step that was skipped before it.",
            items: [
              { icon: ClipboardList, title: "1. Map how you work", text: "We go through a real booking, lease, job card and invoice with the people who handle them today." },
              { icon: Settings2, title: "2. Set up", text: "Companies, branches, roles, rates, charge types, VAT treatment and approval steps are configured." },
              { icon: Database, title: "3. Move your data", text: "Vehicles, customers, open contracts and balances are loaded, then checked by your team against the old records." },
              { icon: GraduationCap, title: "4. Train by role", text: "Each person practices the tasks they do every day, not a tour of every screen." },
              { icon: Rocket, title: "5. Go live", text: "You start on an agreed date, with go-live support for your team." },
              { icon: Layers, title: "6. Add the next module", text: "Once the first area is settled, the next one starts on the same vehicles, customers and accounts." },
            ],
          },
          {
            eyebrow: "Before You Start",
            look: "split",
            title: "Four things to prepare",
            text: "You can do these before you speak to any supplier. They save time whichever system you choose.",
            items: [
              { title: "A clean vehicle list", text: "One row per vehicle: plate, chassis number, model, branch, registration expiry and insurance expiry. Remove the vehicles you no longer have." },
              { title: "A clean customer list", text: "One record per customer, with the legal name, a working email address and, for companies, the tax number. Merge the duplicates." },
              { title: "Open contracts and balances", text: "Which vehicles are out today, with whom, at what rate and until when, and what each customer owes on the start date." },
              { title: "One person in charge", text: "Name one person who can answer questions and make decisions. A project with three owners has none." },
            ],
          },
          {
            eyebrow: "Included",
            title: "Every module, hosted for you",
            text: "In the cloud or on-premise, FleetArabia covers the modules described across this site. You can start with one and add others.",
            look: "ticks",
            items: [
              { title: "Vehicle Rental & Leasing" },
              { title: "Fleet & Driver Management" },
              { title: "Workshop Management" },
              { title: "Chauffeur & Limousine" },
              { title: "Finance & Billing" },
              { title: "Fuel-Card Statement Imports" },
              { title: "Dashboards & Reporting" },
              { title: "Data Imports & APIs" },
            ],
          },
          {
            eyebrow: "FAQ",
            look: "faq",
            title: "Hosting: common questions",
            text: "Short answers about how the service works.",
            items: [
              { title: "Can we run it on our own servers?", text: "Yes. We offer both a cloud subscription and on-premise: FleetArabia can be installed on servers your company owns or rents, with your IT team looking after them. See how pricing works for both." },
              { title: "Does it work without internet?", text: "The browser needs a connection. If a branch has a weak line, plan a second one before you go live." },
              { title: "How is it priced?", text: "By subscription, or as an on-premise installation. Tell us your modules, branches and users, and ask us for a quotation." },
              { title: "Can several companies use one system?", text: "Yes. Records are kept per company, region, branch and location within one installation." },
              { title: "Can we take our data out?", text: "Yes. The system has reports and bulk downloads of operational and financial data, and it runs on REST APIs." },
              { title: "Do we have to start with everything?", text: "No. Changing too much at once is the usual reason a new system fails. Start with one area." },
            ],
          },
          {
            eyebrow: "Read More",
            look: "split",
            title: "Planning the move",
            text: "Two guides that are useful with any system, not only ours.",
            items: [
              { tag: "Guide", title: "Moving off spreadsheets", text: "Which file to replace first, how to clean the data, and how to run the first month.", href: "/resources/fleet-digital-transformation-guide", linkLabel: "Read the Guide" },
              { tag: "Checklist", title: "How to choose an ERP", text: "The questions to ask a supplier, and how to test a system with your own cases.", href: "/resources/erp-integration-checklist", linkLabel: "Open the Checklist" },
            ],
          },
        ]}
        finalCtaTitle="Questions about hosting? Ask us."
        finalCtaText="Tell us how many branches and users you have, and we'll walk you through how the hosted service works."
      />
    </>
  );
}
