import type { Metadata } from "next";
import { Building2, FileSignature, Fuel, Landmark, ReceiptText, Satellite, SquareParking } from "lucide-react";
import EnterprisePage from "@/components/EnterprisePage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Salik, Fines, Fuel & ERP Integrations | FleetArabia",
  description:
    "Import Salik, fines, parking and fuel-card data, matched to the right vehicle and contract, and send your finance to SAP, Dynamics 365 or Oracle Fusion.",
  alternates: { canonical: "/integrations" },
  openGraph: pageOpenGraph("/integrations"),
};

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/integrations")} />
      <EnterprisePage
        eyebrow="Integrations & Data Imports"
        title="Bring Salik, TARS, fines, parking and fuel data into your fleet ERP"
        description="Import Salik tolls, traffic fines, parking charges and fuel-card statements and match each one to the right vehicle and contract. FleetArabia can also connect to a Traccar GPS tracking server, and send your finance to the ERP your group already uses."
        primaryCta={{ label: "Talk to an Integration Expert", href: "/contact#demo-form" }}
        secondaryCta={{ label: "Explore the Platform", href: "/platform" }}
        proofPoints={["File & Data Imports", "Matched to the Right Contract", "Finance to SAP, Dynamics or Oracle"]}
        visual={{
          kind: "bridge",
          caption: "Outside data, matched to the right record",
          left: { title: "FleetArabia", items: ["Rental & Leasing", "Fleet & Workshop", "Billing", "Drivers"] },
          center: "Imports & APIs",
          right: [
            { label: "Salik Tolls", icon: ReceiptText },
            { label: "TARS (RTA)", icon: FileSignature },
            { label: "Traffic Fines", icon: Landmark },
            { label: "Parking Charges", icon: SquareParking },
            { label: "Fuel-Card Statements", icon: Fuel },
            { label: "GPS Tracking Server", icon: Satellite },
            { label: "Your Group ERP", icon: Building2 },
          ],
        }}
        sections={[
        {
          eyebrow: "What Connects",
          title: "Outside data, in the same system",
          text: "Toll, fine, parking and fuel data are imported and matched to the right vehicle and contract.",
          items: [
          {
            title: "Finance Built In",
            href: "/solutions/billing-finance",
            linkLabel: "Billing & Invoicing",
            text: "Contracts, invoices, receipts and VAT are recorded in the same system as your operations.",
          },
          {
            title: "Tolls, Fines & Parking",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import Salik, traffic-fine and parking files and match every charge to the right vehicle, contract and customer.",
          },
          {
            title: "Fuel-Card Statements",
            href: "/solutions/fleet-management#fuel",
            linkLabel: "Fuel in Fleet Management",
            text: "Import ENOC and ADNOC fuel-card statements, with a check that stops the same file being imported twice.",
          },
          {
            id: "gps",
            title: "GPS Tracking Server",
            text: "FleetArabia connects to a Traccar GPS tracking server, configured during implementation.",
          },
          {
            title: "Customer Portal & CRM",
            text: "Business customers see invoices, statements and contracts and raise requests in the customer portal; leads and tickets are handled in FleetArabia's CRM.",
          },
          {
            title: "APIs",
            text: "The system runs on REST APIs. Integrations such as a traffic-fine data feed are set up during implementation.",
          },
          {
            title: "Dashboards & Reports",
            text: "Dashboards, reports and bulk downloads of operational and financial data.",
          },
          {
            title: "Cloud or On-Premise",
            text: "FleetArabia runs as a cloud subscription or on your own servers, and is used through a web browser.",
          },
          ],
        },
        {
          eyebrow: "Built for the UAE",
          look: "cards",
          title: "UAE operations built in",
          text: "Salik tolls, UAE traffic fines, parking charges, UAE VAT and AED billing are part of the product.",
          items: [
          {
            id: "salik",
            title: "Salik Toll Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import Salik toll files. Each crossing is matched to the contract that had the vehicle at that moment, and invoiced.",
            tag: "UAE",
          },
          {
            id: "fines",
            title: "Traffic Fine Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import fines from a file or a data feed, find who had the vehicle at the time, then allocate, verify, dispute and notify by email.",
            tag: "UAE",
          },
          {
            id: "parking",
            title: "Parking Charge Import",
            href: "/solutions/car-rental-software",
            linkLabel: "Car Rental Software",
            text: "Import parking charge files and match each charge to the vehicle and the contract it was on.",
            tag: "UAE",
          },
          {
            id: "fuel",
            title: "Fuel-Card Statement Import",
            href: "/solutions/fleet-management#fuel",
            linkLabel: "Fuel in Fleet Management",
            text: "Import ENOC and ADNOC fuel-card statements and review fuel spend by vehicle, card and station.",
            tag: "ENOC & ADNOC",
          },
          ],
        },
        {
          eyebrow: "How Imports Work",
          look: "band",
          title: "From file to invoice in four steps",
          text: "The same steps for Salik tolls, traffic fines and parking charges.",
          items: [
            { tag: "1", title: "Bring in the file", text: "Upload the file from your Salik, fines or parking account. Fines can also arrive as a data feed." },
            { tag: "2", title: "Match each line", text: "Each line is matched to the vehicle, then to the contract that had the vehicle at that date and time." },
            { tag: "3", title: "Clear the exceptions", text: "A line that matches no vehicle or contract waits in an exception queue until someone resolves it." },
            { tag: "4", title: "Charge the customer", text: "Matched charges are invoiced to the right customer, with UAE VAT where it applies. Fines can be verified, disputed and notified by email." },
          ],
        },
        {
          id: "erp",
          eyebrow: "Your Group ERP",
          look: "plain",
          title: "Send your finance to the ERP your group already uses",
          text: "Some groups keep their books in SAP, Microsoft Dynamics or Oracle. FleetArabia then runs the rental, leasing and workshop work, and its ERP Integration Hub sends the finance to that ERP.",
          items: [
            { title: "What is sent", text: "Posted invoices, debit and credit notes, customer receipts, supplier invoices and journals, with the ledger accounts and cost centres they use." },
            { title: "In the right order", text: "A new customer or supplier is sent before the first document that needs it, so your ERP never receives an invoice for a customer it does not know." },
            { title: "Formats for each ERP", text: "SAP S/4HANA, SAP ECC 6.0, Microsoft Dynamics 365 Finance and Operations, Dynamics 365 Business Central and Oracle Fusion Cloud ERP. Other systems over REST or through your middleware." },
            { title: "Two ways to deliver", text: "Directly over an HTTPS API, or as files in a secure folder that your SFTP account or middleware collects." },
            { title: "Checked before it leaves", text: "A document whose lines do not add up is stopped and shown for correction. It is never sent with a rounding entry to make it balance." },
            { title: "Set up with your ERP team", text: "Accounts, tax codes and other mappings are agreed with your ERP team, and each connection is tested in your test system before it goes live." },
          ],
        },
        {
          eyebrow: "Supported Imports & Connections",
          look: "ticks",
          title: "Imports, connections and controls",
          text: "Tolls, fines, parking and fuel data are matched to the vehicle, contract and customer they belong to; anything that cannot be matched waits in an exception queue.",
          items: [
            { title: "Salik Toll Files" },
            { title: "TARS (RTA)" },
            { title: "Traffic-Fine Files & Data Feed" },
            { title: "Parking Charge Files" },
            { title: "ENOC & ADNOC Fuel Statements" },
            { title: "GPS Tracking Server (Traccar)" },
            { title: "Finance to SAP, Dynamics or Oracle" },
            { title: "Customer Portal" },
            { title: "Email Notifications" },
            { title: "REST APIs" },
            { title: "Multi-Factor Sign-In" },
            { title: "Role-Based Access" },
            { title: "Multi-Company & Multi-Branch" },
            { title: "Exception Queues for Unmatched Charges" },
            { title: "Audit Logs" },
          ],
        },
        {
          eyebrow: "Questions",
          look: "faq",
          title: "Common questions",
          items: [
            { title: "Which ERPs can FleetArabia send finance to?", text: "SAP S/4HANA, SAP ECC 6.0, Microsoft Dynamics 365 Finance and Operations, Dynamics 365 Business Central and Oracle Fusion Cloud ERP. Other systems can take the same data over REST or through middleware." },
            { title: "Does FleetArabia replace our ERP?", text: "It can. FleetArabia has its own ledger, journals, trial balance and UAE VAT return. If your group keeps its books in another ERP, FleetArabia sends the finance there instead." },
            { title: "Do we need middleware?", text: "No. FleetArabia can call your ERP's API directly or leave files in a secure folder. If you already use middleware, it can collect the data from FleetArabia." },
            { title: "Can data come back from our ERP?", text: "Not yet. Today the ERP Integration Hub sends finance from FleetArabia to your ERP." },
            { title: "How is the connection protected?", text: "Passwords and keys for your ERP are stored encrypted. Each connection signs in with an API key, a user name and password, or OAuth2 client credentials." },
            { title: "Which fuel cards can be imported?", text: "ENOC and ADNOC fuel-card statements, with a check that stops the same file from being imported twice." },
          ],
        },
        ]}
        finalCtaTitle="One system for your fleet and its data"
        finalCtaText="FleetArabia brings operations, finance, vehicles, drivers and customers into one cloud ERP, with outside data imported and matched instead of re-keyed."
      />
    </>
  );
}
