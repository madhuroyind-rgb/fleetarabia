import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { Building2, Car, Layers, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About FleetArabia | Fleet ERP Company in Dubai & Patna",
  description:
    "FleetArabia is a technology company building a cloud ERP for vehicle rental, leasing, transport and workshop businesses in the UAE.",
  alternates: { canonical: "/company" },
  openGraph: pageOpenGraph("/company"),
};

const whyChooseUs = [
  "Complete Enterprise Mobility Platform",
  "Cloud-Hosted",
  "Data Imports & APIs",
  "Dashboards & Reporting",
  "Role-Based Access & Audit Trail",
  "Multi-Company & Multi-Branch Support",
  "Website, Mobile App & B2B Portal Development",
  "Professional Services & Consulting",
  "Continuous Product Innovation",
];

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
      ]}
      finalCtaTitle="Talk to the team"
      finalCtaText="Whether you're modernizing legacy systems, launching new digital services or scaling enterprise operations, FleetArabia is your technology partner for the journey ahead. Let's build the future of mobility together."
    >
      <MissionVisionSection />
      <WhyChooseSection />
    </EnterprisePage>
    </>
  );
}

function MissionVisionSection() {
  return (
    <section className="bg-[#087674] px-5 pt-10 text-white sm:px-6 md:pt-9">
      <div className="mx-auto grid max-w-[77rem] gap-8 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-50">
            Our Mission
          </p>
          <h2 className="mt-2.5 text-xl font-black tracking-tight md:text-2xl">
            Simplifying mobility through technology
          </h2>
          <p className="mt-3 leading-relaxed text-cyan-50">
            Our mission is to empower mobility businesses with practical technology that
            automates operations, enhances customer experiences and drives sustainable
            growth. We believe technology should simplify complex operations — not create
            them.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-50">
            Our Vision
          </p>
          <h2 className="mt-2.5 text-xl font-black tracking-tight md:text-2xl">
            Creating the digital future of mobility
          </h2>
          <p className="mt-3 leading-relaxed text-cyan-50">
            We envision a future where every mobility business operates on a connected,
            data-driven platform. By combining enterprise technology with
            industry expertise, FleetArabia helps organizations transform operations, unlock
            new opportunities and deliver exceptional customer experiences.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#087674] px-5 sm:px-6 py-10 text-white md:py-9">
      <div className="relative mx-auto max-w-[77rem]">
        <Reveal className="mx-auto mb-7 max-w-3xl text-center md:mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-50">
            Why FleetArabia
          </p>
          <h2 className="mt-2.5 text-[1.375rem] font-extrabold leading-[1.25] tracking-tight md:text-3xl">
            Built specifically for the mobility industry
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => (
            <Reveal key={item} delay={Math.min(index * 0.05, 0.3)}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-5 text-sm font-black text-white transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.09]">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
