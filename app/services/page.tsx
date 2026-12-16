import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import EnterprisePage from "@/components/EnterprisePage";
import { CalendarCheck, Compass, Database, Globe, GraduationCap, LifeBuoy, Link2, MonitorSmartphone, PenTool, Rocket, Smartphone, Target, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Fleet ERP Implementation & Support Services | FleetArabia",
  description:
    "End-to-end professional services — ERP implementation, integration, website and app development, training and managed support for mobility businesses.",
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph("/services"),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/services")} />
    <EnterprisePage
      eyebrow="Professional Services"
      title="Help to implement, integrate"
      highlight="and run FleetArabia"
      description="From implementation and integration to custom software development, FleetArabia provides end-to-end professional services that help mobility businesses innovate, automate and grow."
      primaryCta={{ label: "Request Services", href: "/contact#demo-form" }}
      secondaryCta={{ label: "View Platform", href: "/platform" }}
      proofPoints={["Implementation", "ERP Support", "Customer Success"]}
      visual={{
        kind: "flow",
        caption: "Delivery approach",
        steps: [
          { label: "Discover", detail: "Your operating model and system landscape", icon: Compass },
          { label: "Design", detail: "Workflows, roles, data and integrations", icon: PenTool },
          { label: "Deliver", detail: "Configure, migrate, train and go live", icon: Rocket },
          { label: "Improve", detail: "Optimize processes and expand modules", icon: TrendingUp },
        ],
      }}
      finalCtaTitle="Plan your rollout with us"
      sections={[
        {
          eyebrow: "Service Portfolio",
          title: "End-to-end professional services",
          text: "From ERP implementation to custom software development — the full services stack for a successful digital transformation.",
          items: [
            { icon: Rocket, title: "ERP Implementation", href: "/platform", linkLabel: "Cloud ERP", text: "Deploy FleetArabia with industry best practices, tailored configurations, data migration, user training and go-live support." },
            { icon: Target, title: "Business Process Consulting", text: "Analyze and optimize rental, leasing, transportation, workshop, finance and fleet operations to improve efficiency and reduce operational costs." },
            { icon: Link2, title: "System Integration", href: "/integrations", linkLabel: "Integrations", text: "Connect FleetArabia to Salik, traffic-fine, parking and fuel-card data, a GPS tracking server and other systems through its REST APIs." },
            { icon: Globe, title: "Website Development", text: "Design and develop modern corporate websites, online booking portals, customer self-service platforms and digital experiences that integrate seamlessly with FleetArabia." },
            { icon: MonitorSmartphone, title: "B2B & Customer Portals", text: "Build secure portals for corporate customers, travel agencies, partners and dealers to manage bookings, contracts, invoices, approvals, reports and account information." },
            { icon: Smartphone, title: "Mobile Application Development", text: "Develop mobile applications for customers, drivers, field staff, workshop technicians and management." },
            { icon: Database, title: "Data Migration", href: "/platform", linkLabel: "Cloud ERP", text: "Migrate customers, vehicles, contracts, financial data, operational history and master records securely with minimal business disruption." },
            { icon: GraduationCap, title: "Training & Change Management", text: "Deliver role-based training, user adoption programs, documentation and change management to ensure a successful implementation." },
            { icon: CalendarCheck, title: "Go-Live & Hypercare", text: "Provide dedicated go-live assistance, production monitoring, issue resolution and post-implementation stabilization." },
            { icon: LifeBuoy, title: "Managed Support & Customer Success", text: "Receive continuous technical support, system optimization, platform enhancements, upgrades and strategic guidance to maximize business value." },
          ],
        },
        {
          eyebrow: "Delivery Approach",
          look: "band",
          title: "Structured delivery from discovery to adoption",
          text: "Our service approach focuses on business fit, controlled rollout and measurable operational improvement.",
          items: [
            { tag: "01", title: "Discover", text: "Understand your operating model, business challenges and system landscape." },
            { tag: "02", title: "Design", text: "Map workflows, roles, data, integrations and reporting requirements." },
            { tag: "03", title: "Deliver", text: "Configure, integrate, migrate data, train users and support go-live." },
            { tag: "04", title: "Improve", text: "Optimize processes, expand modules and support ongoing digital maturity." },
          ],
        },
        {
          eyebrow: "Additional Digital Services",
          look: "ticks",
          title: "Extend FleetArabia with the digital services you need",
          items: [
            { title: "UI/UX Design" },
            { title: "Customer Self-Service Portals" },
            { title: "Online Reservation Systems" },
            { title: "Digital Agreement & eSignature Integration" },
            { title: "API Development & Integration" },
            { title: "Business Intelligence Dashboards" },
            { title: "GPS Tracking Server Integration" },
            { title: "Cloud Migration Services" },
            { title: "Custom Enterprise Software Development" },
          ],
        },
      ]}
    />
    </>
  );
}
