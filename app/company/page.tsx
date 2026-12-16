import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Building2, Car, Layers, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "About FleetArabia | Fleet ERP Company in Dubai & Patna",
  description:
    "FleetArabia is a technology company building a cloud ERP for vehicle rental, leasing, transport and workshop businesses in the UAE.",
  alternates: { canonical: "/company" },
  openGraph: pageOpenGraph("/company"),
};

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/company")} />
    <EnterprisePage
      eyebrow="Company"
      title="A fleet technology company"
      highlight="based in Dubai and Patna"
      description="FleetArabia is a technology company dedicated to transforming mobility businesses with a cloud ERP built for rental, leasing, transport and workshop operations. We help organizations simplify operations, connect business processes and accelerate digital transformation with one unified platform built specifically for the mobility industry. From vehicle rental and leasing to transportation, workshops, fleet management and customer engagement, FleetArabia empowers businesses to operate smarter, faster and with complete visibility."
      primaryCta={{ label: "Contact FleetArabia", href: "/contact#demo-form" }}
      secondaryCta={{ label: "Explore Our Solutions", href: "/solutions" }}
      proofPoints={["Industry Expertise", "Enterprise Technology", "Digital Transformation Partner"]}
      visual={{
        kind: "facts",
        caption: "FleetArabia at a glance",
        facts: [
          { label: "Company", detail: "FleetArabia Technology LLC", icon: Building2 },
          { label: "Offices", detail: "Dubai, UAE · Patna, India", icon: MapPin },
          { label: "Focus", detail: "Rental, leasing, transport, workshops and fleets", icon: Car },
          { label: "Approach", detail: "One ERP for operations and finance", icon: Layers },
        ],
      }}
      sections={[
        {
          eyebrow: "Who We Are",
          title: "Building the future of connected mobility",
          text: "FleetArabia combines deep industry knowledge with modern enterprise technology to deliver solutions that solve real-world operational challenges. Our platform is designed to help organizations automate workflows, improve efficiency and make better business decisions through live data and workflow automation.",
          items: [
            { title: "Industry Expertise", text: "Purpose-built for vehicle rental, leasing, transportation, workshops, corporate fleets and mobility service providers." },
            { title: "Enterprise Technology", text: "Modern, cloud-hosted software with role-based security and REST APIs." },
            { title: "Digital Innovation", text: "Workflow automation, reporting, a mobile app for field staff and document scanning at customer onboarding." },
            { title: "Customer Success", text: "Our commitment is to work alongside every customer, from implementation through continuous optimization." },
          ],
        },
        {
          eyebrow: "What We Stand For",
          look: "band",
          title: "Our core principles",
          text: "The principles that guide every FleetArabia implementation.",
          items: [
            { title: "Customer First", text: "Every solution is designed around the operational needs of fleet businesses: efficiency, productivity and profitability." },
            { title: "Innovation", text: "We keep improving the product around how fleet businesses actually work: fewer manual steps, clearer records and better reporting." },
            { title: "Integration", text: "We connect people, vehicles, finance, operations and third-party systems into one system." },
            { title: "Trust & Security", text: "Role-based access, multi-factor sign-in, approvals and an audit trail are part of the product." },
            { title: "Partnership", text: "We build long-term relationships by providing implementation expertise, ongoing support, continuous innovation and strategic guidance." },
          ],
        },
        {
          eyebrow: "Mission and Vision",
          look: "split",
          title: "Our mission and our vision",
          items: [
            { title: "Simplifying mobility through technology", text: "Our mission is to empower mobility businesses with practical technology that automates operations, enhances customer experiences and drives sustainable growth. We believe technology should simplify complex operations — not create them." },
            { title: "Creating the digital future of mobility", text: "We envision a future where every mobility business operates on a connected, data-driven platform. By combining enterprise technology with industry expertise, FleetArabia helps organizations transform operations, unlock new opportunities and deliver exceptional customer experiences." },
          ],
        },
        {
          eyebrow: "Why FleetArabia",
          look: "ticks",
          title: "Built specifically for the mobility industry",
          items: [
            { title: "Complete Enterprise Mobility Platform" },
            { title: "Cloud-Hosted" },
            { title: "Data Imports & APIs" },
            { title: "Dashboards & Reporting" },
            { title: "Role-Based Access & Audit Trail" },
            { title: "Multi-Company & Multi-Branch Support" },
            { title: "Website, Mobile App & B2B Portal Development" },
            { title: "Professional Services & Consulting" },
            { title: "Continuous Product Innovation" },
          ],
        },
      ]}
      finalCtaTitle="Talk to the team"
      finalCtaText="Whether you're modernizing legacy systems, launching new digital services or scaling enterprise operations, FleetArabia is your technology partner for the journey ahead. Let's build the future of mobility together."
    />
    </>
  );
}
