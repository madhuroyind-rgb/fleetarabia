import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Clock, Presentation, Send } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact FleetArabia | Book a Fleet ERP Demo",
  description:
    "Questions about rental, leasing, transport, workshop or billing? Tell us what you're working on and we'll help you find the right starting point.",
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph("/contact"),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/contact")} />
    <EnterprisePage
      eyebrow="Contact Us"
      title="Tell us how your fleet operation"
      highlight="runs today"
      description="Whether it's rental, leasing, transport, workshop or billing, tell us what you're working on and we'll help you find the right starting point."
      primaryCta={{ label: "Book a Demo", href: "/contact#demo-form" }}
      secondaryCta={{ label: "Email Us", href: "mailto:sales@fleetarabia.com" }}
      proofPoints={["Offices in UAE & India", "Free Demo", "Quick Reply"]}
      visual={{
        kind: "flow",
        caption: "What happens next",
        steps: [
          { label: "Tell us about your operation", detail: "Use the form below or email sales@fleetarabia.com", icon: Send },
          { label: "We usually reply within one working day", detail: "From our team in the UAE or India", icon: Clock },
          { label: "A demo of the modules that fit you", detail: "Free, with no obligation to buy", icon: Presentation },
        ],
      }}
      sections={[
        {
          eyebrow: "Contact Options",
          title: "Tell us how you work today",
          text: "Tell us what's slowing your operation down, and we'll recommend the right module, implementation approach and integration path.",
          items: [
            {
              title: "Book a Demo",
              text: "See the modules that fit your rental, leasing, transport or workshop operation, with no obligation to buy.",
              href: "/contact#demo-form",
              linkLabel: "Go to the form",
            },
            {
              title: "Discuss Integrations & Imports",
              text: "Talk through finance, Salik, traffic fine, parking, fuel-card, GPS tracking server, billing and API requirements.",
              href: "/integrations",
              linkLabel: "See Integrations",
            },
            {
              title: "Request Implementation Support",
              text: "Plan rollout, data migration, configuration, testing, user training, go-live, and post-production support.",
              href: "/services",
              linkLabel: "See Services",
            },
            {
              title: "Business Inquiry",
              text: "Partnerships, support, or anything else that doesn't fit neatly into the categories above.",
              href: "mailto:sales@fleetarabia.com",
              linkLabel: "Email Us",
            },
          ],
        },
        {
          eyebrow: "Inquiry Areas",
          title: "FleetArabia solutions for mobility businesses",
          text: "Pick the matching inquiry area in the form above so your request reaches the right person in our team.",
          items: [
            {
              title: "Car Rental Software",
              text: "Rental agreements, bookings, invoicing, customers, vehicles and payment recording.",
            },
            {
              title: "Fleet Leasing",
              text: "Lease quotations, agreements, recurring lease billing and replacement vehicles.",
            },
            {
              title: "Workshop Management",
              text: "Service bookings, estimates, job cards, parts and labor, quality checks and vehicle release.",
            },
            {
              title: "Data Imports & Integration",
              text: "Salik, traffic fines, parking, fuel-card statements, GPS tracking server connection and APIs.",
            },
          ],
        },
        {
          eyebrow: "FleetArabia Offices",
          title: "Our teams in the UAE and India",
          text: "FleetArabia has offices in Sharjah, UAE, and in Pune and Patna, India.",
          items: [
            { title: "UAE Office", text: "Sharjah Media City, Sharjah, UAE" },
            { title: "Pune Office", text: "Office 218, Amanora Ascent Avenue, Amanora Township, Hadapsar, Pune, Maharashtra, India 411028" },
            { title: "Patna Office", text: "Patna, Bihar, India 800002" },
            { title: "Email", text: "sales@fleetarabia.com" },
            { title: "UAE Phone", text: "+971 58 586 8864" },
            { title: "India Phone", text: "+91 90600 02063" },
            { title: "Coverage", text: "Rental, leasing, transport, workshop and company fleets. Built for the UAE today; for other countries we set up the VAT and rules with you." },
          ],
        },
      ]}
      finalCtaTitle="Prefer to talk first? Book a demo."
      finalCtaText="Book a live demo and see your day-to-day operations and finance in one system."
    >
      <ContactForm />
    </EnterprisePage>
    </>
  );
}